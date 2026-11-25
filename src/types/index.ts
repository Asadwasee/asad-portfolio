export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  resumePath: string;
  heroIntro: string;
  aboutSummary: string[];
  socials: {
    github: SocialLink;
    linkedin: SocialLink;
  };
}

export interface SkillItem {
  name: string;
  level?: "Strong" | "Working Knowledge";
}

export interface SkillCategory {
  title: string;
  accent: "primary" | "secondary";
  skills: SkillItem[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  githubUrl: string;
  shortDescription: string;
  architectureNote?: string;
  highlights: string[];
  technologies: string[];
  internshipProject?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}