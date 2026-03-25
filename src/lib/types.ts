export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  github?: string;
  demo?: string;
  category: 'AI/ML' | 'Web Development' | 'Blockchain' | 'Data Science';
  featured?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'Hackathon' | 'Competition' | 'Leadership' | 'Academic';
  icon?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Programming' | 'AI/ML' | 'Tools' | 'Frameworks' | 'Data Science' | 'Soft Skills';
  level: number; // 1-100
  color?: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  email: string;
  linkedin: string;
  cgpa: string;
  about: string;
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  type: 'Leadership' | 'Technical' | 'Academic';
}