import type { Theme } from './theme';

export interface BlogComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export type DateFilter = 'all' | 'today' | 'week' | 'month' | 'year';

export type BlogTag =
  | 'React'
  | 'Spring Boot'
  | 'Agentic AI'
  | 'Snowflake'
  | 'Cloud & DevOps'
  | 'TypeScript'
  | 'Architecture';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  tag: BlogTag;
  readTime: string;
  date: string;
}

export interface ProfileStat {
  value: string;
  label: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  promotionNote?: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  summary: string;
  certification: string;
  stats: ProfileStat[];
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  education: EducationItem;
}

export type ProjectScope = 'personal' | 'work';

export interface ProjectItem {
  id: string;
  name: string;
  scope: ProjectScope;
  category: string;
  tagline: string;
  impact: string;
  repoUrl?: string;
  updatedAt?: string;
  stack: string[];
  highlights: string[];
  blogs: BlogPost[];
}
