import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SERVER_ENTRY = path.join(DIST_DIR, 'server', 'entry-server.js');
const DATA_PATH = path.join(ROOT, 'src', 'data', 'animals.json');

const SITE_URL = (process.env.SITE_URL || 'https://animalindex.mainindex.fun').replace(/\/+$/, '');
const SITE_NAME = 'Animal Index';

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const db = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

const { render } = await import(pathToFileURL(SERVER_ENTRY).href);

function escHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const routes = [
  {
    url: '/',
    title: 'Animal Index — Wildlife Atlas of Species, Habitats & Records',
    description:
      'Explore mammals, birds, reptiles, amphibians, fish, and invertebrates across Earth’s major biomes with physical specs, conservation status, and side-by-side comparisons.'
  },
  {
    url: '/animals/',
    title: 'All Wildlife Species | Animal Index',
    description: `Browse all ${db.animals.length} profiled mammals, birds, reptiles, amphibians, fish, and invertebrates in Animal Index.`
  },
  {
    url: '/habitats/',
    title: "Earth's Biomes & Wildlife Habitats | Animal Index",
    description: `Explore ${db.habitats.length} major terrestrial, freshwater, and marine habitats and the wildlife adapted to each.`
  },
  {
    url: '/lists/',
    title: 'Animal Index Top 10 Lists | Animal Index',
    description: 'Ranked biological records: heaviest, fastest, longest-lived, longest animals, and endangered species spotlight.'
  },
  {
    url: '/compare/',
    title: 'Compare Two Animal Species Side by Side | Animal Index',
    description: 'Compare any two animal species by body length, mass, top speed, lifespan, diet, and IUCN status.'
  },
  {
    url: '/about/',
    title: 'About Animal Index',
    description: 'Data sources, methodology, and scope of the Animal Index wildlife reference atlas.'
  },
  {
    url: '/contact/',
    title: 'Contact | Animal Index',
    description: 'Contact Animal Index for data corrections, feedback, or inquiries.'
  },
  {
    url: '/privacy/',
    title: 'Privacy Policy | Animal Index',
    description: 'Privacy policy for Animal Index.'
  },
  {
    url: '/terms/',
    title: 'Terms of Use | Animal Index',
    description: 'Terms of use for Animal Index.'
  }
];

for (const c of db.categories) {
  routes.push({
    url: `/categories/${c.id}/`,
    title: `${c.name} | Animal Index`,
    description: c.description
  });
}

for (const h of db.habitats) {
  const habImg = db.images?.habitats?.[h.id];
  routes.push({
    url: `/habitats/${h.id}/`,
    title: `${h.name} — Wildlife & Biome Profile | Animal Index`,
    description: `${h.name} (${h.climateZone}): ${h.tagline}`,
    image: habImg ? `${SITE_URL}${habImg}` : undefined
  });
}

for (const l of db.lists) {
  routes.push({
    url: `/lists/${l.id}/`,
    title: `${l.title} | Animal Index`,
    description: l.subtitle
  });
}

for (const a of db.animals) {
  const aniImg = db.images?.animals?.[a.id];
  routes.push({
    url: `/animals/${a.id}/`,
    title: `${a.commonName} (${a.scientificName}) | Animal Index`,
    description: a.tagline,
    image: aniImg ? `${SITE_URL}${aniImg}` : undefined,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${a.commonName} (${a.scientificName})`,
      description: a.tagline,
      image: aniImg ? `${SITE_URL}${aniImg}` : undefined,
      mainEntityOfPage: `${SITE_URL}/animals/${a.id}/`,
      publisher: { '@type': 'Organization', name: SITE_NAME }
    }
  });
}

for (const route of routes) {
  const appHtml = render(route.url);
  const canonical = `${SITE_URL}${route.url}`;
  const headTags = [
    `<title>${escHtml(route.title)}</title>`,
    `<meta name="description" content="${escHtml(route.description)}" />`,
    `<link rel="canonical" href="${escHtml(canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escHtml(SITE_NAME)}" />`,
    `<meta property="og:title" content="${escHtml(route.title)}" />`,
    `<meta property="og:description" content="${escHtml(route.description)}" />`,
    `<meta property="og:url" content="${escHtml(canonical)}" />`,
    route.image ? `<meta property="og:image" content="${escHtml(route.image)}" />` : '',
    `<meta name="twitter:card" content="${route.image ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escHtml(route.description)}" />`,
    route.image ? `<meta name="twitter:image" content="${escHtml(route.image)}" />` : '',
    route.jsonLd ? `<script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>` : ''
  ]
    .filter(Boolean)
    .join('\n    ');

  let html = template.replace(/<title>[\s\S]*?<\/title>/, headTags);
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/>\s*\n\s*(?=<link rel="icon")/, '');
  html = html.replace('<div id="root"><!--app-html--></div>', `<div id="root">${appHtml}</div>`);

  const outFile =
    route.url === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, route.url.replace(/^\/|\/$/g, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
}

const notFoundHtml = template.replace(
  '<div id="root"><!--app-html--></div>',
  `<div id="root">${render('/')}</div>`
);
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${escHtml(`${SITE_URL}${r.url}`)}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(
  path.join(DIST_DIR, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8'
);

fs.rmSync(path.join(DIST_DIR, 'server'), { recursive: true, force: true });

console.log(`Prerendered ${routes.length} routes into dist/.`);
