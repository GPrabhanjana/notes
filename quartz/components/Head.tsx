import { i18n } from "../i18n"
import { FullSlug, getFileExtension, joinSegments, pathToRoot, simplifySlug } from "../util/path"
import { CSSResourceToStyleElement, JSResourceToScriptElement } from "../util/resources"
import { googleFontHref, googleFontSubsetHref } from "../util/theme"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { unescapeHTML } from "../util/escape"
import { realDate } from "../util/dates"

export default (() => {
  const Head: QuartzComponent = ({
    cfg,
    fileData,
    externalResources,
    ctx,
  }: QuartzComponentProps) => {
    // the home page's title is the site name already, so it gets no suffix
    const titleSuffix = fileData.slug === "index" ? "" : (cfg.pageTitleSuffix ?? "")
    const title =
      (fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title) + titleSuffix
    const description =
      fileData.frontmatter?.socialDescription ??
      fileData.frontmatter?.description ??
      unescapeHTML(fileData.description?.trim() ?? i18n(cfg.locale).propertyDefaults.description)

    const { css, js, additionalHead } = externalResources

    const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
    const path = url.pathname as FullSlug
    const baseDir = fileData.slug === "404" ? path : pathToRoot(fileData.slug!)
    const iconPath = joinSegments(baseDir, "static/icon.png")

    // The page's public URL, as the sitemap lists it: `folder/` for `folder/index`,
    // no `index` for the home page, encoded.
    const isNotFound = fileData.slug === "404"
    const pageUrl = isNotFound
      ? url.toString()
      : joinSegments(url.toString(), encodeURI(simplifySlug(fileData.slug!)))
    // Notes (not the home page, folder or tag pages) are articles.
    const isArticle =
      !isNotFound &&
      fileData.relativePath !== undefined &&
      fileData.slug !== "index" &&
      !fileData.slug!.endsWith("/index") &&
      !fileData.slug!.startsWith("tags/")
    // Real dates only: a date no source gave is the build time (see util/dates), and an
    // invalid `published:` gives none.
    const published = isArticle ? realDate(fileData, "published")?.toISOString() : undefined
    // the export writes the real last change as `lastmod`; `modified` there only sets menu order
    const lastmodRaw = (fileData.frontmatter as Record<string, unknown> | undefined)?.lastmod
    const lastmod = lastmodRaw ? new Date(String(lastmodRaw)) : undefined
    const modified = isArticle
      ? lastmod && !isNaN(lastmod.getTime())
        ? lastmod.toISOString()
        : realDate(fileData, "modified")?.toISOString()
      : undefined

    const usesCustomOgImage = ctx.cfg.plugins.emitters.some((e) => e.name === "CustomOgImages")
    // the Fonts plugin (configuration.fonts, on by default) loads the fonts itself
    const fontsPluginOn = ctx.cfg.plugins.emitters.some((e) => e.name === "Fonts")
    const ogImageDefaultPath = `https://${cfg.baseUrl}/static/og-image.png`

    const coreStylesheet = css[0]?.content
    const coreScript = js.find(
      (r) => r.loadTime === "beforeDOMReady" && r.contentType === "external",
    )

    return (
      <head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!localStorage.getItem("theme"))localStorage.setItem("theme","dark")}catch(e){}
(function(){
  function close(){document.body.classList.remove("menu-open")}
  function setup(){
    var body=document.getElementById("quartz-body");
    if(!body||document.querySelector(".site-bar"))return;
    var bar=document.createElement("header");bar.className="site-bar";
    var b=document.createElement("button");
    b.className="menu-toggle";b.setAttribute("aria-label","Menu");
    b.innerHTML="<span></span><span></span><span></span>";
    b.onclick=function(e){e.stopPropagation();document.body.classList.toggle("menu-open")};
    var t=document.createElement("a");t.className="site-name";t.href="/";t.textContent="Prabhanjana's Notes";
    // back and forward through the pages visited, as in Obsidian
    var hist=document.createElement("div");hist.className="history-nav";
    [["back","Back","15 18 9 12 15 6"],["forward","Forward","9 18 15 12 9 6"]].forEach(function(d){
      var h=document.createElement("button");h.className="history-btn history-"+d[0];
      h.setAttribute("aria-label",d[1]);h.title=d[1];
      h.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="'+d[2]+'"></polyline></svg>';
      h.onclick=function(){if(d[0]==="back")history.back();else history.forward()};
      hist.appendChild(h);
    });
    bar.appendChild(b);bar.appendChild(hist);bar.appendChild(t);
    var s=document.createElement("div");s.className="menu-scrim";s.onclick=close;
    body.prepend(s);body.prepend(bar);
    historyState();
  }
  // greyed out when there is nowhere to go (browsers with the Navigation API; others keep both on)
  function historyState(){
    var n=window.navigation;if(!n||n.canGoBack===undefined)return;
    var bk=document.querySelector(".history-back"),fw=document.querySelector(".history-forward");
    if(bk)bk.disabled=!n.canGoBack;
    if(fw)fw.disabled=!n.canGoForward;
  }
  if(window.navigation&&window.navigation.addEventListener)window.navigation.addEventListener("currententrychange",function(){setTimeout(historyState,0)});
  window.addEventListener("popstate",historyState);
  // hover notes: symbols (data-tip, defined in the page's notation list) and abbreviations
  var tip=null,cur=null;
  function hide(){if(tip)tip.style.display="none";cur=null}
  function show(el){
    var html="";
    var id=el.getAttribute("data-tip");
    if(id!==null){
      var root=el.closest("article")||document;
      var d=root.querySelector('.ndef[data-ndef="'+id+'"]');
      if(!d)return;
      html=d.parentElement.innerHTML.replace(/<span class="ndef"[^>]*><\\/span>/,"");
    } else html=el.getAttribute("data-full");
    // page changes inside the site replace the body, which removes the note box: make a new one
    if(!tip||!tip.isConnected){tip=document.createElement("div");tip.className="hover-note";document.body.appendChild(tip)}
    if(id===null)tip.textContent=html;else tip.innerHTML=html;
    tip.style.display="block";
    var r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
    var x=Math.min(Math.max(8,r.left+r.width/2-w/2),window.innerWidth-w-8);
    var y=r.top-h-8;if(y<56)y=r.bottom+8;
    tip.style.left=x+"px";tip.style.top=y+"px";cur=el;
  }
  document.addEventListener("mouseover",function(e){
    var el=e.target.closest&&e.target.closest("[data-tip],abbr[data-full]");
    if(el===cur)return;
    if(el)show(el);else hide();
  });
  // touch screens: a tap shows the note, a tap anywhere else hides it
  document.addEventListener("click",function(e){
    var el=e.target.closest&&e.target.closest("[data-tip],abbr[data-full]");
    if(el)show(el);else hide();
  });
  document.addEventListener("scroll",hide,true);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){close();hide()}});
  document.addEventListener("prenav",function(){close();hide()});
  // reading track: remember whether the reader came in from Probability or Machine Learning,
  // and show the matching Next link on Probability Theory (where both tracks start)
  function track(){
    var p=location.pathname.toLowerCase(),t=null;
    while(p.length>1&&p.charAt(p.length-1)==="/")p=p.slice(0,-1);
    try{t=sessionStorage.getItem("track")}catch(e){}
    if(p.indexOf("/maps/machine-learning-map")>=0||p==="/machine-learning"||p.indexOf("/machine-learning/")===0)t="ml";
    else if(p.indexOf("/maps/probability-map")>=0||(p.indexOf("/probability/")===0&&p.indexOf("probability-theory")<0))t="probability";
    t=t||"probability";
    try{sessionStorage.setItem("track",t)}catch(e){}
    document.querySelectorAll(".track-next").forEach(function(el){el.style.display=el.getAttribute("data-track")===t?"inline-block":"none"});
  }
  document.addEventListener("nav",setup);
  document.addEventListener("DOMContentLoaded",setup);
  document.addEventListener("nav",historyState);
  document.addEventListener("nav",track);
  document.addEventListener("DOMContentLoaded",track);
})();`,
          }}
        />
        {coreStylesheet && <link rel="preload" href={coreStylesheet} as="style" />}
        {coreScript && coreScript.contentType === "external" && (
          <link rel="preload" href={coreScript.src} as="script" />
        )}
        {cfg.theme.cdnCaching && cfg.theme.fontOrigin === "googleFonts" && !fontsPluginOn && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            {/* Font files are fetched with CORS, so only a CORS connection is reused. */}
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href={googleFontHref(cfg.theme)} />
            {cfg.theme.typography.title && (
              <link rel="stylesheet" href={googleFontSubsetHref(cfg.theme, cfg.pageTitle)} />
            )}
          </>
        )}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta property="og:site_name" content={cfg.pageTitle} />
        <meta property="og:title" content={title} />
        <meta property="og:type" content={isArticle ? "article" : "website"} />
        {published && <meta property="article:published_time" content={published} />}
        {modified && <meta property="article:modified_time" content={modified} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta property="og:image:alt" content={description} />

        {!usesCustomOgImage && (
          <>
            <meta property="og:image" content={ogImageDefaultPath} />
            <meta property="og:image:url" content={ogImageDefaultPath} />
            <meta name="twitter:image" content={ogImageDefaultPath} />
            <meta
              property="og:image:type"
              content={`image/${getFileExtension(ogImageDefaultPath) ?? "png"}`}
            />
          </>
        )}

        {cfg.baseUrl && (
          <>
            <meta property="twitter:domain" content={cfg.baseUrl}></meta>
            <meta property="og:url" content={pageUrl}></meta>
            <meta property="twitter:url" content={pageUrl}></meta>
            {!isNotFound && <link rel="canonical" href={pageUrl} />}
          </>
        )}

        <link rel="icon" href={iconPath} />
        <meta name="description" content={description} />
        <meta name="generator" content="Quartz" />

        {css.map((resource) => CSSResourceToStyleElement(resource, true))}
        {js
          .filter((resource) => resource.loadTime === "beforeDOMReady")
          .map((res) => JSResourceToScriptElement(res, true))}
        {additionalHead.map((resource) => {
          if (typeof resource === "function") {
            return resource(fileData)
          } else {
            return resource
          }
        })}
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor
