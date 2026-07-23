export interface ExperienceProgression {
  role: string;
  period: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  assignment?: string;
  progression?: ExperienceProgression[];
  period: string;
  location: string;
  isRemote?: boolean;
  summary: string;
  highlights: string[];
  techStack: string[];
  relatedProjects?: string[];
  relatedSystems?: string[];
  details?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  categoryLabel: string;
  description: string;
  projectContext?: string;
  problemStatement?: string;
  role?: string;
  dates?: string;
  status?: string;
  contributions?: string[];
  technicalFlow?: string;
  longDescription?: string;
  isFeatured?: boolean;
  isCompact?: boolean;
  visualType?: "dashboard" | "extension" | "ecommerce" | "university" | "compact";
  techStack: string[];
  features?: string[];
  metrics?: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  actionText?: string;
  actionUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
  iconName: string;
  usedIn?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  badge: string;
  description: string;
  focusLabel: string;
  focusTags: string[];
  actionLabel: string;
  actionUrl: string;
}

export interface RecognitionItem {
  id: string;
  evidenceType: "Team Recognition" | "Employer-issued Evidence" | "Course Achievement";
  title: string;
  issuer: string;
  date: string;
  context?: string;
  summary: string;
  badge?: string;
  statusLabel: "Redacted for Privacy" | "Credential Available";
  thumbnailUrl: string;
  records?: {
    company: string;
    role: string;
    period: string;
    detail: string;
  }[];
  actionLabel: string;
  documents: {
    label: string;
    url: string;
  }[];
  verificationUrl?: string;
}

export interface ProfileInfo {
  name: string;
  title: string;
  subTitle: string;
  location: string;
  relocation: string;
  email: string;
  statusBadge: string;
  languages: { language: string; level: string }[];
  education: { degree: string; status: string }[];
  socialLinks: { name: string; url: string; icon: string }[];
  metrics: { label: string; value: string }[];
}
