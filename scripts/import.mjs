// One-off import of the live WordPress site into src/. Re-running overwrites
// the imported pages, so do not run it after editors have started editing.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import TurndownService from "turndown";

const SITE = "https://ruostejarvi.fi";
// WordPress slug -> [output file name, permalink, menu order]
const PAGES = {
  "blogger-gb-home": ["etusivu", "/", 0],
  hallitus: ["hallitus", "/hallitus/", 1],
  "historiaa-ja-nykypaivaa": ["historia", "/historiaa-ja-nykypaivaa/", 2],
  tiedostot: ["dokumentit", "/tiedostot/", 3],
  uutiset: ["uutiset", "/uutiset/", 4],
  yhteystiedot: ["yhteystiedot", "/yhteystiedot/", 5],
};

const turndown = new TurndownService({ headingStyle: "atx", bulletListMarker: "-" });
const failed = [];

async function download(url) {
  const target = path.join("src", decodeURIComponent(new URL(url).pathname));
  const response = await fetch(url);
  if (!response.ok) return failed.push(`${response.status} ${url}`);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, Buffer.from(await response.arrayBuffer()));
}

const response = await fetch(`${SITE}/wp-json/wp/v2/pages?per_page=100`);
if (!response.ok) throw new Error(`Page listing failed: ${response.status}`);
const pages = await response.json();
const files = new Set();

for (const page of pages) {
  if (!(page.slug in PAGES)) throw new Error(`Unexpected page: ${page.slug}`);
  const [name, permalink, order] = PAGES[page.slug];
  // Drop the lazy-load placeholders and keep the real images inside <noscript>.
  let html = page.content.rendered
    .replace(/<img[^>]*lazyload[^>]*>/g, "")
    .replace(/<\/?noscript>/g, "");
  for (const [url] of html.matchAll(/https:\/\/ruostejarvi\.fi\/(?:doccarit|wp-content)\/[^"\s]+/g)) {
    // Skip the resized variants that only appear in srcset.
    if (!/-\d+x\d+\.\w+$/.test(url)) files.add(url);
  }
  html = html.replace(/ (srcset|sizes)="[^"]*"/g, "").replaceAll(`${SITE}/`, "/");
  // The document list is generated from the folders, so only the page shell is kept.
  const body = name === "dokumentit" ? "" : turndown.turndown(html);
  const title = page.title.rendered;
  const layout = name === "dokumentit" ? "documents.njk" : "page.njk";
  await writeFile(
    `src/pages/${name}.md`,
    `---\ntitle: ${JSON.stringify(title)}\npermalink: ${permalink}\norder: ${order}\nlayout: ${layout}\n---\n\n${body}\n`,
  );
}

for (const url of files) await download(url);
console.error(`${pages.length} pages, ${files.size - failed.length}/${files.size} files`);
for (const line of failed) console.error(`FAILED ${line}`);
