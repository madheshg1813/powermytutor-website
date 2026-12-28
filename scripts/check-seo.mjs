// Runs after every build and fails it when a page breaks an SEO rule, so nothing incomplete can be deployed.
// The rules are explained in CLAUDE.md.
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://www.powermytutor.com';
const DIST = new URL('../dist/', import.meta.url);
const NOT_PAGES = ['/404', '/login', '/signup']; // the error page and the redirects to the app
const NO_FAQ = ['/guides']; // a list of links with no questions on it
const OG = ['og:type', 'og:url', 'og:site_name', 'og:title', 'og:description', 'og:image', 'og:image:width', 'og:image:height', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'];
// What a page must describe, by its folder or address.
const NEEDS = [
  [/^\/$/, 'SoftwareApplication'],
  [/^\/pricing$/, 'SoftwareApplication'],
  [/^\/features\/./, 'Service'],
  [/^\/guides\/./, 'Article'],
  [/^\/(guides|features)$/, 'CollectionPage'],
  [/^\/(schools|home-tutors|coaching-institutes)$/, 'Service'],
  [/^\/demo$/, 'VideoObject'],
];
const FIELDS = {
  Organization: ['name', 'url', 'logo'],
  WebSite: ['name', 'url', 'publisher'],
  WebPage: ['url', 'name', 'description', 'inLanguage', 'isPartOf'],
  CollectionPage: ['url', 'name', 'description', 'inLanguage', 'isPartOf', 'mainEntity'],
  BreadcrumbList: ['itemListElement'],
  Service: ['name', 'serviceType', 'description', 'provider'],
  SoftwareApplication: ['name', 'applicationCategory', 'operatingSystem', 'offers'],
  Article: ['headline', 'image', 'datePublished', 'dateModified', 'author', 'publisher', 'mainEntityOfPage'],
  VideoObject: ['name', 'description', 'thumbnailUrl', 'uploadDate', 'contentUrl'],
  ItemList: ['itemListElement'],
  FAQPage: ['mainEntity'],
};

const read = (f) => readFileSync(new URL(f, DIST), 'utf8');
const plain = (s) => s
  .replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();

const problems = [];
const seen = new Map(); // text that may appear on one page only
const once = (kind, text, path) => {
  const key = `${kind}: ${text}`;
  if (seen.has(key)) problems.push(`${path}  same ${key} as ${seen.get(key)}`);
  else seen.set(key, path);
};

const files = readdirSync(DIST, { recursive: true }).map((f) => String(f).replace(/\\/g, '/')).filter((f) => f.endsWith('.html'));
const paths = files.map((f) => '/' + f.replace(/\.html$/, '').replace(/(^|\/)index$/, '')).filter((p) => !NOT_PAGES.includes(p));
const sitemap = existsSync(new URL('sitemap.xml', DIST)) ? [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]) : [];
const llms = existsSync(new URL('llms.txt', DIST)) ? read('llms.txt') : '';

for (const path of paths) {
  const bad = (what) => problems.push(`${path}  ${what}`);
  const html = read(path === '/' ? 'index.html' : `${path.slice(1)}.html`);
  const url = SITE + path;
  const attr = (re) => { const m = html.match(re); return m && plain(m[1]); };
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const text = plain(main);

  // Title, description, canonical, robots and sharing tags
  const title = attr(/<title>(.*?)<\/title>/) ?? '';
  const description = attr(/<meta name="description" content="([^"]*)"/) ?? '';
  if (!title || title.length > 60) bad(`title is ${title.length} characters (1 to 60)`);
  if (description.length < 120 || description.length > 160) bad(`description is ${description.length} characters (120 to 160)`);
  once('title', title, path);
  once('description', description, path);
  if (attr(/<link rel="canonical" href="([^"]*)"/) !== url) bad(`canonical is not ${url}`);
  if (process.env.PUBLIC_NOINDEX !== 'true' && !/<meta name="robots" content="index,follow"/.test(html)) bad('is hidden from search engines');
  for (const tag of OG) if (!new RegExp(`<meta (property|name)="${tag}" content="[^"]+"`).test(html)) bad(`${tag} is missing`);

  // Headings, images and links
  const heads = [...main.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [Number(m[1]), plain(m[2])]);
  if (heads.filter(([n]) => n === 1).length !== 1) bad('needs exactly one h1');
  heads.forEach(([n, t], i) => {
    if (n < 3) once(`h${n}`, t, path);
    if (i && n > heads[i - 1][0] + 1) bad(`heading "${t}" skips a level`);
  });
  if (/<img(?![^>]*\salt)[^>]*>/.test(html)) bad('has an image without alt text');
  const links = new Set([...main.matchAll(/<a[^>]*\shref="(\/[^"#?]*)/g)].map((m) => m[1]).filter((l) => l !== path));
  if (links.size < 3) bad(`links to ${links.size} other pages (at least 3)`);

  // Sitemap and llms.txt
  if (!sitemap.includes(url)) bad('is not in sitemap.xml');
  if (!llms.includes(`(${url})`)) bad('is not in llms.txt');

  // Schema
  let graph;
  try { graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph']; } catch { bad('has no valid schema'); continue; }
  const types = graph.map((n) => n['@type']);
  const need = ['Organization', 'WebSite', ...(path === '/' ? [] : ['BreadcrumbList']), ...NEEDS.filter(([re]) => re.test(path)).map(([, t]) => t)];
  for (const t of need) if (!types.includes(t)) bad(`schema has no ${t}`);
  if (!types.includes('WebPage') && !types.includes('CollectionPage')) bad('schema has no WebPage');
  for (const node of graph) for (const f of FIELDS[node['@type']] ?? []) if (!node[f] || node[f].length === 0) bad(`${node['@type']} schema has no ${f}`);
  const ids = new Set(graph.map((n) => n['@id']));
  JSON.stringify(graph, (_, v) => {
    if (v && typeof v === 'object' && Object.keys(v).length === 1 && v['@id'] && !ids.has(v['@id'])) bad(`schema points to ${v['@id']}, which is not on the page`);
    return v;
  });

  // Ten questions, all visible on the page and used nowhere else
  const questions = graph.find((n) => n['@type'] === 'FAQPage')?.mainEntity ?? [];
  if (!NO_FAQ.includes(path) && questions.length !== 10) bad(`has ${questions.length} FAQs in its schema (10)`);
  for (const q of questions) {
    once('question', q.name, path);
    once('answer', q.acceptedAnswer.text, path);
    if (!text.includes(plain(q.name)) || !text.includes(plain(q.acceptedAnswer.text))) bad(`FAQ "${q.name}" is in the schema but not on the page`);
  }
}

// Files for the whole site
const robots = existsSync(new URL('robots.txt', DIST)) ? read('robots.txt') : '';
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) problems.push('robots.txt  does not name the sitemap');
if (/^Disallow:\s*\/\s*$/m.test(robots)) problems.push('robots.txt  blocks the whole site');
if (!existsSync(new URL('llm.txt', DIST))) problems.push('llm.txt  is missing');
for (const loc of sitemap) if (!paths.includes(loc.slice(SITE.length))) problems.push(`sitemap.xml  lists ${loc}, which is not a page`);

if (problems.length) {
  console.error(`\nSEO check failed (rules: CLAUDE.md):\n${problems.map((p) => `  ${p}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`SEO check passed: ${paths.length} pages.`);
