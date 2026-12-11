// Hover coverage check: lists every letter in the notes' maths that has no hover note.
// Runs after every `npm run export` (postexport) and on its own: npm run check-hover
// Reads the exported notes in content/, where the export wraps each symbol it recognised in
// \htmlData{tip=…}{…}. A letter outside every such wrapper shows no hover note on the site.
// Fix: add a row for the symbol to the note's `## Notation` table in the vault, then export again.
// `--strict` exits with an error when anything is uncovered.
import fs from "node:fs"
import path from "node:path"

const CONTENT = path.resolve("content")
const LETTER = /^[A-Za-z]$|^\\(alpha|beta|gamma|delta|epsilon|varepsilon|theta|vartheta|lambda|mu|nu|sigma|tau|phi|varphi|psi|omega|pi|rho|xi|eta|kappa|chi|zeta|Gamma|Delta|Theta|Lambda|Sigma|Phi|Psi|Omega|Xi|Pi)$/
// commands whose braced argument is words, names or layout, not symbols
const SKIP_ARG = new Set(
  "\\text \\textbf \\textit \\textrm \\textsf \\texttt \\mbox \\operatorname \\mathrm \\label \\tag \\begin \\end \\hspace \\vspace \\phantom \\color \\href".split(" "),
)

function notesIn(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? notesIn(p) : e.name.endsWith(".md") ? [p] : []
  })
}

// Letters in one piece of TeX that sit outside every \htmlData wrapper: [{ sym, at }]
function uncovered(tex) {
  const toks = [...tex.matchAll(/\\[a-zA-Z]+|\\.|[\s\S]/g)].map((m) => ({ t: m[0], at: m.index }))
  const out = []
  let total = 0
  // one entry per open brace: is this group covered by a hover note, or skipped as words?
  const stack = []
  const state = () => stack[stack.length - 1] ?? { covered: false, skip: false }
  let pending = null // what the next group (or token) becomes: "tipid" | "covered" | "skip"
  for (let i = 0; i < toks.length; i++) {
    const { t, at } = toks[i]
    if (/^\s$/.test(t)) continue
    if (t === "\\htmlData") {
      pending = "tipid"
      continue
    }
    if (SKIP_ARG.has(t)) {
      pending = "skip"
      continue
    }
    if (t === "{") {
      const s = state()
      if (pending === "tipid") stack.push({ covered: s.covered, skip: true, then: "covered" })
      else if (pending === "covered") stack.push({ covered: true, skip: s.skip })
      else if (pending === "skip") stack.push({ covered: s.covered, skip: true })
      else stack.push({ ...s })
      pending = null
      continue
    }
    if (t === "}") {
      const closed = stack.pop()
      if (closed?.then) pending = closed.then
      continue
    }
    const s = state()
    const one = pending // a command argument written without braces: \mathrm d
    pending = null
    if (!LETTER.test(t) || s.skip || one === "skip") continue
    total++
    if (!s.covered && one !== "covered") out.push({ sym: t, at })
  }
  return { out, total }
}

const strict = process.argv.includes("--strict")
let letters = 0
let missing = 0
let inHeadings = 0
const report = []
for (const file of notesIn(CONTENT).sort()) {
  let md = fs.readFileSync(file, "utf8")
  md = md.replace(/^---\n[\s\S]*?\n---\n/, "")
  // the hidden list of hover notes holds the table's own maths: not part of the page
  md = md.split('<div class="notation-defs">')[0]
  md = md.replace(/```[\s\S]*?```|`[^`\n]*`/g, "")
  const found = new Map() // symbol -> { count, example }
  const lines = md.split("\n")
  // headings are left untagged on purpose (their anchors must not change): count, don't report
  for (const l of lines.filter((l) => /^#{1,6} /.test(l)))
    for (const m of l.matchAll(/\$([^$\n]+?)\$/g)) inHeadings += uncovered(m[1]).out.length
  const text = lines.map((l) => (/^#{1,6} /.test(l) ? "" : l)).join("\n")
  for (const m of text.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g)) {
    const tex = (m[1] ?? m[2]).replace(/^>\s?/gm, "")
    const { out, total } = uncovered(tex)
    letters += total
    for (const u of out) {
      missing++
      const f = found.get(u.sym) ?? { count: 0, example: "" }
      f.count++
      if (!f.example) {
        // the maths around it, without the hover wrappers, so it can be found in the vault note
        const plain = tex.replace(/\\htmlData\{tip=\d+\}/g, "").replace(/\s+/g, " ").trim()
        f.example = plain.length > 70 ? plain.slice(0, 70) + "…" : plain
      }
      found.set(u.sym, f)
    }
  }
  if (found.size) report.push({ note: path.relative(CONTENT, file).replace(/\\/g, "/"), found })
}

const covered = letters - missing
const pct = letters ? ((100 * covered) / letters).toFixed(2) : "100"
console.log(`Hover coverage: ${covered} of ${letters} maths letters have a hover note (${pct}%).`)
if (inHeadings) console.log(`  (${inHeadings} more in headings, left untagged on purpose so section links keep working)`)
if (!report.length) console.log("  Every symbol outside headings has a hover note.")
else {
  console.log("  No hover note yet; add a row to the note's Notation table in the vault:")
  for (const { note, found } of report) {
    console.log(`\n  ${note}`)
    for (const [sym, { count, example }] of found)
      console.log(`    ${sym.padEnd(8)} ×${String(count).padEnd(3)} in: ${example}`)
  }
}
if (strict && report.length) process.exit(1)
