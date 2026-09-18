export interface Project {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  problemSolved: string;
  keyFeatures: string[];
  architectureSteps: string[];
  githubUrl: string;
  liveUrl?: string;
  metrics?: { label: string; value: string }[];
  category: 'ai' | 'tool' | 'datascience';
  systemTrace?: string[];
  architectureDiagramType?: 'jarvis' | 'jsongenie' | 'traffic';
}

export interface SkillCategory {
  category: string;
  color: string;
  skills: { name: string; level?: string; icon?: string; detail?: string }[];
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  score?: string;
  details?: string;
  isMain?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  type: 'training' | 'certification';
  skills: string[];
}

export interface ProblemSolvingStage {
  id: string;
  step: string;
  title: string;
  quote: string;
  details: string;
  iconName: string;
}
