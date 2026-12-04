/**
 * GitHub Pages has no SPA rewrite. Copy the built index to each legal path so a
 * direct visit returns 200, and put a plain-text version of that document in
 * #root so a crawler that does not run JavaScript still sees the right page.
 * React replaces #root on load.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { legalPages } from "../src/legal/legalContent.js";
import { site } from "../src/site.config.js";

const distIndex = readFileSync("dist/index.html", "utf8");
const legacy = {
  "/privacy": "/customer/privacy",
  "/terms": "/customer/terms",
  "/about": "/customer/about",
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const rich = (value) =>
  escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

const phones = site.contact.phones
  .map((phone) => `<a href="tel:${escapeHtml(phone.href)}">${escapeHtml(phone.display)}</a>`)
  .join(" · ");

const staticDoc = (doc) => {
  const sections = doc.sections
    .map((section) => {
      const paragraphs = (section.paragraphs ?? []).map((text) => `<p>${rich(text)}</p>`).join("");
      const items = section.items
        ? `<ul>${section.items.map((item) => `<li>${rich(item)}</li>`).join("")}</ul>`
        : "";
      const after = (section.paragraphsAfter ?? [])
        .map((text) => `<p>${rich(text)}</p>`)
        .join("");
      return `<section id="${escapeHtml(section.id)}"><h2>${escapeHtml(section.heading)}</h2>${paragraphs}${items}${after}</section>`;
    })
    .join("");

  return `<header><p><a href="https://nukzo.in/">Nukzo</a></p></header><main><p>${escapeHtml(doc.eyebrow)}</p><h1>${escapeHtml(doc.title)}</h1><p>${escapeHtml(doc.summary)}</p><p>${escapeHtml(doc.intro)}</p>${sections}<p>${escapeHtml(doc.contactNote)}</p><!--email_off--><p><a href="mailto:${escapeHtml(site.contact.email)}">${escapeHtml(site.contact.email)}</a></p><p>${phones}</p><!--/email_off--><p>${escapeHtml(site.contact.hours)}</p></main>`;
};

const pageFor = (pathname) => {
  const html = distIndex
    .replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(pageTitle(pathname))}</title>`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(pageDescription(pathname))}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="https://nukzo.in${pathname}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="https://nukzo.in${pathname}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${escapeHtml(pageTitle(pathname))}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeHtml(pageDescription(pathname))}" />`
    )
    .replace(
      /<div id="root">[\s\S]*?<\/div>/,
      `<div id="root">${staticDoc(docFor(pathname))}</div>`
    );
  const dest = join("dist", pathname.slice(1), "index.html");
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
};

const docFor = (pathname) => legalPages[legacy[pathname] ?? pathname];

const pageTitle = (pathname) => `${docFor(pathname).title} — Nukzo`;

const pageDescription = (pathname) => docFor(pathname).summary;

for (const pathname of [...Object.keys(legalPages), ...Object.keys(legacy)]) {
  pageFor(pathname);
}

writeFileSync(join("dist", "404.html"), distIndex);
console.log("Wrote legal page fallbacks and dist/404.html");
