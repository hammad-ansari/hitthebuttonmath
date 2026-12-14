import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
const tables = Object.fromEntries([2,3,4,5,6,7,8,9,10,11,12].map((n) => [`/times-tables/${n}-times-table/`, `/times-tables/#${n}-times-table`]));
const LASTMOD = new Date('2026-11-06T12:00:00.000Z');
export default defineConfig({
  site: 'https://hitthebuttonmath.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (p) => !p.includes('404'),
    serialize(item) {
      const dec15 = new Date('2026-12-15T12:00:00.000Z');
      const dated = {
        '/': dec15,
        '/division-facts/': dec15,
        '/square-numbers/': dec15,
        '/multiplication-tables-check/': dec15,
        '/multiplication-square/': dec15,
        '/times-tables-speed-test/': dec15,
        '/blog/times-tables-tips/': dec15,
        '/blog/year-4-multiplication-check-practice/': dec15,
        '/teachers/': dec15,
        '/terms/': dec15,
      };
      item.lastmod = dated[new URL(item.url).pathname] || LASTMOD;
      return item;
    },
  })],
  build: { inlineStylesheets: 'always' },
  redirects: {
    ...tables,
    '/division/': '/division-facts/',
    '/squares/': '/square-numbers/',
    '/halves/': '/doubles/#halves',
    '/how-to-play/': '/#how-to-play',
    '/blog/number-bonds-explained/': '/number-bonds/',
    '/football/': '/sports/',
    '/basketball/': '/sports/',
    '/times-tables-grid/': '/multiplication-square/',
    '/multiplication-grid/': '/multiplication-square/',
  },
});
