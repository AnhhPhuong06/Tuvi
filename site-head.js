import { SITE_URL, canonicalUrl } from './site-pages.js';

export function setPageHead(doc, page, heroImage) {
  const url = canonicalUrl(page.slug);
  doc.title = page.seoTitle;

  function setMeta(attribute, key, content) {
    let element = doc.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!element) {
      element = doc.createElement('meta');
      element.setAttribute(attribute, key);
      doc.head.append(element);
    }
    element.content = content;
  }
  setMeta('name', 'description', page.description);
  setMeta('name', 'twitter:card', 'summary_large_image');
  const properties = {
    'og:type': 'website',
    'og:locale': 'vi_VN',
    'og:site_name': 'Huyền Các',
    'og:title': page.seoTitle,
    'og:description': page.description,
    'og:url': url,
    'og:image': new URL(heroImage, SITE_URL).href,
    'og:image:alt': 'Tranh khắc hạc bay trước mặt trống đồng, phía dưới là núi và mây.',
  };
  for (const [key, content] of Object.entries(properties)) setMeta('property', key, content);

  let canonical = doc.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = doc.createElement('link');
    canonical.rel = 'canonical';
    doc.head.append(canonical);
  }
  canonical.href = url;

  const data = page.slug ? {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: page.title, item: url },
    ],
  } : {
    '@type': 'WebSite', name: 'Huyền Các', url, inLanguage: 'vi',
  };
  let json = doc.getElementById('page-structured-data');
  if (!json) {
    json = doc.createElement('script');
    json.id = 'page-structured-data';
    json.type = 'application/ld+json';
    doc.head.append(json);
  }
  json.textContent = JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c');
}
