#!/usr/bin/env node
// House rule: no image appears on more than one page. The one exception is a
// client's lead image, which may appear on the homepage, the work index and
// that client's own case study. Run against a built site:
//   node scripts/check-image-reuse.mjs http://localhost:3000
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const IGNORE = [/^\/images\/brand\//, /^\/images\/people\//, /^\/images\/testimonials\//, /\.svg$/, /^data:/];

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/');
const uses = new Map(); // image -> Set(pages)

for (const path of [...new Set(paths)]) {
  const res = await fetch(base + path);
  if (!res.ok) continue;
  const html = await res.text();
  const main = html.split(/<main[^>]*>/)[1]?.split('</main>')[0] ?? html;
  for (const tag of main.matchAll(/<img\b[^>]*>/g)) {
    const src = /\bsrc="([^"]+)"/.exec(tag[0])?.[1];
    if (!src) continue;
    let file = src.replace(/&amp;/g, '&');
    const inner = /[?&]url=([^&]+)/.exec(file);
    if (inner) file = decodeURIComponent(inner[1]);
    if (IGNORE.some((re) => re.test(file))) continue;
    if (!uses.has(file)) uses.set(file, new Set());
    uses.get(file).add(path);
  }
}

let bad = 0;
for (const [file, pages] of uses) {
  if (pages.size < 2) continue;
  const caseStudies = [...pages].filter((p) => p.startsWith('/work/'));
  const others = [...pages].filter((p) => !p.startsWith('/work/') && p !== '/' && p !== '/work');
  if (others.length === 0 && caseStudies.length <= 1) continue; // a lead image travelling
  bad += 1;
  console.log(`REPEATED ${file}\n   on ${[...pages].join(', ')}`);
}
console.log(`${uses.size} images on ${new Set(paths).size} pages, ${bad} repeated against the rule`);
process.exit(bad ? 1 : 0);
