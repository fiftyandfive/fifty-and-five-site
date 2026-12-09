#!/usr/bin/env node
// House rule for client imagery (public/images/work and public/images/sites):
// no image appears on more than one page. The one exception is a client's lead
// image, which may appear on the homepage, the work index and that client's own
// case study. Blog cover art is outside this rule. Run against a built site:
//   node scripts/check-image-reuse.mjs http://localhost:3000
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const CLIENT = /^\/images\/(work|sites)\//;

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/'))];
const uses = new Map(); // image -> Set(pages)

for (const path of paths) {
  const res = await fetch(base + path);
  if (!res.ok) continue;
  const html = await res.text();
  const start = html.indexOf('<main');
  const end = html.lastIndexOf('</main>');
  const main = start >= 0 && end > start ? html.slice(start, end) : html;
  const refs = [...main.matchAll(/\b(?:src|srcset|data-src)="([^"]+)"/gi)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0]));
  for (const ref of refs) {
    let file = ref.replace(/&amp;/g, '&');
    const inner = /[?&]url=([^&]+)/.exec(file);
    if (inner) file = decodeURIComponent(inner[1]);
    if (!CLIENT.test(file)) continue;
    if (!uses.has(file)) uses.set(file, new Set());
    uses.get(file).add(path);
  }
}

let bad = 0;
const report = (file, why, pages) => {
  bad += 1;
  console.log(`REPEATED ${file} (${why})\n   on ${[...pages].join(', ')}`);
};

for (const [file, pages] of uses) {
  if (pages.size < 2) continue;
  const caseStudies = [...pages].filter((p) => p.startsWith('/work/'));
  const others = [...pages].filter((p) => !p.startsWith('/work/') && p !== '/' && p !== '/work');
  if (others.length) report(file, 'on a page that is not the homepage, the work index or a case study', pages);
  else if (caseStudies.length > 1) report(file, 'on more than one case study', pages);
  else if (file.startsWith('/images/sites/') && caseStudies.length === 1 && !file.endsWith(`/${caseStudies[0].slice(6)}.jpg`)) report(file, "a site capture on another client's case study", pages);
}

// The same picture under two file names is still a repeat.
const byHash = new Map();
for (const file of uses.keys()) {
  let hash;
  try {
    hash = createHash('sha1').update(readFileSync(`public${file}`)).digest('hex');
  } catch {
    continue;
  }
  if (byHash.has(hash)) report(file, `same file content as ${byHash.get(hash)}`, uses.get(file));
  else byHash.set(hash, file);
}

console.log(`${uses.size} client images on ${paths.length} pages, ${bad} against the rule`);
process.exit(bad ? 1 : 0);
