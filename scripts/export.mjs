// Copies the published notes from the Obsidian vault into content/.
// The vault is only read, never written. Run: npm run export
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"

const VAULT = process.env.VAULT ?? "D:/D drive/Purgatory"
const OUT = path.resolve("content")

// When a vault file last changed (YYYY-MM-DD): its last commit in the vault's git history
// (the obsidian-git backups), else its file time. Goes into the sitemap as `lastmod`.
function lastChanged(rel) {
  try {
    const out = execFileSync("git", ["-C", VAULT, "log", "-1", "--format=%cs", "--", rel], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out
  } catch {}
  return fs.statSync(path.join(VAULT, rel)).mtime.toISOString().slice(0, 10)
}

// vault path of a note by its title, for the notes a map links to
let notePaths
function notePath(title) {
  if (!notePaths) {
    notePaths = new Map()
    const walk = (rel) => {
      for (const e of fs.readdirSync(path.join(VAULT, rel), { withFileTypes: true })) {
        if (e.name.startsWith(".")) continue
        const r = path.posix.join(rel, e.name)
        if (e.isDirectory()) walk(r)
        else if (e.name.endsWith(".md")) notePaths.set(e.name.slice(0, -3), r)
      }
    }
    walk("")
  }
  return notePaths.get(title)
}

// What gets published: whole subject folders, plus the maths notes each subject uses.
// A maths note lives once, in a "Maths Appendix" folder inside the subject that uses it.
const FOLDERS = ["Probability", "Machine Learning"]
const APPENDIX = {
  "Mathematics/Information Theory/Entropy and KL Divergence.md": "Machine Learning",
  "Mathematics/Calculus/Matrix Calculus.md": "Machine Learning",
  "Mathematics/Optimisation/Lagrange Multipliers.md": "Machine Learning",
  "Mathematics/Calculus/Gaussian and Gamma Integrals.md": "Probability",
}

// Menu order inside each folder (reading order, not alphabetical).
const READING_ORDER = [
  "Probability Theory",
  "Probability Distributions",
  "Discrete Distributions",
  "Continuous Distributions",
  "Transformations of Random Variables",
  "Multivariate Gaussian",
  "Expectation and Moments",
  "Limit Theorems",
  "Point Estimators",
  "Probability Tools",
  "Gaussian and Gamma Integrals",
  "Machine Learning",
  "Density Estimation and MLE",
  "Risk Minimisation and Bayes Classifier",
  "Mixture Models and EM",
  "Latent Variables and EM",
  "Bayesian Estimation and MAP",
  "Non-Parametric Density Estimation",
  "Universal function approximation",
  "Curse of Dimensionality",
  "Entropy and KL Divergence",
  "Matrix Calculus",
  "Lagrange Multipliers",
]

// Search-result snippet for each note (meta description); a note missing here fails the export.
const DESCRIPTIONS = {
  "Probability Theory":
    "Probability from the ground up: sample spaces, sigma-algebras, probability measures, random variables, distributions, and joint and conditional densities.",
  "Probability Distributions":
    "How a distribution is written down (PMF, density, CDF) and summarised by mean, variance and MGF, with the standard discrete and continuous families.",
  "Discrete Distributions":
    "Uniform, Bernoulli, binomial, geometric, negative binomial, Poisson, categorical and multinomial distributions, with means, variances and MGFs derived.",
  "Continuous Distributions":
    "Uniform, exponential, gamma, beta, normal, chi-squared and Student's t distributions, with densities, means, variances and MGFs derived step by step.",
  "Transformations of Random Variables":
    "The distribution of a function of a random variable: the CDF method, monotone transformations, the Jacobian for several variables, and convolution for sums.",
  "Multivariate Gaussian":
    "The multivariate Gaussian: density and MGF, construction from independent normals, affine maps, why uncorrelated means independent, and conditioning.",
  "Expectation and Moments":
    "Expectation, moments and the MGF: mean, variance, skewness and kurtosis through cumulants, several variables and conditional expectation.",
  "Limit Theorems":
    "The weak law of large numbers and the central limit theorem, proved with Chebyshev's inequality and MGFs, with a worked coin-flip example.",
  "Point Estimators":
    "Point estimation: bias, variance and MSE, consistency, the sample mean and variance, sampling distributions for normal data, and maximum likelihood.",
  "Probability Tools":
    "Independence and i.i.d. variables, total probability, Bayes' rule, conditional expectation and the tower property, sample averages and Jensen's inequality.",
  "Gaussian and Gamma Integrals":
    "The Gaussian integral evaluated in polar coordinates, and the gamma function with its recursion, factorial values and Gamma(1/2) = sqrt(pi).",
  "Machine Learning":
    "Machine learning as probability: density estimation, maximum likelihood as KL minimisation, risk minimisation, the Bayes classifier, mixtures and EM.",
  "Density Estimation and MLE":
    "Maximum likelihood estimation worked through for a Gaussian mean and a discrete random variable, and why the maximum likelihood estimator is consistent.",
  "Risk Minimisation and Bayes Classifier":
    "Bayes-optimal predictors: the Bayes classifier for any loss, likelihood-ratio thresholds, quadratic Gaussian boundaries, minimax, and regression.",
  "Mixture Models and EM":
    "Gaussian mixture models: why maximum likelihood has no closed form, the GMM as a latent variable model, every EM update for a GMM derived, and K-means as its hard-assignment limit.",
  "Latent Variables and EM":
    "Latent variable models in general: joint, marginal and posterior, the evidence lower bound and its KL gap, the EM algorithm and the proof that it never lowers the likelihood.",
  "Bayesian Estimation and MAP":
    "Parameters as random variables: prior, posterior and the MAP estimate, conjugate priors, and the Beta prior for a coin with its MAP derivation.",
  "Non-Parametric Density Estimation":
    "Estimating a density without a model: counting points in a small region, Parzen windows, smooth Gaussian windows and the choice of width.",
  "Universal function approximation":
    "Learning a function from input-output data: the domain and range sets, the approximation goal, and the probabilistic framework behind supervised learning.",
  "Curse of Dimensionality":
    "Why high dimensions break density estimation: cells and parameters grow exponentially, all points become far apart, and structural assumptions are the way out.",
  "Entropy and KL Divergence":
    "Information content, entropy, cross-entropy and KL divergence with their properties, Gibbs' inequality, entropy bounds, and forward versus reverse KL.",
  "Matrix Calculus":
    "Matrix calculus with gradients shaped like the variable: identities for linear and quadratic forms, gradients with respect to a matrix, and second-order checks.",
  "Lagrange Multipliers":
    "Constrained optimisation with Lagrange multipliers, inequality constraints and the KKT conditions, worked through for probabilities estimated from counts.",
}

// The subject cards on the home page. `map` is the canvas the flow map is built from, `start` the first note.
export const SUBJECTS = [
  {
    title: "Probability",
    page: "probability-map",
    blurb:
      "Probability spaces and random variables, the standard distributions, moments and the moment generating function, limit theorems and estimators.",
    map: "Probability/Probability Map.canvas",
    start: "Probability/Probability Theory.md",
  },
  {
    title: "Machine Learning",
    page: "machine-learning-map",
    blurb:
      "From data as random variables to density estimation, maximum likelihood as KL minimisation, risk and the Bayes classifier, mixtures and EM.",
    map: "Machine Learning/ML Concept Map.canvas",
    start: "Probability/Probability Theory.md",
  },
]

const KEEP = /\.(md|svg|png|jpe?g|gif|webp)$/i

const escAttr = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;")

// ---------- Notation ----------

// Read a note's notation table (symbol → meaning) and return the note without it.
function takeNotation(md) {
  const m = md.match(/\n## Notation\n([\s\S]*?)(?=\n---\n|\n## )/)
  const syms = new Map()
  if (!m) return { md, syms }
  for (const row of m[1].split("\n")) {
    if (!row.startsWith("|") || /^\|\s*-/.test(row)) continue
    const cells = row.replace(/\\\|/g, "\u0000").split("|").slice(1, -1).map((c) => c.replace(/\u0000/g, "|").trim())
    if (cells.length < 2 || cells[0] === "Symbol") continue
    const math = cells[0].match(/^\$(.+)\$$/)
    if (!math) continue
    const parts = math[1].split(/,\\\s+/).map((x) => x.trim())
    const meanings = cells[1].split(/;\s*/)
    parts.forEach((sym, i) => {
      let mean = parts.length === 1 ? cells[1] : parts.length === meanings.length ? meanings[i] : `${cells[0]}: ${cells[1]}`
      mean = mean.replace(/\.$/, "")
      if (!syms.has(sym)) syms.set(sym, mean.charAt(0).toUpperCase() + mean.slice(1))
    })
  }
  let out = md.replace(m[0], "\n").replace(/\n---\n(\s*\n---\n)+/g, "\n---\n")
  return { md: out, syms }
}

// TeX tokens: control words, control symbols, braces, whitespace, single characters.
function tokenize(src) {
  const toks = []
  const re = /\\[a-zA-Z]+|\\.|\s+|[\s\S]/g
  let m
  while ((m = re.exec(src))) toks.push({ t: m[0], s: m.index, e: m.index + m[0].length })
  return toks
}

// Significant tokens, with a one-token brace group after _ or ^ read as that token (p_{X} = p_X).
function significant(src) {
  const toks = tokenize(src).filter((k) => !/^\s+$/.test(k.t))
  const out = []
  for (let i = 0; i < toks.length; i++) {
    const k = toks[i]
    const prev = out[out.length - 1]
    if (k.t === "{" && prev && (prev.t === "_" || prev.t === "^") && toks[i + 2]?.t === "}") {
      out.push({ t: toks[i + 1].t, s: k.s, e: toks[i + 2].e })
      i += 2
    } else out.push({ ...k, t: k.t.trim() })
  }
  return out
}

const MODIFIERS = new Set(
  "\\mathbf \\mathbb \\mathcal \\boldsymbol \\hat \\bar \\tilde \\vec \\widehat \\widetilde \\dot \\mathrm \\mathsf \\mathit \\overline".split(" "),
)
const TEXTUAL = new Set("\\text \\operatorname \\mathrm \\begin \\end \\textbf \\textit \\label".split(" "))
const LETTER = /^[A-Za-z]$|^\\(alpha|beta|gamma|delta|epsilon|theta|lambda|mu|nu|sigma|tau|phi|psi|omega|pi|rho|xi|eta|kappa|chi|zeta|Gamma|Delta|Theta|Lambda|Sigma|Phi|Psi|Omega)$/

// Subscripts that only count or index (x_i, \mu_1, p_{K}, \theta_{ij}).
const INDEX_TOK = /^([ijklmnrt]|\\nu|[0-9]+|N|K|M|d|\\ell|\\ldots|\\dots|[+\-,'])$/
function indexEnd(sig, i) {
  // sig[i] is "_": return the position where an index-like subscript ends, or -1
  const tok = (k) => (typeof sig[k] === "string" ? sig[k] : sig[k]?.t)
  const a = tok(i + 1)
  if (!a) return -1
  if (a !== "{") return INDEX_TOK.test(a) && !/^[+\-,']$/.test(a) ? i + 1 : -1
  let j = i + 2
  for (; j < sig.length && tok(j) !== "}"; j++) if (!INDEX_TOK.test(tok(j))) return -1
  return j < sig.length && j > i + 2 ? j : -1
}

// Wrap every mention of a notation symbol inside one piece of TeX with \htmlData{tip=n}{…}.
// keys: [{toks, id, kind, when?}]. kind "exact": a table symbol, or it without its argument;
// "indexed": a table symbol written with an index, matching any index; "base": a plain symbol
// that also covers its indexed forms when nothing closer exists; "common": site-wide conventions.
function tagMath(src, keys) {
  const sig = significant(src)
  // positions inside \text{…}-style groups are never matched
  const blocked = new Set()
  for (let i = 0; i < sig.length; i++) {
    if (!TEXTUAL.has(sig[i].t) || sig[i + 1]?.t !== "{") continue
    let depth = 0
    for (let j = i + 1; j < sig.length; j++) {
      if (sig[j].t === "{") depth++
      if (sig[j].t === "}") depth--
      blocked.add(j)
      if (depth === 0) break
    }
  }
  const at = (key, i) => key.toks.every((t, j) => sig[i + j]?.t === t)
  const spans = []
  for (let i = 0; i < sig.length; i++) {
    if (blocked.has(i)) continue
    const prev = sig[i - 1]?.t
    if (prev && MODIFIERS.has(prev)) continue
    let hit = null
    for (const key of keys) {
      if (!at(key, i)) continue
      const n = key.toks.length
      const next = sig[i + n]?.t
      if (key.when && !key.when(prev, next, sig.length)) continue
      if (key.kind === "rv") {
        if (next !== "_") continue
        const v = sig[i + n + 1]?.t
        if (RV_TOK.test(v ?? "") && v !== "X") {
          hit = { s: sig[i].s, e: sig[i + n + 1].e, id: key.variant(v), last: i + n + 1 }
          break
        }
        // a grouped subscript naming random variables: M_{X+Y}, K_{aX+b}, F_{X_n}
        if (v !== "{") continue
        let depth = 0, j = i + n + 1
        for (; j < sig.length; j++) {
          if (sig[j].t === "{") depth++
          if (sig[j].t === "}" && --depth === 0) break
        }
        if (j >= sig.length) continue
        const inner = sig.slice(i + n + 2, j)
        if (!inner.some((k) => RV_TOK.test(k.t))) continue
        const text = src.slice(sig[i + n + 2].s, sig[j - 1].e)
        hit = { s: sig[i].s, e: sig[j].e, id: key.variant(text, true), last: j }
        break
      }
      if (key.kind === "head") {
        const after = sig[i + n + 1]?.t
        const ok = next === "_" ? after === "{" || RV_TOK.test(after ?? "") : !isLetterTok(next) && next !== "{"
        if (!ok) continue
        hit = { s: sig[i].s, e: sig[i].e, id: key.id, last: i }
        break
      }
      if (key.kind === "indexed" || key.kind === "base") {
        if (next !== "_") continue
        const end = indexEnd(sig, i + n)
        if (end < 0) continue
        hit = { s: sig[i].s, e: sig[end].e, id: key.id, last: end }
        break
      }
      // a bare letter followed by a subscript is a different symbol (x vs x_i)
      const single = n === 1 || (n === 2 && MODIFIERS.has(key.toks[0]))
      if (single && next === "_" && LETTER.test(key.toks[n - 1]) && key.toks[0] !== "\\mathbb") continue
      hit = { s: sig[i].s, e: sig[i + n - 1].e, id: key.id, last: i + n - 1 }
      break
    }
    if (!hit) continue
    spans.push(hit)
    i = hit.last
  }
  let out = src
  for (const sp of spans.reverse())
    out = out.slice(0, sp.s) + `{\\htmlData{tip=${sp.id}}{${out.slice(sp.s, sp.e)}}}` + out.slice(sp.e)
  return out
}

// Letters that name a random variable in a subscript (p_X, F_Y, M_Z).
const RV_TOK = /^[UVWXYZ]$/

// Conventions that mean the same in every note; a note's own table wins, except for the
// transpose and the differential, which are read from context.
const isLetterTok = (t) => !!t && (LETTER.test(t) || MODIFIERS.has(t))
const COMMON = [
  { sym: "T", mean: "Transpose", when: (p) => p === "^", first: true },
  { sym: "d", mean: "Differential: $dx$ marks the variable of integration or differentiation", when: (p, n) => isLetterTok(n) || (p === "{" && n === "}"), first: true },
  { sym: "e", mean: "Euler's number, $e\\approx2.718$", when: (p, n, len) => n === "^" || len === 1 },
  { sym: "\\pi", mean: "$\\pi\\approx3.14159$" },
  { sym: "\\mathbb R", mean: "The real numbers" },
  { sym: "\\mathbb E", mean: "Expectation" },
  { sym: "\\mathbb P", mean: "Probability measure" },
  { sym: "\\mathcal N", mean: "Normal (Gaussian) distribution" },
  { sym: "\\Gamma", mean: "Gamma function, $\\Gamma(\\alpha)=\\int_0^\\infty x^{\\alpha-1}e^{-x}dx$" },
  { sym: "i", mean: "An index" },
  { sym: "j", mean: "An index" },
  { sym: "l", mean: "An index" },
]

// Strip one trailing argument group: M_X(t) → M_X, \mathbb E[\cdot] → \mathbb E.
function headOf(toks) {
  const last = toks[toks.length - 1]
  const open = last === ")" ? "(" : last === "]" ? "[" : null
  if (!open) return null
  let depth = 0
  for (let j = toks.length - 1; j >= 0; j--) {
    if (toks[j] === ")" || toks[j] === "]") depth++
    if (toks[j] === "(" || toks[j] === "[") depth--
    if (depth === 0) return j > 0 && toks[j] === open ? toks.slice(0, j) : null
  }
  return null
}

// Abbreviations shown on hover. Every one is also spelled out where it is first used.
const ABBR = {
  KL: "Kullback–Leibler",
  MLE: "maximum likelihood estimation",
  ERM: "empirical risk minimisation",
  EM: "expectation–maximisation",
  ELBO: "evidence lower bound",
  GMM: "Gaussian mixture model",
  GMMs: "Gaussian mixture models",
  RV: "random variable",
  RVs: "random variables",
  PDF: "probability density function",
  PDFs: "probability density functions",
  PMF: "probability mass function",
  PMFs: "probability mass functions",
  CDF: "cumulative distribution function",
  CDFs: "cumulative distribution functions",
  MGF: "moment generating function",
  MGFs: "moment generating functions",
  CGF: "cumulant generating function",
  WLLN: "weak law of large numbers",
  CLT: "central limit theorem",
  KKT: "Karush–Kuhn–Tucker",
  MSE: "mean squared error",
  UFA: "universal function approximation",
  "i.i.d.": "independent and identically distributed",
  iff: "if and only if",
}
const ABBR_RE = new RegExp(
  "(?<![\\w.])(" +
    Object.keys(ABBR)
      .sort((a, b) => b.length - a.length)
      .map((k) => k.replace(/\./g, "\\."))
      .join("|") +
    ")(?![\\w])",
  "g",
)

// Hover notes for a whole note: symbols inside every piece of maths, abbreviations in the prose.
// Headings and callout titles are left alone, so section links keep working.
function annotate(md, syms) {
  // one definition per table symbol; several keys may point at it
  const defs = []
  const keys = []
  const seen = new Set()
  const addKey = (toks, id, kind, when, first) => {
    const tag = kind + " " + toks.join(" ") + (when ? " ?" + id : "")
    if (!toks.length || seen.has(tag)) return
    seen.add(tag)
    keys.push({ toks, id, kind, when, first })
  }
  for (const [sym, mean] of syms) {
    if (sym === "\\sim") continue
    const id = defs.push({ sym, mean }) - 1
    const toks = significant(sym).map((k) => k.t)
    // the dimension d is only read as such next to ^ or \times (dx is a differential)
    const when = sym === "d" ? (p, n) => !isLetterTok(n) && !(p === "{" && n === "}") && n !== "\\," : undefined
    addKey(toks, id, "exact", when)
    const head = headOf(toks)
    if (head && !syms.has(head.join(""))) addKey(head, id, "exact")
    // x_i in the table also covers x_1, x_N, x_{i+1}
    const u = toks.lastIndexOf("_")
    if (u > 0 && indexEnd(toks, u) === toks.length - 1) addKey(toks.slice(0, u), id, "indexed")
    // S_k(h) also covers S_0(h), S_1(h)
    if (head) {
      const uh = head.lastIndexOf("_")
      if (uh > 0 && indexEnd(head, uh) === head.length - 1) addKey(head.slice(0, uh), id, "indexed")
    }
    // p_X in the table also covers p_Y, p_Z, …, with the meaning read for that variable
    const bare = head || toks
    if (u > 0 && u === bare.length - 2 && bare[u + 1] === "X") {
      const made = new Map()
      const variant = (v, grouped) => {
        if (made.has(v)) return made.get(v)
        const vs = sym.replace(/X(?![A-Za-z])/, grouped ? `{${v}}` : v)
        if (syms.has(vs)) return defs.findIndex((d) => d.sym === vs)
        const vm = mean.replace(/(?<![A-Za-z\\])X(?![A-Za-z])/g, v)
        const vid = defs.push({ sym: vs, mean: vm }) - 1
        made.set(v, vid)
        return vid
      }
      const key = { toks: toks.slice(0, u), id, kind: "rv", variant }
      keys.push(key)
    }
    // a plain symbol covers its indexed forms when nothing closer exists
    if (toks.length === 1 || (toks.length === 2 && MODIFIERS.has(toks[0]))) addKey(toks, id, "base")
    // the letter of a family such as M_X(t) also covers M', M(t), M^{(k)} and M_{X+Y}
    if (u === 1 && (LETTER.test(toks[0]) || toks[0].startsWith("\\")) && !syms.has(toks[0]))
      addKey([toks[0]], id, "head")
  }
  const defined = new Set([...syms.keys()].map((k) => significant(k).map((x) => x.t).join(" ")))
  for (const c of COMMON) {
    const toks = significant(c.sym).map((k) => k.t)
    if (!c.first && defined.has(toks.join(" "))) continue
    const id = defs.push({ sym: c.sym, mean: c.mean }) - 1
    addKey(toks, id, "common", c.when, c.first)
  }
  const rank = (k) =>
    k.first ? 0 : k.kind === "exact" ? 1 : k.kind === "rv" ? 2 : k.kind === "indexed" ? 3 : k.kind === "common" ? 4 : k.kind === "base" ? 5 : 6
  keys.sort((a, b) => rank(a) - rank(b) || b.toks.length - a.toks.length)
  const used = new Set()
  const tag = (tex) => {
    const out = tagMath(tex, keys)
    for (const m of out.matchAll(/\\htmlData\{tip=(\d+)\}/g)) used.add(+m[1])
    return out
  }

  const fm = md.match(/^---\n[\s\S]*?\n---\n/)
  const front = fm ? fm[0] : ""
  let body = md.slice(front.length)

  // keep links, code and HTML tags out of the way
  const stash = []
  const hold = (x) => `\u0001${stash.push(x) - 1}\u0002`
  body = body.replace(/```[\s\S]*?```|`[^`\n]*`|!?\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|<\/?[A-Za-z][^>\n]*>/g, hold)

  const lines = body.split("\n")
  const skip = lines.map((l) => /^#{1,6} /.test(l))
  // display maths may span lines: work on the text between skipped lines
  let res = []
  let chunk = []
  const flush = () => {
    if (!chunk.length) return
    let text = chunk.join("\n")
    text = text.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (all, d, i) =>
      hold(d !== undefined ? `$$${tag(d)}$$` : `$${tag(i)}$`),
    )
    text = text.replace(ABBR_RE, (w) => hold(`<abbr data-full="${escAttr(ABBR[w])}">${w}</abbr>`))
    res.push(text)
    chunk = []
  }
  lines.forEach((l, i) => {
    if (skip[i]) {
      flush()
      res.push(l)
    } else chunk.push(l)
  })
  flush()
  body = res.join("\n")
  // nested holds: unwrap until no markers remain
  while (/\u0001\d+\u0002/.test(body)) body = body.replace(/\u0001(\d+)\u0002/g, (_, n) => stash[+n])

  if (used.size) {
    const list = [...used]
      .sort((a, b) => a - b)
      .map((id) => {
        const d = defs[id]
        return `- <span class="ndef" data-ndef="${id}"></span>$${d.sym}$ — ${d.mean}`
      })
      .join("\n")
    body += `\n\n<div class="notation-defs">\n\n${list}\n\n</div>\n`
  }
  return front + body
}

// ---------- Copying ----------

function copyTree(rel, glossary) {
  const src = path.join(VAULT, rel)
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const r = path.join(rel, entry.name)
    if (entry.isDirectory()) copyTree(r, glossary)
    else if (KEEP.test(entry.name)) copyFile(r, r, glossary)
  }
}

// `glossary`: the subject's running-note symbols, used for any symbol a note does not define itself.
function copyFile(rel, dstRel, glossary = new Map()) {
  const dst = path.join(OUT, dstRel)
  fs.mkdirSync(path.dirname(dst), { recursive: true })
  if (!rel.endsWith(".md")) return fs.copyFileSync(path.join(VAULT, rel), dst)
  const { md, syms } = takeNotation(fs.readFileSync(path.join(VAULT, rel), "utf8"))
  for (const [k, v] of glossary) if (!syms.has(k)) syms.set(k, v)
  // the page already shows the note's title, so drop a matching first heading
  const title = path.basename(rel, ".md")
  let body = md.replace(new RegExp(`^# ${title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\n`, "mi"), "")
  // the real last change, for the sitemap (`modified` below only sets the menu order)
  body = body.replace(/^---\n/, `---\nlastmod: ${lastChanged(rel)}\n`)
  // menu order: notes are listed by date, so give them dates in reading order
  const rank = READING_ORDER.indexOf(title)
  if (rank >= 0) {
    const date = new Date(Date.UTC(2026, 0, 1 + rank)).toISOString().slice(0, 10)
    body = body.replace(/^---\n/, `---\nmodified: ${date}\n`)
  }
  const description = DESCRIPTIONS[title]
  if (!description) throw new Error(`No search description for "${title}": add one to DESCRIPTIONS`)
  body = body.replace(/^---\n/, `---\ndescription: ${JSON.stringify(description)}\n`)
  // The Next line becomes a button. Probability Theory starts both tracks, so it gets one per
  // track and the track script shows the one the reader came in on.
  body = body.replace(/^\*\*Next:\*\*\s*\[\[([^\]|]+)(?:\|([^\]]+))?\]\]\s*$/m, (line, target, alias) =>
    title === "Probability Theory"
      ? nextButton("Probability Distributions", undefined, "probability") +
        nextButton("Machine Learning", undefined, "ml")
      : nextButton(target, alias),
  )
  // the button names a note; no abbreviation marks inside it
  const out = annotate(body, syms).replace(/<a class="next-note[^\n]*?<\/a>/g, (a) =>
    a.replace(/<abbr [^>]*>([^<]*)<\/abbr>/g, "$1"),
  )
  fs.writeFileSync(dst, out)
}

// Site URL of every published note, by title and by vault path (for resolving [[links]] the export rewrites).
// A note named like its folder is that folder's index page.
const PAGES = new Map()
function pageUrl(outRel) {
  const parts = slug(outRel).split("/")
  return parts.at(-1) === parts.at(-2) ? parts.slice(0, -1).join("/") + "/" : parts.join("/")
}
function listPages(rel, outRel = rel) {
  for (const entry of fs.readdirSync(path.join(VAULT, rel), { withFileTypes: true })) {
    if (entry.isDirectory()) listPages(`${rel}/${entry.name}`, `${outRel}/${entry.name}`)
    else if (entry.name.endsWith(".md")) addPage(`${rel}/${entry.name}`, `${outRel}/${entry.name}`)
  }
}
const SOURCES = new Map() // note title -> vault path
function addPage(rel, outRel) {
  const url = pageUrl(outRel)
  PAGES.set(path.basename(rel, ".md"), url)
  PAGES.set(rel.replace(/\.md$/, ""), url)
  SOURCES.set(path.basename(rel, ".md"), rel)
}

// Hover notes on a map page. Each card's maths describes the note that card links to, so every
// line is annotated with that note's table (then the most common meanings, for anything it
// leaves undefined), and the per-line hover lists are merged with their numbers kept apart.
function annotateMap(md, subject) {
  const front = md.match(/^---\n[\s\S]*?\n---\n/)[0]
  const common = commonGlossary(subject)
  const items = []
  let next = 0
  const lines = md
    .slice(front.length)
    .split("\n")
    .map((line) => {
      const title = line.match(/\[\[([^\]|#]+)/)?.[1]
      const rel = title && SOURCES.get(path.basename(title.trim()))
      const syms = new Map(rel ? glossaryOf(rel) : [])
      for (const [k, v] of common) if (!syms.has(k)) syms.set(k, v)
      const [text, defs = ""] = annotate(line, syms).split('\n\n<div class="notation-defs">')
      const shift = (s) =>
        s.replace(/tip=(\d+)\}/g, (_, n) => `tip=${+n + next}}`).replace(/data-ndef="(\d+)"/g, (_, n) => `data-ndef="${+n + next}"`)
      const ids = [...defs.matchAll(/data-ndef="(\d+)"/g)].map((m) => +m[1])
      items.push(...shift(defs).split("\n").filter((l) => l.startsWith("- ")))
      const out = shift(text)
      if (ids.length) next += Math.max(...ids) + 1
      return out
    })
  const list = items.length ? `\n\n<div class="notation-defs">\n\n${items.join("\n")}\n\n</div>\n` : ""
  return front + lines.join("\n") + list
}

// Each symbol's most common meaning across the notes (t: "Argument of the MGF" in six notes
// beats one note's integration variable). Ties go to the subject's running note, then to the
// most advanced note, where symbols are usually in their general form (chi-squared with nu
// degrees of freedom rather than with 1).
const RUNNING = { Probability: "Probability Theory", "Machine Learning": "Machine Learning" }
function commonGlossary(subject) {
  const order = [RUNNING[subject], ...[...READING_ORDER].reverse()]
  const votes = new Map() // symbol -> Map(meaning -> { count, rank })
  for (const [rank, title] of [...new Set(order)].entries()) {
    const rel = SOURCES.get(title)
    if (!rel) continue
    for (const [k, v] of glossaryOf(rel)) {
      const m = votes.get(k) ?? new Map()
      const e = m.get(v) ?? { count: 0, rank }
      e.count++
      m.set(v, e)
      votes.set(k, m)
    }
  }
  const syms = new Map()
  for (const [k, m] of votes) {
    const [best] = [...m].sort(([, a], [, b]) => b.count - a.count || a.rank - b.rank)
    syms.set(k, best[0])
  }
  return syms
}

function nextButton(target, alias, track) {
  const url = PAGES.get(target.trim())
  if (!url) throw new Error(`Next link not found: ${target}`)
  const name = alias ?? path.basename(target)
  const trackAttrs = track ? ` class="next-note track-next" data-track="${track}"` : ` class="next-note"`
  return `<a${trackAttrs} href="${url}" data-no-popover="true">Next: ${name} →</a>`
}

const glossaryOf = (rel) => takeNotation(fs.readFileSync(path.join(VAULT, rel), "utf8")).syms

// Quartz URL for a content path: lower case, spaces become dashes, .md dropped.
export const slug = (rel) =>
  "/" + rel.replace(/\.md$/, "").toLowerCase().split("/").map((p) => p.replace(/ /g, "-")).join("/")

function homePage() {
  const cards = SUBJECTS.map(
    (s) => `<a class="subject-card" href="/maps/${s.page}" data-no-popover="true">
<span class="subject-title">${s.title}</span>
<span class="subject-blurb">${s.blurb}</span>
</a>`,
  ).join("\n")
  return `---
title: "Prabhanjana's Notes"
description: "Probability and machine learning notes with full derivations: distributions, moments, limit theorems, estimators, maximum likelihood and EM."
---

<div class="home">
<div class="subject-cards">
${cards}
</div>
</div>
`
}

// A page per subject: a Start button, then the map as a vertical flow.
// Steps are the canvas nodes inside groups; every other node hangs off the step it connects to.
// A map page changes when its canvas or any note it links to changes.
function mapLastChanged(s) {
  const canvas = fs.readFileSync(path.join(VAULT, s.map), "utf8")
  const titles = new Set([...canvas.matchAll(/\[\[([^\]|#]+)/g)].map((m) => m[1].trim()))
  const dates = [lastChanged(s.map)]
  for (const t of titles) {
    const rel = notePath(t)
    if (rel) dates.push(lastChanged(rel))
  }
  return dates.sort().at(-1)
}

function mapPage(s) {
  const canvas = JSON.parse(fs.readFileSync(path.join(VAULT, s.map), "utf8"))
  const texts = canvas.nodes.filter((n) => n.type === "text")
  const byId = Object.fromEntries(texts.map((n) => [n.id, n]))
  const inside = (n, g) =>
    n.x >= g.x && n.y >= g.y && n.x + n.width <= g.x + g.width && n.y + n.height <= g.y + g.height
  const byPos = (a, b) => a.y - b.y || a.x - b.x
  const groups = canvas.nodes.filter((n) => n.type === "group").sort(byPos)
  const spine = new Map()
  for (const g of groups) for (const n of texts.filter((n) => inside(n, g))) if (!spine.has(n.id)) spine.set(n.id, g.id)

  // attach every other node to a step (or to a node already attached), nearest first
  const owner = new Map() // id -> { parent, kind }
  const edges = canvas.edges.filter((e) => byId[e.fromNode] && byId[e.toNode])
  let changed = true
  while (changed) {
    changed = false
    for (const e of edges) {
      for (const [a, b, kind] of [
        [e.fromNode, e.toNode, e.label === "limit" ? "limit" : "more"],
        [e.toNode, e.fromNode, "uses"],
      ]) {
        const aKnown = spine.has(a) || owner.has(a)
        if (aKnown && !spine.has(b) && !owner.has(b)) {
          owner.set(b, { parent: a, kind: spine.has(a) ? kind : "sub" })
          changed = true
        }
      }
    }
  }
  // a background note or limit already listed under one step is listed again, without its
  // sub-list, under any other step the canvas links it to directly
  const extra = new Map() // step id -> [{ id, kind }]
  for (const e of edges) {
    for (const [step, other, kind] of [
      [e.fromNode, e.toNode, e.label === "limit" ? "limit" : null],
      [e.toNode, e.fromNode, "uses"],
    ]) {
      if (!kind || !spine.has(step) || spine.has(other) || owner.get(other)?.parent === step) continue
      const list = extra.get(step) ?? []
      if (!list.some((x) => x.id === other)) list.push({ id: other, kind })
      extra.set(step, list)
    }
  }
  const children = (id) => texts.filter((n) => owner.get(n.id)?.parent === id).sort(byPos)
  const parts = (n) => {
    const [link, ...rest] = n.text.split("\n")
    return { link, desc: rest.join(" ").trim() }
  }
  // everything hanging below a chip, flattened into one small list
  const below = (id) => children(id).flatMap((k) => [k, ...below(k.id)])
  const sub = (id, pad) => {
    const kids = below(id)
    return kids.length ? "\n" + kids.map((k) => `${pad}   - ${parts(k).link}`).join("\n") : ""
  }

  let body = ""
  let num = 1
  for (const g of groups) {
    const steps = texts.filter((n) => spine.get(n.id) === g.id).sort(byPos)
    if (!steps.length) continue
    body += `<div class="flow-group">\n\n<p class="flow-label">${g.label}</p>\n\n`
    for (const n of steps) {
      const { link, desc } = parts(n)
      const pad = " ".repeat(String(num).length + 2)
      body += `${num++}. **${link}**${desc ? ` <span class="flow-desc">${desc}</span>` : ""}\n`
      for (const k of children(n.id)) {
        const kd = parts(k)
        const kind = owner.get(k.id).kind
        const tag =
          kind === "uses"
            ? `<span class="flow-tag uses">Builds on</span>`
            : kind === "more"
              ? `<span class="flow-tag more">Expanded in</span>`
              : `<span class="flow-tag uses">${kind === "limit" ? "Limits" : kind}</span>`
        body += `${pad}- ${tag} ${kd.link}${kd.desc ? ` <span class="flow-desc">${kd.desc}</span>` : ""}${sub(k.id, pad)}\n`
      }
      for (const { id, kind } of (extra.get(n.id) ?? []).sort((a, b) => byPos(byId[a.id], byId[b.id]))) {
        const kd = parts(byId[id])
        const tag = `<span class="flow-tag uses">${kind === "limit" ? "Limits" : "Builds on"}</span>`
        body += `${pad}- ${tag} ${kd.link}${kd.desc ? ` <span class="flow-desc">${kd.desc}</span>` : ""}\n`
      }
    }
    body += `\n</div>\n\n`
  }

  return `---
title: ${s.title}
description: ${s.blurb}
unlisted: true
sitemap: true
lastmod: ${mapLastChanged(s)}
---

<div class="flow-intro">

<a class="start-reading" href="${slug(s.start)}" data-no-popover="true">Start reading →</a>

</div>

<div class="flow">

${body}</div>
`
}

fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(OUT, { recursive: true })
const GLOSSARY = {
  Probability: glossaryOf("Probability/Probability Theory.md"),
  "Machine Learning": glossaryOf("Machine Learning/Machine Learning.md"),
}
for (const f of FOLDERS) listPages(f)
for (const [f, subject] of Object.entries(APPENDIX)) addPage(f, `${subject}/Maths Appendix/${path.basename(f)}`)
for (const f of FOLDERS) copyTree(f, GLOSSARY[f])
for (const [f, subject] of Object.entries(APPENDIX))
  copyFile(f, `${subject}/Maths Appendix/${path.basename(f)}`)
fs.mkdirSync(path.join(OUT, "Maps"), { recursive: true })
for (const s of SUBJECTS) {
  fs.writeFileSync(path.join(OUT, "Maps", s.page + ".md"), annotateMap(mapPage(s), s.title))
}
fs.writeFileSync(path.join(OUT, "index.md"), homePage())
// folder pages (the automatic note lists) get a title and search description of their own
const FOLDER_PAGES = {
  Probability: [
    "Probability",
    "Probability notes with full derivations: probability spaces, distributions, transformations, moments, limit theorems and point estimators.",
  ],
  "Probability/Maths Appendix": [
    "Maths Appendix",
    "Maths used by the probability notes: the Gaussian integral and the gamma function, derived step by step.",
  ],
  "Machine Learning/Maths Appendix": [
    "Maths Appendix",
    "Maths used by the machine learning notes: entropy and KL divergence, matrix calculus, and Lagrange multipliers with the KKT conditions.",
  ],
}
for (const [dir, [title, description]] of Object.entries(FOLDER_PAGES))
  fs.writeFileSync(
    path.join(OUT, dir, "index.md"),
    `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\n---\n`,
  )
// search engines: crawl everything, and here is the sitemap
const SITE = fs.readFileSync("quartz.config.yaml", "utf8").match(/^\s*baseUrl:\s*["']?([^"'\s]+)/m)[1]
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: https://${SITE}/sitemap.xml\n`)
console.log("Exported to", OUT)
