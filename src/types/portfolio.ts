export interface HeroData {
  name: string;
  title: string;
  subtitle: string;
  avatarInitials: string;
}

export interface AboutData {
  description: string;
  location: string;
  email: string;
  whatsapp: string;
  available: boolean;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  image?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
}

export type ProfessionType = 
  | "developer" 
  | "designer" 
  | "photographer" 
  | "writer" 
  | "marketer" 
  | "artist" 
  | "freelancer" 
  | "student";

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  social: SocialLinks;
  template: string;
  profession: ProfessionType;
  published: boolean;
  subdomain: string;
}

export interface ProfessionTemplate {
  id: ProfessionType;
  name: string;
  icon: string;
  description: string;
  gradient: string;
  accentColor: string;
  sections: string[];
  sampleTitle: string;
  sampleSubtitle: string;
}
