import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://www.powermytutor.com',
  output: 'static',
  // Keep the normal spaces between inline elements (Astro 7 strips them by default).
  compressHTML: true,
  build: { inlineStylesheets: 'always', format: 'file' },
  // Short paths for ads, bios and emails. These build small redirect pages that work on any host;
  // public/_redirects does the same with real 302s on Cloudflare Pages or Netlify.
  redirects: {
    '/signup': 'https://app.powermytutor.com/signup',
    '/login': 'https://app.powermytutor.com/login',
  },
  // The app's own type pairing: Sora for headings, Inter for everything else.
  fonts: [
    { provider: fontProviders.fontsource(), name: 'Sora', cssVariable: '--font-sora', weights: ['600 800'], styles: ['normal'], subsets: ['latin'] },
    { provider: fontProviders.fontsource(), name: 'Inter', cssVariable: '--font-inter', weights: ['400 700'], styles: ['normal'], subsets: ['latin'] },
  ],
  vite: { plugins: [tailwindcss()] },
});
