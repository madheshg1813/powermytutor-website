/** What every page needs besides its words: the day its text last changed, and the picture shown when its link is shared. */
import updated from './updated.json';
import { feature, features, type FeatureId } from './features';

/** The address of a page as visitors see it: no .html, no slash at the end. */
export const pathOf = (url: URL) => url.pathname.replace(/\.html$/, '').replace(/\/(index)?$/, '') || '/';

/** The date in updated.json. `npm run dates` moves it when the text of a page has changed. */
export const updatedOn = (path: string): string | undefined => (updated as Record<string, { date: string }>)[path]?.date;

const borrowed: Record<string, FeatureId> = {
  '/pricing': 'fees', '/templates': 'marks', '/guides': 'teachers',
  '/guides/collect-tuition-fees': 'fees', '/guides/start-a-tuition-center': 'teachers', '/guides/parent-communication': 'parents',
  '/sports-and-arts-academies': 'levels', '/coaching-institutes': 'marks', '/schools': 'reports', '/home-tutors': 'attendance',
};

/** Share pictures are 1200 x 630, made by film/share.mjs. */
export function shareImage(path: string) {
  const id = features.find((f) => f.href === path)?.id ?? borrowed[path];
  return id ? { src: `/share/${id}.jpg`, alt: feature(id).picture } : { src: '/og.jpg', alt: 'A teacher in a dark uniform with six karate students in coloured belts' };
}
