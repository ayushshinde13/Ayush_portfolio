export type SkillCategory =
  | 'Backend & Databases'
  | 'AI & Voice'
  | 'Real-Time & Media'
  | 'Frontend & Mobile'
  | 'Languages'
  | 'Tools & CS Core';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  proficiency: number; // 0 - 100
  experienceYears: string;
  iconName?: string;
  featured?: boolean;
  description?: string;
}

export interface SkillGroup {
  category: SkillCategory;
  description: string;
  skills: SkillItem[];
}
