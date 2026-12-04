// 中英雙語的純函式:網址互換、英文覆蓋檔合併、缺譯檢查。
// 頁面(src/i18n/、src/data/*.ts)與 validate-content.mjs 共用,避免兩邊規則不一致。
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const HAN = /\p{Script=Han}/u;
const HAN_ALL = /\p{Script=Han}/gu;
// 含假名的連續日文片段(多半是歌名)。shortcut: 中文緊貼著沒加引號、整句又沒有中文句讀時會漏掉,要更準得靠斷詞
const JAPANESE = /[\p{Script=Han}ー]*[\p{Script=Hiragana}\p{Script=Katakana}][\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]*/gu;
// 英文內容裡本來就該保留原文的名字
const KEEP = ['熊少愆', '声が灯した炎'];

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const strip = (text, allow) => allow.reduce((rest, word) => rest.split(word).join(''), text);

export function localePath(href, lang) {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [, path, suffix] = /^([^?#]*)(.*)$/s.exec(href);
  if (/\.[a-z0-9]+$/i.test(path)) return href;
  const bare = path.replace(/^\/en(?=\/|$)/, '').replace(/^\/?$/, '/');
  if (lang !== 'en') return bare + suffix;
  return (bare === '/' ? '/en' : `/en${bare}`) + suffix;
}

export function mergeOverlay(base, overlay) {
  if (overlay === undefined || overlay === null) return base;
  if (Array.isArray(base)) {
    return Array.isArray(overlay) ? base.map((item, index) => mergeOverlay(item, overlay[index])) : base;
  }
  if (!isObject(base)) return overlay;
  if (!isObject(overlay)) return base;
  const merged = { ...base };
  for (const [key, value] of Object.entries(overlay)) merged[key] = mergeOverlay(base[key], value);
  return merged;
}

export function mergeList(list, overlay, key) {
  return list.map(item => mergeOverlay(item, overlay[item[key]]));
}

export function findMissing(base, overlay, { label = '', ignore = [], allow = [] } = {}) {
  const errors = [];
  const patterns = ignore.map(pattern => pattern.split('.'));
  const ignored = path => patterns.some(parts =>
    parts.length === path.length && parts.every((part, index) => part === '*' || part === path[index]));
  const report = (path, message) => errors.push(`${label ? `${label}: ` : ''}${path.join('.') || '(根)'} ${message}`);
  const needsText = (value, path) => {
    if (ignored(path)) return false;
    if (typeof value === 'string') return HAN.test(value);
    if (value === null || typeof value !== 'object') return false;
    return Object.entries(value).some(([key, child]) => needsText(child, [...path, key]));
  };

  const walk = (source, english, path) => {
    if (ignored(path)) return;
    if (Array.isArray(source)) {
      if (english !== undefined && english !== null) {
        if (!Array.isArray(english)) return report(path, '的英文必須是陣列');
        if (english.length !== source.length) return report(path, `的英文陣列長度 ${english.length} 和中文 ${source.length} 不同`);
      }
      source.forEach((item, index) => walk(item, english?.[index], [...path, String(index)]));
    } else if (isObject(source)) {
      if (english !== undefined && english !== null) {
        if (!isObject(english)) return report(path, '的英文必須是物件');
        for (const key of Object.keys(english)) {
          if (!(key in source)) report([...path, key], '在中文資料裡不存在');
        }
      }
      for (const [key, child] of Object.entries(source)) walk(child, english?.[key], [...path, key]);
    } else if (needsText(source, path) && (typeof english !== 'string' || !english.trim())) {
      report(path, '缺少英文');
    } else if (typeof english === 'string' && HAN.test(strip(english, allow))) {
      report(path, '的英文還有中文');
    }
  };

  walk(base, overlay, []);
  return errors;
}

export function findMissingList(list, overlay, key, { label = '', ...options } = {}) {
  const names = new Set(list.map(item => String(item[key])));
  const errors = list.flatMap(item =>
    findMissing(item, overlay[item[key]], { ...options, label: `${label} ${item[key]}`.trim() }));
  for (const name of Object.keys(overlay)) {
    if (!names.has(name)) errors.push(`${label ? `${label}: ` : ''}${name} 在中文資料裡不存在`);
  }
  return errors;
}

// 內文逐行看,漏翻一段也要擋;程式碼區塊不翻
function proseLines(body) {
  let fenced = false;
  return body.split(/\r?\n/).map((text, index) => {
    const fence = text.trimStart().startsWith('```');
    if (fence) fenced = !fenced;
    return { text: fence || fenced ? '' : text, number: index + 1 };
  });
}

function isUntranslated(line, allow) {
  // 連結網址與 HTML 屬性裡的英文字母不算內文,免得一行全中文但連結長的句子過關
  const text = strip(line, allow).replace(/\]\([^)]*\)/g, ']').replace(/<[^>]*>/g, '').replace(JAPANESE, '');
  if (/[。，；]/.test(text)) return true; // 英文稿引用中文介面字樣不會帶中文句讀
  const han = text.match(HAN_ALL)?.length ?? 0;
  const latin = text.match(/[a-z]/gi)?.length ?? 0;
  return han > (han + latin) * 0.2;
}

function checkBody(body, allow, label) {
  const errors = [];
  const lines = proseLines(body);
  const left = lines.filter(line => isUntranslated(line.text, allow));
  if (left.length) errors.push(`${label}: 英文內文還有中文沒翻(第 ${left.map(line => line.number).join('、')} 行)`);
  for (const line of lines) {
    for (const [, target] of line.text.matchAll(/(?:\]\(|href=")(\/[^)"\s]*)/g)) {
      if (!/^\/en(?=[/?#]|$)/.test(target) && localePath(target, 'en') !== target) {
        errors.push(`${label}: 英文內文第 ${line.number} 行的站內連結要指向英文版(/en…): ${target}`);
      }
    }
  }
  return errors;
}

export function checkPosts(posts, meta, bodies, { allow = [] } = {}) {
  const errors = [];
  for (const post of posts) {
    if (post.draft) continue;
    const { title, excerpt, tags, project } = post;
    const base = { title, excerpt, ...(tags && { tags }), ...(project && { project }) };
    errors.push(...findMissing(base, meta[post.slug], { label: `posts(${post.slug})`, allow }));
    const body = bodies[post.slug];
    if (!body?.trim()) errors.push(`posts(${post.slug}): 缺少英文內文`);
    else errors.push(...checkBody(body, allow, `posts(${post.slug})`));
  }
  return errors;
}

// now.json 由每日排程改寫,英文跟不上時退回中文原句,不擋部署
export function localizeNow(now, overlay) {
  return {
    ...now,
    focus: (overlay.focus?.zh === now.focus && overlay.focus.en) || now.focus,
    projects: now.projects.map(project => {
      const english = overlay.projects?.[project.name];
      if (!english) return project;
      return {
        ...project,
        name: english.name ?? project.name,
        status: (english.zh === project.status && english.en) || project.status,
      };
    }),
  };
}

export function checkTranslations(root) {
  const data = path => resolve(root, 'src/data', path);
  const readJson = path => (existsSync(data(path)) ? JSON.parse(readFileSync(data(path), 'utf8')) : {});
  const readBodies = dir => (existsSync(data(dir))
    ? readdirSync(data(dir)).filter(file => file.endsWith('.md'))
      .map(file => [file.slice(0, -3), readFileSync(data(`${dir}/${file}`), 'utf8')])
    : []);

  const posts = readJson('posts.json');
  const postMeta = readJson('en/posts.json');
  const slugs = new Set(posts.map(post => post.slug));
  const bodies = Object.fromEntries([...readBodies('guides/en'), ...readBodies('articles/en')]);

  return [
    ...findMissingList(readJson('products.json'), readJson('en/products.json'), 'slug',
      { label: 'en/products.json', ignore: ['songs.*.title'], allow: KEEP }),
    ...findMissingList(readJson('projects.json'), readJson('en/projects.json'), 'id',
      { label: 'en/projects.json', allow: KEEP }),
    ...findMissingList(readJson('poe-tools.json').tools, readJson('en/poe-tools.json'), 'projectId',
      { label: 'en/poe-tools.json', allow: KEEP }),
    ...findMissing(readJson('resume.json'), readJson('en/resume.json'), { label: 'en/resume.json', allow: KEEP }),
    ...checkPosts(posts, postMeta, bodies, { allow: KEEP }),
    ...[...Object.keys(postMeta), ...Object.keys(bodies)]
      .filter(slug => !slugs.has(slug))
      .map(slug => `英文文章 ${slug} 在 posts.json 裡不存在`),
  ];
}
