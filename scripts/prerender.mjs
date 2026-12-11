import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { SourceTextModule } from 'node:vm';
import { JSDOM } from 'jsdom';
import { SITE_URL, canonicalUrl, publicPages } from '../site-pages.js';

const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const sourceCache = new Map();

// Evaluate the deployed modules against an empty browser profile for each URL.
// This keeps the static markup and asset filenames in step with the live app.
async function renderApp(dom) {
  const modules = new Map();
  async function loadModule(url) {
    if (!url.startsWith(SITE_URL)) throw new Error('Unexpected build module URL: ' + url);
    if (!sourceCache.has(url)) {
      sourceCache.set(url, await readFile(new URL(url.slice(SITE_URL.length), dist), 'utf8'));
    }
    if (!modules.has(url)) {
      modules.set(url, new SourceTextModule(sourceCache.get(url), {
        identifier: url,
        context: dom.getInternalVMContext(),
        initializeImportMeta(meta) { meta.url = url; },
      }));
    }
    return modules.get(url);
  }
  const entry = dom.window.document.querySelector('script[type="module"][src]');
  const module = await loadModule(entry.src);
  await module.link((specifier, parent) => loadModule(new URL(specifier, parent.identifier).href));
  await module.evaluate();
}

function prepareStaticContent(document, page) {
  // A deploy-time value for “today” would go stale on a static host.
  document.querySelector('.almanac')?.remove();
  if (page.kind === 'calendar') document.querySelector('.hc-calendar')?.remove();
  if (page.kind === 'tarot') document.querySelector('.tarot-filter').hidden = true;
  if (page.kind === 'daily') {
    document.querySelector('.read-result')?.remove();
    document.querySelector('input[name="day"]')?.removeAttribute('value');
  }
  if (page.kind) {
    const tools = document.getElementById('service-content');
    const note = document.createElement('noscript');
    note.textContent = 'Bật JavaScript trong trình duyệt để sử dụng công cụ tra cứu trên trang này.';
    tools.prepend(note);
    // The client remounts these controls with their handlers. Without scripts,
    // a native form must not submit personal input to the static host.
    tools.querySelectorAll('form input, form select, form button').forEach(input => {
      input.disabled = true;
    });
  }
}

for (const page of publicPages) {
  const dom = new JSDOM(template, { url: canonicalUrl(page.slug), runScripts: 'outside-only' });
  try {
    dom.window.scrollTo = () => {};
    await renderApp(dom);
    const { document } = dom.window;
    const heading = document.querySelector('main h1');
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (!heading || (page.slug && heading.textContent.trim() !== page.title) ||
        canonical?.href !== canonicalUrl(page.slug) || document.title !== page.seoTitle) {
      throw new Error('Wrong content rendered for ' + canonicalUrl(page.slug));
    }
    prepareStaticContent(document, page);
    const directory = new URL(page.slug ? page.slug + '/' : './', dist);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), dom.serialize());
  } finally {
    dom.window.close();
  }
}

const locations = publicPages.map(page => '  <url><loc>' + canonicalUrl(page.slug) + '</loc></url>');
const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...locations, '</urlset>', ''];
await writeFile(new URL('sitemap.xml', dist), sitemap.join('\n'));
console.log('Generated ' + publicPages.length + ' static pages and sitemap.xml.');
