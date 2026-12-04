import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  checkPosts,
  checkTranslations,
  findMissing,
  findMissingList,
  localePath,
  localizeNow,
  mergeList,
  mergeOverlay,
} from '../scripts/lib/i18n.mjs';

const root = resolve(import.meta.dirname, '..');

/** 至少有一則錯誤同時提到所有指定片段 */
function expectErrorAbout(errors: string[], ...parts: string[]) {
  expect(errors).toEqual(expect.any(Array));
  expect(
    errors.some((error) => parts.every((part) => error.includes(part))),
    `找不到同時包含 ${parts.join('、')} 的錯誤:${JSON.stringify(errors)}`,
  ).toBe(true);
}

describe('T1 語系路徑互換正確', () => {
  it.each([
    ['/', '/en'],
    ['/blog', '/en/blog'],
    ['/#tools', '/en#tools'],
    ['/projects#cases', '/en/projects#cases'],
    ['/enterprise', '/en/enterprise'],
  ])('切到英文時站內路徑 %s 變成 %s', (href, expected) => {
    expect(localePath(href, 'en')).toBe(expected);
  });

  it.each(['/en', '/en/blog', '/en#tools'])('已經是英文路徑的 %s 不重複加前綴', (href) => {
    expect(localePath(href, 'en')).toBe(href);
  });

  it.each([
    ['/en', '/'],
    ['/en/blog', '/blog'],
    ['/en#tools', '/#tools'],
    ['/blog', '/blog'],
    ['/enterprise', '/enterprise'],
  ])('切到中文時路徑 %s 變成 %s', (href, expected) => {
    expect(localePath(href, 'zh')).toBe(expected);
  });

  it.each([
    'https://example.com/blog',
    '//cdn.example.com/lib',
    'mailto:someone@example.com',
    '#x',
    '/images/a.webp',
    '/favicon.svg',
  ])('非站內頁面的 %s 在兩種語系都保持不變', (href) => {
    expect(localePath(href, 'en')).toBe(href);
    expect(localePath(href, 'zh')).toBe(href);
  });
});

describe('T2 英文覆蓋只換文字', () => {
  const makeBase = () => ({
    title: '標題',
    link: 'https://example.com',
    count: 42,
    meta: { image: '/images/a.webp', caption: '說明' },
    sections: [
      { title: '第一段', image: '/images/1.webp' },
      { title: '第二段', image: '/images/2.webp' },
    ],
  });

  it('物件深層合併且陣列依索引合併,沒覆蓋的欄位保留原值', () => {
    const merged = mergeOverlay(makeBase(), {
      title: 'Title',
      meta: { caption: 'Caption' },
      sections: [null, { title: 'Second' }],
    });

    expect(merged).toEqual({
      title: 'Title',
      link: 'https://example.com',
      count: 42,
      meta: { image: '/images/a.webp', caption: 'Caption' },
      sections: [
        { title: '第一段', image: '/images/1.webp' },
        { title: 'Second', image: '/images/2.webp' },
      ],
    });
  });

  it('合併不會修改傳入的中文原資料', () => {
    const base = makeBase();
    const merged = mergeOverlay(base, { title: 'Title', sections: [{ title: 'First' }, null] });

    expect(merged?.title).toBe('Title');
    expect(base).toEqual(makeBase());
  });

  it('沒有覆蓋資料時回傳等同原值的結果', () => {
    expect(mergeOverlay(makeBase(), undefined)).toEqual(makeBase());
  });

  it('清單依指定的鍵套用覆蓋,順序與筆數不變', () => {
    const list = [
      { slug: 'a', title: '甲', url: '/a' },
      { slug: 'b', title: '乙', url: '/b' },
      { slug: 'c', title: '丙', url: '/c' },
    ];
    const snapshot = structuredClone(list);

    expect(mergeList(list, { c: { title: 'C' }, a: { title: 'A' } }, 'slug')).toEqual([
      { slug: 'a', title: 'A', url: '/a' },
      { slug: 'b', title: '乙', url: '/b' },
      { slug: 'c', title: 'C', url: '/c' },
    ]);
    expect(list).toEqual(snapshot);
  });
});

describe('T3 缺譯會被擋下', () => {
  const base = {
    title: '標題',
    url: 'https://example.com',
    version: 'v1.2.3',
    count: 3,
    active: true,
    sections: [{ title: '段落', bullets: ['一', '二'] }],
  };
  const complete = {
    title: 'Title',
    sections: [{ title: 'Section', bullets: ['One', 'Two'] }],
  };

  it('翻譯完整且不含漢字的值未覆蓋時回傳空陣列', () => {
    expect(findMissing(base, complete)).toEqual([]);
  });

  it('少了某個 key 時錯誤指出點分路徑與標籤', () => {
    const errors = findMissing(
      base,
      { title: 'Title', sections: [{ bullets: ['One', 'Two'] }] },
      { label: 'demo.en.json' },
    );

    expectErrorAbout(errors, 'sections.0.title', 'demo.en.json');
  });

  it.each([
    ['空字串', ''],
    ['殘留中文', 'Title 標題'],
  ])('英文值是%s時報錯', (_name, title) => {
    expectErrorAbout(findMissing(base, { ...complete, title }), 'title');
  });

  it('整份覆蓋檔不存在時報錯', () => {
    expectErrorAbout(findMissing(base, undefined), 'sections.0.title');
  });

  it.each([
    ['較短', ['One']],
    ['較長', ['One', 'Two', 'Three']],
  ])('含中文的陣列覆蓋長度%s時報錯', (_name, bullets) => {
    const errors = findMissing(base, { title: 'Title', sections: [{ title: 'Section', bullets }] });

    expectErrorAbout(errors, 'sections.0.bullets');
  });

  it('覆蓋檔多出原資料沒有的 key 時報錯', () => {
    expectErrorAbout(findMissing(base, { ...complete, titel: 'Typo' }), 'titel');
  });

  it('忽略清單中以星號表示索引的路徑不要求翻譯,其他路徑照查', () => {
    const data = { songs: [{ title: '歌一', note: '備註' }, { title: '歌二', note: '備註' }] };
    const options = { ignore: ['songs.*.title'] };

    expect(findMissing(data, { songs: [{ note: 'Note' }, { note: 'Note' }] }, options)).toEqual([]);
    expectErrorAbout(findMissing(data, { songs: [{ note: 'Note' }, {}] }, options), 'songs.1.note');
  });

  it('允許清單中的漢字字串出現在英文值裡不算殘留', () => {
    const data = { author: '作者是王小明' };
    const overlay = { author: 'By 王小明' };

    expectErrorAbout(findMissing(data, overlay), 'author');
    expect(findMissing(data, overlay, { allow: ['王小明'] })).toEqual([]);
  });

  const list = [
    { slug: 'alpha', title: '甲' },
    { slug: 'beta', title: '乙' },
  ];

  it('清單全部翻譯完整時回傳空陣列', () => {
    const overlay = { alpha: { title: 'A' }, beta: { title: 'B' } };

    expect(findMissingList(list, overlay, 'slug')).toEqual([]);
  });

  it('清單缺譯時錯誤能看出是哪一項', () => {
    const errors = findMissingList(list, { alpha: { title: 'A' } }, 'slug');

    expectErrorAbout(errors, 'beta', 'title');
    expect(errors.some((error) => error.includes('alpha'))).toBe(false);
  });

  it('覆蓋檔出現清單沒有的鍵時報錯', () => {
    const overlay = { alpha: { title: 'A' }, beta: { title: 'B' }, gamma: { title: 'C' } };

    expectErrorAbout(findMissingList(list, overlay, 'slug'), 'gamma');
  });
});

describe('T4 發佈文章必須有英文', () => {
  const post = {
    slug: 'demo-post',
    title: '示範文章',
    excerpt: '這是摘要',
    tags: ['教學', 'tooling'],
    draft: false,
  };
  const entry = { title: 'Demo post', excerpt: 'A short summary', tags: ['guide', 'tooling'] };
  const body =
    '## Setup\n\nOpen the application, go to the settings page and enable the sync option. ' +
    'Restart the tool afterwards so the new configuration is loaded correctly.\n';

  const check = (meta: object, bodies: Record<string, string> = { 'demo-post': body }) =>
    checkPosts([post], { 'demo-post': meta }, bodies);

  it('已發佈文章的英文欄位與內文齊全時回傳空陣列', () => {
    expect(check(entry)).toEqual([]);
  });

  it('已發佈文章完全沒有英文資料時錯誤包含 slug', () => {
    expectErrorAbout(checkPosts([post], {}, {}), 'demo-post');
  });

  it.each([
    ['缺英文標題', { ...entry, title: undefined }],
    ['英文標題殘留中文', { ...entry, title: '示範文章' }],
    ['缺英文摘要', { ...entry, excerpt: '' }],
    ['英文摘要殘留中文', { ...entry, excerpt: 'Summary 摘要' }],
    ['缺英文標籤', { ...entry, tags: undefined }],
    ['英文標籤數量不同', { ...entry, tags: ['guide'] }],
    ['英文標籤殘留中文', { ...entry, tags: ['教學', 'tooling'] }],
  ])('已發佈文章%s時報錯並指出 slug', (_name, meta) => {
    expectErrorAbout(check(meta), 'demo-post');
  });

  it.each([
    ['沒有英文內文', {}],
    ['英文內文是空白', { 'demo-post': '  \n' }],
    [
      '內文大部分仍是中文',
      { 'demo-post': '## 安裝\n\n打開應用程式,進入設定頁面並啟用同步選項,之後重新啟動工具讓新的設定生效。\n' },
    ],
  ] as [string, Record<string, string>][])('已發佈文章%s時報錯並指出 slug', (_name, bodies) => {
    expectErrorAbout(check(entry, bodies), 'demo-post');
  });

  it('英文內文夾少量中文介面字樣是允許的', () => {
    expect(check(entry, { 'demo-post': `${body}\nClick the 「設定」 button.\n` })).toEqual([]);
  });

  it('中文標籤不含漢字時不要求英文標籤', () => {
    const errors = checkPosts(
      [{ ...post, tags: ['tooling'] }],
      { 'demo-post': { title: entry.title, excerpt: entry.excerpt } },
      { 'demo-post': body },
    );

    expect(errors).toEqual([]);
  });

  it('草稿缺英文不報錯,同批已發佈的缺譯仍報錯', () => {
    const draft = { ...post, slug: 'wip-draft', draft: true };

    expect(checkPosts([draft], {}, {})).toEqual([]);

    const errors = checkPosts([draft, post], {}, {});
    expectErrorAbout(errors, 'demo-post');
    expect(errors.some((error) => error.includes('wip-draft'))).toBe(false);
  });
});

describe('T5 近況過期退回中文', () => {
  const makeNow = () => ({
    updated: '2026-01-01',
    focus: '新的主線說明',
    projects: [
      { name: '個人網站', tier: 'personal', status: '新的網站狀態' },
      { name: 'Tool', tier: 'personal', status: '工具狀態' },
      { name: 'Other', tier: 'personal', status: '其他狀態' },
    ],
  });
  const overlay = {
    focus: { zh: '舊的主線說明', en: 'Old focus' },
    projects: {
      個人網站: { name: 'Personal site', zh: '舊的網站狀態', en: 'Old site status' },
      Tool: { zh: '工具狀態', en: 'Tool status' },
    },
  };

  it('中文原句改過而覆蓋檔沒跟上時顯示新的中文原句', () => {
    const result = localizeNow(makeNow(), overlay);

    expect(result?.focus).toBe('新的主線說明');
    expect(result?.projects[0].status).toBe('新的網站狀態');
  });

  it('中文原句相符時使用英文,沒覆蓋的專案維持原樣', () => {
    const result = localizeNow(makeNow(), {
      ...overlay,
      focus: { zh: '新的主線說明', en: 'New focus' },
    });

    expect(result?.focus).toBe('New focus');
    expect(result?.updated).toBe('2026-01-01');
    expect(result?.projects).toHaveLength(3);
    expect(result?.projects[1]).toEqual({ name: 'Tool', tier: 'personal', status: 'Tool status' });
    expect(result?.projects[2]).toEqual(makeNow().projects[2]);
  });

  it('狀態過期的專案仍套用英文名稱', () => {
    const result = localizeNow(makeNow(), overlay);

    expect(result?.projects[0]).toEqual({
      name: 'Personal site',
      tier: 'personal',
      status: '新的網站狀態',
    });
  });

  it('覆蓋檔是空的時整份保留中文', () => {
    expect(localizeNow(makeNow(), {})).toEqual(makeNow());
  });

  it('合併近況不會修改傳入的物件', () => {
    const now = makeNow();
    const result = localizeNow(now, overlay);

    expect(result?.projects[1].status).toBe('Tool status');
    expect(now).toEqual(makeNow());
  });
});

describe('T6 實際資料通過檢查', () => {
  it('repo 現有的資料與英文覆蓋檔沒有任何缺譯', () => {
    expect(checkTranslations(root)).toEqual([]);
  });
});
