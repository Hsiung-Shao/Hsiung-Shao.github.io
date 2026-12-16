// 雙語路由與兩個以上頁面共用的字串。只在單一頁面用的文案寫在那一頁的 { zh, en } 裡。
import { localePath, type Lang } from '../../scripts/lib/i18n.mjs';

export { localePath, type Lang };

export const LANGS: Lang[] = ['zh', 'en'];

/** `[...lang]` 的參數值:中文在根目錄,英文在 /en */
export const langParam = (lang: Lang) => (lang === 'zh' ? undefined : lang);
export const langPaths = () => LANGS.map(lang => ({ params: { lang: langParam(lang) }, props: { lang } }));

export const htmlLang: Record<Lang, string> = { zh: 'zh-Hant', en: 'en' };
export const siteName: Record<Lang, string> = { zh: '熊少愆', en: 'Hsiung Shao' };

const zh = {
  pending: '待更新',
  draft: '草稿',
  github: 'GitHub',
  seeProduct: '看介紹',
  types: { guide: '教學', engineering: '開發筆記', retrospective: '回顧', 'case-study': '技術案例' } as Record<string, string>,
  status: { active: '進行中', maintained: '維護中', paused: '暫停', archived: '已封存' } as Record<string, string>,
  productNotes: {
    pobtools: 'POB 繁中化啟動器',
    'poe-market-zh': '交易站中文化擴充',
    'exile-appraiser': '遊戲內查價',
    'multistream-hub': '多直播同時觀看',
    'kumori-music': 'AI 原創動畫風歌曲',
    'poe-loot-filter': '掉落過濾器網頁編輯器',
  } as Record<string, string>,
  /** GitHub release 版本說明本身是中文,中文版不用另外註明 */
  releaseNotesNote: '',
};

const en: typeof zh = {
  pending: 'Pending',
  draft: 'Draft',
  github: 'GitHub',
  seeProduct: 'Details',
  types: { guide: 'Guide', engineering: 'Dev note', retrospective: 'Retrospective', 'case-study': 'Case study' },
  status: { active: 'Active', maintained: 'Maintained', paused: 'Paused', archived: 'Archived' },
  productNotes: {
    pobtools: 'Traditional Chinese launcher for POB',
    'poe-market-zh': 'Trade site translation extension',
    'exile-appraiser': 'In-game price check',
    'multistream-hub': 'Watch several streams at once',
    'kumori-music': 'AI-assisted original anime-style songs',
    'poe-loot-filter': 'Loot filter editor in the browser',
  },
  releaseNotesNote: 'Release notes are written in Traditional Chinese.',
};

export const ui: Record<Lang, typeof zh> = { zh, en };

/** 不在本站的獨立網站,頁首、頁尾與首頁共用。過濾器編輯器是本網域的子網域 */
export const FILTER_URL = 'https://filter.hsiungshao.com/';
export const externalSites: Record<Lang, { name: string; host: string; href: string; note: string }[]> = {
  zh: [
    { name: 'PoE 掉落過濾器編輯器', host: 'filter.hsiungshao.com', href: FILTER_URL, note: '在瀏覽器裡編輯 PoE 的物品過濾器' },
    { name: 'MultiStream Hub', host: 'multistreaming.org', href: 'https://multistreaming.org/', note: 'Twitch 和 YouTube 直播排在同一頁看' },
    { name: 'Kumori Music', host: 'YouTube @KumoriMusic08', href: 'https://www.youtube.com/@KumoriMusic08', note: '動畫風的原創歌，日文歌詞' },
  ],
  en: [
    { name: 'PoE loot filter editor', host: 'filter.hsiungshao.com', href: FILTER_URL, note: 'Edit Path of Exile item filters in the browser' },
    { name: 'MultiStream Hub', host: 'multistreaming.org', href: 'https://multistreaming.org/', note: 'Watch Twitch and YouTube streams on one page' },
    { name: 'Kumori Music', host: 'YouTube @KumoriMusic08', href: 'https://www.youtube.com/@KumoriMusic08', note: 'Original anime-style songs with Japanese lyrics' },
  ],
};

const releaseHeadings: Record<string, string> = { 修正: 'Fixed', 新增: 'Added', 調整: 'Changed' };
/** 版本說明內文維持原文,只翻固定的段落標題 */
export const releaseHeading = (title: string, lang: Lang) => (lang === 'en' ? releaseHeadings[title] ?? title : title);
export const releaseHtml = (html: string, lang: Lang) =>
  html.replace(/<h(\d)>(修正|新增|調整)<\/h\1>/g, (_match, level, title) => `<h${level}>${releaseHeading(title, lang)}</h${level}>`);
