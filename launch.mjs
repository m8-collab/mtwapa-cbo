// Run once from the project folder:  node launch.mjs
// Adds: Microsoft Clarity (off until you set an ID), Google and Bing verification tags,
// "<Service> in Mtwapa" page titles + Service schema on each program page,
// robots.txt rules that keep admin pages out of search, and a privacy note for Clarity.
import fs from "node:fs";

const edit = (file, fn) => {
  if (!fs.existsSync(file)) return console.log("skipped (not found):", file);
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  const out = fn(raw.replace(/\r\n/g, "\n"));
  if (out === null) return console.log("already done:", file);
  fs.writeFileSync(file, crlf ? out.replace(/\n/g, "\r\n") : out);
  console.log("updated:", file);
};
const swap = (s, from, to, label) => {
  if (!s.includes(from)) { console.log("  warning: could not find", label); return s; }
  return s.replace(from, to);
};

// 4. Microsoft Clarity: loads only on the live site, and only when NEXT_PUBLIC_CLARITY_ID is set
fs.writeFileSync("components/Analytics.tsx", `import Script from "next/script";

export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_CLARITY_ID;
  if (!id || !/^[a-z0-9]+$/i.test(id) || process.env.NODE_ENV !== "production") return null;
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {\`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","\${id}");\`}
    </Script>
  );
}
`);
console.log("created: components/Analytics.tsx");

// 1 + 5. Google and Bing verification tags, plus the Clarity component
edit("app/layout.tsx", (s) => {
  if (s.includes("Analytics")) return null;
  s = swap(s, 'import Footer from "@/components/Footer";', 'import Footer from "@/components/Footer";\nimport Analytics from "@/components/Analytics";', "Footer import");
  s = swap(s, '  alternates: { canonical: "./" },', `  alternates: { canonical: "./" },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },`, "alternates line");
  return swap(s, "<Footer />", "<Footer />\n        <Analytics />", "<Footer />");
});

// 7 + 8. "<Service> in <Service Area>" titles and Service schema on every program page
edit("app/programs/[slug]/page.tsx", (s) => {
  if (s.includes("areaServed")) return null;
  s = swap(s, /import \{ programs,/.exec(s)?.[0] ?? "import { programs,", "import { siteUrl, programs,", "lib/site import");
  s = swap(s, 'return { title: p?.title ?? "Program", description: p?.short };',
    'return { title: p ? `${p.title} in Mtwapa` : "Program", description: p ? `${p.short} ${site.name} serves Mtwapa and Kilifi County.` : undefined };', "generateMetadata");
  return swap(s, "<PageHead title={p.title} intro={p.short} />", `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: p.title, description: p.short, areaServed: { "@type": "AdministrativeArea", name: "Mtwapa, Kilifi County, Kenya" }, provider: { "@type": "NGO", name: site.name, url: siteUrl } }) }} />
      <PageHead title={p.title} intro={p.short} />`, "PageHead");
});

// 2. robots.txt: keep admin, login and API pages out of search results
edit("app/robots.ts", (s) => {
  if (s.includes("disallow")) return null;
  return swap(s, 'rules: { userAgent: "*", allow: "/" }', 'rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/auth/", "/api/"] }', "robots rules");
});

// Privacy page: say that Clarity is used
edit("app/privacy/page.tsx", (s) => {
  if (s.includes("Clarity")) return null;
  return swap(s, "This website does not use advertising trackers.", "This website does not use advertising trackers. We use Microsoft Clarity, a free analytics tool, to see how visitors use the site (for example which pages are viewed and where people click and scroll) so we can improve it. Clarity may set cookies and does not record what you type into forms.", "privacy sentence");
});
