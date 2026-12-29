import type { Faq } from './faqs';
import { updatedOn } from './pages';
import { site } from './site';

const id = (hash: string) => ({ '@id': `${site.url}/#${hash}` });

/** The @graph for every page except home: page, breadcrumbs, the thing it describes and its FAQ. */
export function pageGraph(p: { path: string; title: string; description: string; crumbs: { name: string; path: string }[]; faqs?: Faq[]; about?: object; /** For a page that lists other pages. */ list?: readonly { label: string; href: string }[] }) {
  const url = site.url + p.path;
  return [
    { '@type': 'Organization', ...id('organization'), name: site.name, url: `${site.url}/`, logo: `${site.url}/brand/logo-512.png` },
    { '@type': 'WebSite', ...id('website'), name: site.name, url: `${site.url}/`, publisher: id('organization') },
    { '@type': p.list ? 'CollectionPage' : 'WebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.description, inLanguage: 'en-IN', dateModified: updatedOn(p.path), isPartOf: id('website'), breadcrumb: { '@id': `${url}#breadcrumb` }, about: p.about ? { '@id': `${url}#about` } : id('organization'), ...(p.list && { mainEntity: { '@id': `${url}#list` } }) },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ name: 'Home', path: '/' }, ...p.crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: site.url + c.path })) },
    ...(p.about ? [{ '@id': `${url}#about`, provider: id('organization'), ...p.about }] : []),
    ...(p.list ? [{ '@type': 'ItemList', '@id': `${url}#list`, itemListElement: p.list.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.label, url: site.url + l.href })) }] : []),
    ...(p.faqs ? [{ '@type': 'FAQPage', '@id': `${url}#faqpage`, mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
  ];
}

/** A feature page describes one service of the app. */
export const service = (name: string, description: string) => ({ '@type': 'Service', name, serviceType: name, description, audience: { '@type': 'Audience', audienceType: 'Academies, tuition centers, coaching institutes and schools' } });
