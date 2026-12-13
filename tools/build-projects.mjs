// Generates one static page per project, from data/projects.js:
//   projects/<slug>/index.html, sitemap.xml, and the card data inlined in index.html
// Run from anywhere:  node tools/build-projects.mjs
import { mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECTS, pad, artInk } from '../data/projects.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://shlok.vengurlekar.co.in';
const OUT = join(ROOT, 'projects');

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Image layer for an art panel. Paths in the data are from the site root; pages live two folders down.
const artImg = (p, lazy) => p.image
  ? `<img class="art-img" src="../../${esc(p.image)}" alt="${lazy ? '' : esc(p.imageAlt || '')}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async" style="object-position:${esc(p.imagePos || 'center')}">`
  : '';
const ogImage = p => p.image ? `${SITE}/${p.image.replace(/\.webp$/, '-og.jpg')}` : `${SITE}/og-image.jpg`;
// Page accent for the progress bar and diagram: the first colour, or the second when the first is too pale for paper
const pageAccent = p => {
  const c = p.colors[0];
  const pale = parseInt(c.slice(1, 3), 16) > 200 && parseInt(c.slice(3, 5), 16) > 200 && parseInt(c.slice(5, 7), 16) > 200;
  return pale ? p.colors[1] : c;
};
const flowHtml = f => !f?.steps?.length ? '' : `
      <section class="flow" aria-label="How it works">
        <div class="flow-head"><span class="label">How it works</span><span class="label flow-live" aria-hidden="true">Step by step</span></div>
        <ol class="flow-steps" style="--n:${f.steps.length}">${f.steps.map(([label, detail], k) => `
          <li class="flow-node"><i class="flow-dot" aria-hidden="true"></i><span class="flow-i">${pad(k + 1)}</span><b>${esc(label)}</b>${detail ? `<small>${esc(detail)}</small>` : ''}</li>`).join('')}
        </ol>${f.note ? `
        <p class="flow-note"><span aria-hidden="true">↻</span>${esc(f.note)}</p>` : ''}
      </section>`;
const artStyle = p => `--c1:${p.colors[0]};--c2:${p.colors[1]};--art-ink:${artInk(p)}`;

const slugs = new Set();
for (const p of PROJECTS) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`Bad slug: ${p.slug}`);
  if (slugs.has(p.slug)) throw new Error(`Duplicate slug: ${p.slug}`);
  slugs.add(p.slug);
}

function page(p, i) {
  const n = PROJECTS.length;
  const prev = PROJECTS[(i - 1 + n) % n];
  const next = PROJECTS[(i + 1) % n];
  const url = `${SITE}/projects/${p.slug}/`;
  const desc = p.blurb.length > 200 ? p.blurb.slice(0, p.blurb.lastIndexOf(' ', 197)) + '…' : p.blurb;

  const meta = [
    p.context && ['Context', esc(p.context)],
    p.year && ['When', esc(p.year)],
    p.team && ['Team', esc(p.team)],
    p.status && ['Status', esc(p.status)],
    ['Stack', `<ul class="chips">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`],
    p.links?.length && ['Links', p.links.map(([l, u]) => `<a class="ext" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} <span aria-hidden="true">↗</span></a>`).join('<br>')],
  ].filter(Boolean);

  const sections = (p.sections || []).map(s => `
          <section class="section">
            <h2>${esc(s.title)}</h2>
            <div>
              ${(s.text || []).map(t => `<p>${esc(t)}</p>`).join('\n              ')}
              ${s.list ? `<ol>${s.list.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
            </div>
          </section>`).join('');

  const navCard = (q, label, cls) => `
        <a class="next ${cls}${q.image ? ' has-img' : ''}" href="../${q.slug}/index.html" style="${artStyle(q)}">
          ${artImg(q, true)}
          <span class="row"><span>${label}</span><span>${pad(PROJECTS.indexOf(q) + 1)}</span></span>
          <strong>${esc(q.title)}</strong>
        </a>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)} · Shlok Vengurlekar</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#efeeea">
  <link rel="icon" href="../../favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../../apple-touch-icon.png">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="Shlok Vengurlekar">
  <meta property="og:title" content="${esc(p.title)} · Shlok Vengurlekar">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${ogImage(p)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.title)} · Shlok Vengurlekar">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${ogImage(p)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../assets/project.css">
</head>
<body style="--pa:${pageAccent(p)}">
  <!-- Generated by tools/build-projects.mjs from data/projects.js. Edit the data, not this file. -->
  <header>
    <a href="../../index.html" class="logo">Shlok<span>.</span></a>
    <nav aria-label="Main">
      <a href="../../index.html#work">Work</a>
      <a href="../../index.html#achievements" class="hide-sm">Achievements</a>
      <a href="../../index.html#about" class="hide-sm">About</a>
      <a href="../../index.html#contact">Contact</a>
    </nav>
  </header>

  <main>
    <div class="wrap">
      <div class="crumbs label">
        <a href="../../index.html#work">← All work</a>
        <span>${pad(i + 1)} / ${pad(n)}</span>
      </div>

      <div class="art${p.image ? ' has-img' : ''}" style="${artStyle(p)}">
        ${artImg(p, false)}
        <div class="row"><span>${esc(p.kicker)}</span><span>${esc(p.stat)}</span></div>
        <div>
          <h1>${esc(p.title)}</h1>
        </div>
      </div>
${flowHtml(p.flow)}

      <div class="body">
        <aside class="meta">
          <dl>
            ${meta.map(([k, v]) => `<div><dt class="label">${k}</dt><dd>${v}</dd></div>`).join('\n            ')}
          </dl>
        </aside>

        <article>
          <p class="lead">${esc(p.blurb)}</p>
          ${p.facts?.length ? `<ul class="facts">${p.facts.map(([v, l]) => `<li><b>${esc(v)}</b><span>${esc(l)}</span></li>`).join('')}</ul>` : ''}
          ${sections}
          ${p.gallery?.length ? `<section class="gallery" aria-label="Images">${p.gallery.map(([src, alt, cap]) => `
            <figure>
              <img src="../../${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">
              ${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}
            </figure>`).join('')}
          </section>` : ''}
        </article>
      </div>

      <nav class="more" aria-label="More projects">${navCard(prev, '← Previous', 'left')}${navCard(next, 'Next →', 'right')}
      </nav>
    </div>
  </main>

  <footer class="label">
    <span>© ${new Date().getFullYear()} Shlok Vengurlekar</span>
    <a href="../../index.html#contact">Get in touch ↗</a>
  </footer>
  <script src="../../assets/project.js" defer></script>
  <!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "3f3516062f8647aea7cca3822269b05c"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
}

// Remove pages for projects that no longer exist, then write every page.
if (existsSync(OUT)) {
  for (const d of readdirSync(OUT)) if (!slugs.has(d)) rmSync(join(OUT, d), { recursive: true, force: true });
}
PROJECTS.forEach((p, i) => {
  const dir = join(OUT, p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), page(p, i));
});

// Inline the card data into the homepage. index.html must not import data/projects.js:
// browsers refuse module imports when the page is opened straight from disk (file://),
// and a failed import stops the whole homepage script.
const HOME = join(ROOT, 'index.html');
const BEGIN = '// BEGIN GENERATED PROJECTS';
const END = '    // END GENERATED PROJECTS';
const home = readFileSync(HOME, 'utf8');
const b = home.indexOf(BEGIN), e = home.indexOf(END);
if (b < 0 || e < b) throw new Error('index.html is missing the GENERATED PROJECTS markers');
const cards = PROJECTS.map(({ slug, title, kicker, stat, blurb, tags, colors, ink, image, imageAlt, imagePos }) =>
  ({ slug, title, kicker, stat, blurb, tags, colors, ...(ink && { ink }), ...(image && { image, imageAlt, imagePos }) }));
const block = `${BEGIN}: written by tools/build-projects.mjs from data/projects.js. Edit the data file, not this block.
    const PROJECTS = ${JSON.stringify(cards, null, 2).replace(/\n/g, '\n    ')};
    const pad = ${pad.toString()};
    const artInk = ${artInk.toString()};
`;
writeFileSync(HOME, home.slice(0, b) + block + home.slice(e));

const urls = ['/',...PROJECTS.map(p => `/projects/${p.slug}/`)];
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);

console.log(`Wrote ${PROJECTS.length} project pages and sitemap.xml`);
