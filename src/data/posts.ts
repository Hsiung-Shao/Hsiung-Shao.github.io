import raw from './posts.json';
import englishMeta from './en/posts.json';
import { mergeList } from '../../scripts/lib/i18n.mjs';
import type { Lang } from '../i18n';
import multistreamGuide from './guides/multistream-hub-guide.md?raw';
import pobToolsGuide from './guides/pobtools-installation-guide.md?raw';
import poeMarketGuide from './guides/poe-market-zh-guide.md?raw';
import awakenedGuide from './guides/awakened-poe-trade-zh-tw-guide.md?raw';
import minecraftGuide from './guides/minecraft-mod-translation-guide.md?raw';
import exileAppraiserGuide from './guides/exile-appraiser-guide.md?raw';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  draft: boolean;
  excerpt: string;
  body: string;
  type?: 'engineering' | 'case-study' | 'retrospective' | 'guide';
  visibility?: 'public' | 'protected';
  project?: string;
}

const guideBodies: Record<string, string> = {
  'multistream-hub-guide': multistreamGuide,
  'pobtools-installation-guide': pobToolsGuide,
  'poe-market-zh-guide': poeMarketGuide,
  'awakened-poe-trade-zh-tw-guide': awakenedGuide,
  'minecraft-mod-translation-guide': minecraftGuide,
  'exile-appraiser-guide': exileAppraiserGuide,
};

// 一般文章的內文放在 articles/<slug>.md,檔名就是 slug;寫 markdown 不用處理 JSON 字串跳脫。
// 英文內文放在 guides/en/ 與 articles/en/,檔名同樣是 slug。
const bySlug = (modules: Record<string, string>) => Object.fromEntries(
  Object.entries(modules).map(([path, body]) => [path.slice(path.lastIndexOf('/') + 1, -3), body]),
);
const articleBodies = bySlug(import.meta.glob<string>('./articles/*.md', { query: '?raw', import: 'default', eager: true }));
const englishBodies = bySlug(import.meta.glob<string>(['./articles/en/*.md', './guides/en/*.md'], { query: '?raw', import: 'default', eager: true }));

/** 中文原資料(含草稿);頁面一律用 postsFor(lang) */
export const posts = (raw as BlogPost[]).map(post => ({
  ...post,
  body: guideBodies[post.slug] ?? articleBodies[post.slug] ?? post.body,
}));
// 英文版只有翻好內文的文章;缺英文的已發佈文章會被 validate-content 擋下,草稿可以不翻
const localized: Record<Lang, BlogPost[]> = {
  zh: posts,
  en: mergeList(posts.filter(post => englishBodies[post.slug]), englishMeta, 'slug')
    .map(post => ({ ...post, body: englishBodies[post.slug] })),
};

// 開發伺服器上連草稿一起顯示,方便發佈前預覽;正式建置只輸出已發佈的文章。
export const postsFor = (lang: Lang) => localized[lang].filter(post => import.meta.env.DEV || !post.draft);
