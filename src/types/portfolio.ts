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

export interface CustomizeData {
  accentColor: string;
  fontStyle: string;
  profileImage: string;
}

export type TemplateType = 
  | "developer" 
  | "designer" 
  | "photographer" 
  | "writer" 
  | "marketer" 
  | "artist" 
  | "freelancer" 
  | "student"
  | "uiuxdesigner";

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  social: SocialLinks;
  customize: CustomizeData;
  template: TemplateType;
  published: boolean;
  subdomain: string;
}
