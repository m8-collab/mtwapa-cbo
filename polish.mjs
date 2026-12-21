// Run once from the project folder:  node polish.mjs
import fs from "node:fs";

const cssPath = "app/globals.css";
let css = fs.readFileSync(cssPath, "utf8");
const MARK = "/* === polish pass v1 === */";
if (!css.includes(MARK)) {
  // 4. every neutral shade moves to the brand hue (201), keeping each one's lightness
  const hues = { "#d5e3e1": "hsl(201 28% 87%)", "#4c6670": "hsl(201 22% 35%)", "#d7e9e6": "hsl(201 40% 89%)", "#cfe0de": "hsl(201 32% 85%)", "#b7cbc7": "hsl(201 22% 76%)", "#9fb6b3": "hsl(201 20% 66%)", "#718783": "hsl(201 14% 49%)" };
  for (const [from, to] of Object.entries(hues)) css = css.replace(new RegExp(from, "gi"), to);
  css += "\n" + `/* === polish pass v1 === */
:root{--ink:hsl(201 45% 11%);--focus:#075985}
/* 1. fewer alignment lines: separate with space, tint and soft shadow instead of rules */
.header{border-bottom:0;box-shadow:0 8px 20px -14px hsl(201 45% 11% / .35)}
.page-head{border-bottom:0}
.thumb,.side-photo{border-bottom:0}
.values li{border:0;background:hsl(201 45% 93%)}
.timeline{border-left:0}
.results th,.results td{border-bottom:0}
.results tbody tr:nth-child(even){background:hsl(201 45% 93%)}
/* 3. motion stays on transform and opacity (GPU, smooth at screen refresh rate) */
.nav-btn{transition:transform .15s}
.nav-btn:hover{box-shadow:none}
/* 5. buttons stay on one line */
.btns{flex-wrap:nowrap}
.btn{white-space:nowrap}
@media(max-width:420px){.btns{gap:.5rem}.btn{padding:.7rem 1rem;font-size:.95rem}}
/* 6. eased gradient (stops follow an ease-in-out curve, no visible band) */
.page-head{background:linear-gradient(110deg,rgb(241 245 249) 0%, rgb(241 245 249) 12.5%, rgb(240 244 249) 25%, rgb(236 243 248) 37.5%, rgb(230 240 248) 50%, rgb(223 238 247) 62.5%, rgb(219 237 246) 75%, rgb(218 236 246) 87.5%, rgb(218 236 246) 100%)}
/* 7. slashed zeros in code and account numbers */
code,pre,kbd,samp{font-family:ui-monospace,"Cascadia Mono","SF Mono",Consolas,monospace}
code,pre,kbd,samp,.paybill{font-variant-numeric:slashed-zero tabular-nums;font-feature-settings:"zero" 1}
/* 8. overlapping layers fade as one group */
.sub,.fade-group{isolation:isolate}
.fade-group{opacity:var(--fade,1)}
/* 9. highlights stick out (dark ink on the accent colour, 4.5:1 or better) */
h1 em,h2 em,mark,.hl{font-style:normal;font-weight:800;background:var(--amber-red);color:hsl(201 60% 6%);padding:.04em .3em;border-radius:.2em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
/* 11. keep the focus ring on everything interactive */
:where(a,button,input,textarea,select,summary,[tabindex]):focus-visible{outline:3px solid var(--focus);outline-offset:3px}
:is(.give,.band,.footer,.hero,.home-give,.home-values) :focus-visible{outline-color:var(--cloudy-white)}
/* 12. no thin or tiny text */
body{font-weight:400}
.small,figcaption,.photos figcaption,.eyebrow,small{font-size:max(.9375rem,15px);font-weight:500;opacity:1}
.page-head .breadcrumbs li,.page-head .breadcrumbs a,.home-hero-caption span,.home-pillar-hint,.home-contact-grid div>span{font-size:max(.9375rem,15px);font-weight:500}
code.pay{font-family:ui-monospace,"Cascadia Mono","SF Mono",Consolas,monospace;font-weight:700;background:hsl(201 45% 93%);padding:.05em .35em;border-radius:.25em}
/* 14. full-screen uses svh, so phone browser bars never cut the page */
body{min-height:100svh;display:flex;flex-direction:column}
main{flex:1 0 auto}
.fullscreen{min-height:100svh}
`;
  fs.writeFileSync(cssPath, css);
  console.log("globals.css updated");
} else console.log("globals.css already polished");

// 2. richer meta tags: locale, canonical page url, browser theme colour
const layoutPath = "app/layout.tsx";
let layout = fs.readFileSync(layoutPath, "utf8");
if (!layout.includes("themeColor")) {
  layout = layout.replace('openGraph: { type: "website",', 'openGraph: { type: "website", locale: "en_KE", url: siteUrl,');
  layout += '\nexport const viewport = { themeColor: "#0369A1" };\n';
  fs.writeFileSync(layoutPath, layout);
  console.log("layout.tsx updated");
}

// 7. paybill and account numbers on the Donate page: monospace with slashed zeros
const donatePath = "app/donate/page.tsx";
if (fs.existsSync(donatePath)) {
  let d = fs.readFileSync(donatePath, "utf8");
  d = d.replace("<strong>{site.paybill}</strong>", '<code className="pay">{site.paybill}</code>').replace("<strong>{site.account}</strong>", '<code className="pay">{site.account}</code>');
  fs.writeFileSync(donatePath, d);
}
