import rawProjects from './projects.json';
import englishProjects from './en/projects.json';
import { mergeList } from '../../scripts/lib/i18n.mjs';
import type { Lang } from '../i18n';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: 'backend' | 'fullstack' | 'frontend' | 'tool';
  status: 'active' | 'maintained' | 'paused' | 'archived' | 'client';
  visibility: 'public' | 'protected';
  featured: boolean;
  highlights: string[];
  articles: string[];
  link?: string;
  repo?: string;
}

/** 中文原資料;頁面一律用 projectsFor(lang) */
export const projects = rawProjects as Project[];
export const featuredProjects = projects.filter(project => project.featured);
const localized: Record<Lang, Project[]> = { zh: projects, en: mergeList(projects, englishProjects, 'id') };

export const projectsFor = (lang: Lang) => localized[lang];
