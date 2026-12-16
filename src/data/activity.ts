import raw from './activity.json';

export interface ActivityEntry {
  date: string;
  project: string;
  tier: 'personal' | 'protected';
  summary: string;
  tags?: string[];
  commits?: string[];
  link?: string;
}

export const activity = raw as ActivityEntry[];

export interface WeeklyCounts {
  year: number;
  /** 第 i 格是 1/1 起第 i 個 7 天的則數,只算到最新一則所在的週 */
  weeks: number[];
  total: number;
  peak: { start: string; end: string; count: number } | null;
}

/** 首頁與活動紀錄的熱度圖:以最新一則的年份為準,從 1/1 每 7 天一格 */
export function weeklyCounts(entries: ActivityEntry[]): WeeklyCounts {
  const latest = entries.reduce((max, entry) => (entry.date > max ? entry.date : max), '');
  const year = Number(latest.slice(0, 4)) || new Date().getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const weekOf = (date: string) => Math.floor((Date.parse(`${date}T00:00:00Z`) - start) / 86_400_000 / 7);
  const weeks = Array.from({ length: latest ? weekOf(latest) + 1 : 0 }, () => 0);
  for (const entry of entries) {
    if (entry.date.startsWith(`${year}-`)) weeks[weekOf(entry.date)] += 1;
  }
  const total = weeks.reduce((sum, count) => sum + count, 0);
  const top = weeks.indexOf(Math.max(0, ...weeks));
  const day = (offset: number) => new Date(start + offset * 86_400_000).toISOString().slice(0, 10);
  const peak = total > 0 ? { start: day(top * 7), end: day(top * 7 + 6), count: weeks[top] } : null;
  return { year, weeks, total, peak };
}
