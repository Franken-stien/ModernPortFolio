export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
}

export type SkillCategory = 'frontend' | 'testing' | 'devops' | 'architecture';

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: 'full-time' | 'contract';
  projects: Project[];
  color: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  techStack: string[];
  achievements: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  category: 'enterprise' | 'personal';
  color: string;
  period?: string;
}

export interface Achievement {
  value: string;
  label: string;
  suffix?: string;
  icon: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  relation: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  location: string;
  phone: string;
}
