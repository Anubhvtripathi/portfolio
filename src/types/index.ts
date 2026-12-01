export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  category: 'ai' | 'datascience' | 'analytics' | 'systems';
  description: string;
  fullDescription: string;
  problemSolved: string;
  engineeringApproach: string;
  learnings: string;
  techStack: string[];
  keyFeatures: string[];
  architectureSteps: string[];
  githubUrl?: string;
  liveUrl?: string;
  repoStatus: 'public' | 'private';
  metrics: ProjectMetric[];
  previewType: 'jsongenie' | 'traffic' | 'disasterscope' | 'jarvis';
}

export interface SkillItem {
  name: string;
  context: string;
  appliedIn: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  skills: SkillItem[];
}

export interface EducationItem {
  period: string;
  title: string;
  specialization?: string;
  institution: string;
  score: string;
  details: string;
  highlights?: string[];
  isCurrent?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  type: 'training' | 'certification';
  skills: string[];
  credentialUrl?: string;
}

export interface CodingProfile {
  platform: 'LeetCode' | 'HackerRank';
  handle: string | null;
  profileUrl: string | null;
  statusNote: string;
  focusAreas: string[];
  languages: string[];
}

export interface AccomplishmentItem {
  period: string;
  title: string;
  context: string;
  detail: string;
}

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  principle: string;
  details: string;
}

export interface DSADomain {
  id: string;
  name: string;
  topics: string;
  complexity: string;
  language: string;
  filename: string;
  snippet: string;
}
