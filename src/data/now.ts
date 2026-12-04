import raw from './now.json';
import english from './en/now.json';
import { localizeNow } from '../../scripts/lib/i18n.mjs';
import type { Lang } from '../i18n';

export interface NowState {
  updated: string;
  focus: string;
  projects: { name: string; tier: 'personal' | 'protected'; status: string }[];
}

/** 中文原資料;頁面一律用 nowFor(lang) */
export const now = raw as NowState;
const localized: Record<Lang, NowState> = { zh: now, en: localizeNow(now, english) };

export const nowFor = (lang: Lang) => localized[lang];
/** 中文原名,給需要依專案比對的地方用(順序與 nowFor 相同) */
export const nowNames = now.projects.map(project => project.name);
