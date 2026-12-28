import type { Faq } from './faqs';
import { site } from './site';

const id = (hash: string) => ({ '@id': `${site.url}/#${hash}` });

/** The @graph for every page except home: page, breadcrumbs, the thing it describes and its FAQ. */
export function pageGraph(p: { path: string; title: string; description: string; crumbs: { name: string; path: string }[]; faqs?: Faq[]; about?: object }) {
  const url = site.url + p.path;
  return [
    { '@type': 'Organization', ...id('organization'), name: site.name, url: `${site.url}/`, logo: `${site.url}/brand/logo-512.png` },
    { '@type': 'WebSite', ...id('website'), name: site.name, url: `${site.url}/`, publisher: id('organization') },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.description, inLanguage: 'en-IN', isPartOf: id('website'), breadcrumb: { '@id': `${url}#breadcrumb` }, about: p.about ? { '@id': `${url}#about` } : id('app') },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ name: 'Home', path: '/' }, ...p.crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: site.url + c.path })) },
    ...(p.about ? [{ '@id': `${url}#about`, provider: id('organization'), ...p.about }] : []),
    ...(p.faqs ? [{ '@type': 'FAQPage', '@id': `${url}#faqpage`, mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
  ];
}

/** A feature page describes one service of the app. */
export const service = (name: string, description: string) => ({ '@type': 'Service', name, serviceType: name, description, audience: { '@type': 'Audience', audienceType: 'Tuition centers, coaching institutes and schools' } });
