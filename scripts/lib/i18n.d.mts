export type Lang = 'zh' | 'en';

export interface MissingOptions {
  /** 錯誤訊息開頭,例如檔名 */
  label?: string;
  /** 不需要翻譯的路徑,陣列索引寫成 *,例如 'songs.*.title' */
  ignore?: string[];
  /** 英文值裡允許保留的中日文字串(人名、遊戲內介面字樣) */
  allow?: string[];
}

export interface PostLike {
  slug: string;
  title: string;
  excerpt: string;
  tags?: string[];
  project?: string;
  draft: boolean;
}

export type PostMeta = Record<string, { title?: string; excerpt?: string; tags?: string[]; project?: string }>;

export interface NowLike {
  updated?: string;
  focus: string;
  projects: { name: string; tier?: string; status: string }[];
}

export interface NowOverlay {
  focus?: { zh: string; en?: string };
  projects?: Record<string, { name?: string; zh: string; en?: string }>;
}

export function localePath(href: string, lang: Lang): string;
export function mergeOverlay<T>(base: T, overlay: unknown): T;
export function mergeList<T>(list: T[], overlay: Record<string, unknown>, key: keyof T & string): T[];
export function findMissing(base: unknown, overlay: unknown, options?: MissingOptions): string[];
export function findMissingList<T>(list: T[], overlay: Record<string, unknown>, key: keyof T & string, options?: MissingOptions): string[];
export function checkPosts(posts: PostLike[], meta: PostMeta, bodies: Record<string, string>, options?: { allow?: string[] }): string[];
export function localizeNow<T extends NowLike>(now: T, overlay: NowOverlay): T;
export function checkTranslations(root: string): string[];
