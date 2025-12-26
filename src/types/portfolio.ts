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

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  social: SocialLinks;
  template: string;
  published: boolean;
  subdomain: string;
}
