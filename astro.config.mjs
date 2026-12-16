import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hsiungshao.com',
  // sitemap-index.xml 給 GSC;中文在原網址、英文在 /en/,彼此標成同一頁的兩種語言
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'zh', locales: { zh: 'zh-TW', en: 'en' } },
    }),
  ],
  // 2026-11 改版:產品頁統一放 /projects/<slug>,下載數頁改名 /downloads,概念頁刪除。舊網址導到新頁
  redirects: {
    '/poe': '/downloads',
    '/poe/about': '/downloads',
    '/poe/pobtools': '/projects/pobtools',
    '/poe/market-zh': '/projects/poe-market-zh',
    '/poe/exile-appraiser': '/projects/exile-appraiser',
    '/concepts/bento': '/',
    '/concepts/cinematic': '/',
    '/concepts/editorial': '/',
  },
});
