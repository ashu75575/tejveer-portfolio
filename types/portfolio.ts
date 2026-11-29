export type ProjectBullet = {
  label: string;
  detail: string;
};

export type Project = {
  name: string;
  tagline: string;
  status?: string;
  highlights: ProjectBullet[];
  technologies: string[];
  github?: string;
  live?: string;
  image?: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  type?: string;
  location?: string;
  highlights: string[];
  href?: string;
};

export type Leadership = {
  position: string;
  organization: string;
  website?: string;
  duration: string;
  highlights: string[];
};

export type Education = {
  qualification: string;
  institution?: string;
  board?: string;
  duration?: string;
  year?: string;
  score: string;
  scoreLabel?: string;
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export type DockIcon = "home" | "github" | "linkedin" | "mail" | "sun";

export type DockLink = {
  label: string;
  href: string;
  icon: DockIcon;
  external?: boolean;
};

export type PortfolioProps = {
  name?: string;
  title?: string;
  location?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  avatarSrc?: string;
  experiences?: Experience[];
  projects?: Project[];
  skills?: string[] | SkillCategory[];
  leadership?: Leadership[];
  education?: Education[];
  dock?: DockLink[];
  onToggleTheme?: () => void;
};
