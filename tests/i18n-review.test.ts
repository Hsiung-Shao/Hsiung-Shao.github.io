// 雙語改版審查抓到的漏洞,先重現再修
import { describe, expect, it } from 'vitest';
import { checkPosts, localizeNow } from '../scripts/lib/i18n.mjs';

const post = { slug: 'demo-post', title: '示範', excerpt: '摘要', draft: false };
const meta = { 'demo-post': { title: 'Demo', excerpt: 'Summary' } };
const english = 'This paragraph is long enough English text so that a single Chinese paragraph stays a small share of the whole body.';
const check = (body: string) => checkPosts([post], meta, { 'demo-post': body });

describe('英文內文漏翻會被擋下', () => {
  it('只漏一段含中文句讀的段落', () => {
    const errors = check([english, english, '安裝 Path of Building Community 之後，開啟 PobTools Launcher 的 Settings。', english].join('\n\n'));
    expect(errors.join('\n')).toContain('demo-post');
  });

  it('只漏一個中文小標', () => {
    expect(check([english, english, '## 安裝步驟', english].join('\n\n')).join('\n')).toContain('demo-post');
  });

  it('夾著日文歌名的中文句子照樣擋下', () => {
    expect(check([english, '新歌〈紅焔ノ誓い〉今天上架，歡迎收聽。', english].join('\n\n')).join('\n')).toContain('demo-post');
    expect(check([english, '今天上架的新歌是 紅焔ノ誓い 歡迎大家收聽', english].join('\n\n')).join('\n')).toContain('demo-post');
  });

  it('括號裡的中文按鈕名、程式碼區塊與日文歌名不算漏翻', () => {
    const body = [english, 'Press the Analyze button (分析) first and check the result.', '```\n# 這是程式碼，不翻。\n```', '- 雷雨のキス', english].join('\n\n');
    expect(check(body)).toEqual([]);
  });
});

describe('英文內文的站內連結要指向英文版', () => {
  it('寫成中文版網址會被擋下', () => {
    expect(check(`${english} See [the guide](/blog/pobtools-installation-guide).`).join('\n')).toContain('/blog/pobtools-installation-guide');
    expect(check(`${english} <a href="/downloads">downloads</a>`).join('\n')).toContain('/downloads');
  });

  it('英文版網址、圖片與外部連結可以', () => {
    const body = `${english} [guide](/en/blog/x) ![shot](/images/a.png) [repo](https://github.com/Hsiung-Shao) [top](#top)`;
    expect(check(body)).toEqual([]);
  });
});

describe('近況覆蓋檔漏英文欄位', () => {
  it('顯示中文原句而不是空白', () => {
    const now = { updated: '2026-12-04', focus: '主軸', projects: [{ name: 'A', tier: 'personal', status: '狀態' }] };
    const result = localizeNow(now, { focus: { zh: '主軸' }, projects: { A: { zh: '狀態' } } });
    expect(result.focus).toBe('主軸');
    expect(result.projects[0].status).toBe('狀態');
  });
});
