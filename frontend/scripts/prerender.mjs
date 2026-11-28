// Dijalankan otomatis oleh `npm run build`. Mengisi HTML beranda dan /template/ dengan isi halaman
// (teks tampil sebelum JavaScript jalan, terbaca Google), plus data bisnis JSON-LD dan robots.txt.
// Canonical, og:url, gambar preview absolut, dan sitemap.xml dibuat kalau SITE_URL (src/lib/utils.ts) terisi.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const ssr = path.resolve("dist-ssr");
const { render, SITE_URL, BRAND_CONTACTS } = await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);
const url = SITE_URL.replace(/\/$/, "");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const homeDescription = template.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? "";

const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "VORDEV",
  description: homeDescription,
  email: BRAND_CONTACTS.email,
  telephone: `+${BRAND_CONTACTS.whatsappNumber}`,
  areaServed: { "@type": "Country", name: "Indonesia" },
  sameAs: BRAND_CONTACTS.socials.map((s) => s.href),
  ...(url && { url, logo: `${url}/assets/icon.svg`, image: `${url}/assets/og-cover.png` }),
};

function page(route, meta) {
  let out = template.replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);
  const set = (re, value) => (out = out.replace(re, (_, start) => start + esc(value)));
  if (meta.title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`);
    set(/(<meta\s+property="og:title"\s+content=")[^"]*/, meta.title);
  }
  if (meta.description) {
    set(/(<meta\s+name="description"\s+content=")[^"]*/, meta.description);
    set(/(<meta\s+property="og:description"\s+content=")[^"]*/, meta.description);
  }
  const head = [];
  if (url) {
    set(/(<meta\s+property="og:image"\s+content=")[^"]*/, `${url}/assets/og-cover.png`);
    head.push(`<link rel="canonical" href="${url}${route}" />`, `<meta property="og:url" content="${url}${route}" />`);
  }
  if (meta.jsonld) head.push(`<script type="application/ld+json">${JSON.stringify(meta.jsonld).replace(/</g, "\\u003c")}</script>`);
  return out.replace("</head>", () => `    ${head.join("\n    ")}\n  </head>`);
}

fs.writeFileSync(path.join(dist, "index.html"), page("/", { jsonld: business }));
fs.mkdirSync(path.join(dist, "template"), { recursive: true });
fs.writeFileSync(
  path.join(dist, "template", "index.html"),
  page("/template/", {
    title: "Katalog Template — VORDEV",
    description: "Template website portofolio dan company profile siap pakai dari VORDEV. Bayar lewat Lynk.id, file dan panduan dikirim otomatis.",
  })
);

const robots = ["User-agent: *", "Allow: /"];
if (url) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ["/", "/template/"].map((u) => `  <url><loc>${url}${u}</loc><lastmod>${today}</lastmod></url>`);
  fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
  robots.push("", `Sitemap: ${url}/sitemap.xml`);
} else {
  console.warn("Prerender: SITE_URL kosong, jadi canonical, og:url, dan sitemap.xml dilewati. Isi di src/lib/utils.ts.");
}
fs.writeFileSync(path.join(dist, "robots.txt"), robots.join("\n") + "\n");
fs.rmSync(ssr, { recursive: true, force: true });
console.log("Prerender: / dan /template/ selesai.");
