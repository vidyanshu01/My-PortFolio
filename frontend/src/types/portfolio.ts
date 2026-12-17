export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  detail?: string;
}

export interface ProjectScreenshot {
  title: string;
  caption: string;
  imagePath?: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTag: string;
  category: string;
  status: "Completed" | "Live" | "In Development";
  isFlagship?: boolean;
  summary: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  architectureNodes: ArchitectureNode[];
  architectureSummary: string;
  workflowSteps: string[];
  backendImplementation: string;
  databaseDesign: string;
  apiDetails: string[];
  features: string[];
  contributions: string[];
  challengesAndSolutions: ProjectChallenge[];
  githubUrl: string | null;
  githubPlaceholderNote?: string;
  liveUrl: string | null;
  apiUrl?: string | null;
  screenshots: ProjectScreenshot[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: "code" | "brain" | "server" | "wrench";
  skills: string[];
}

export interface JourneyMilestone {
  period: string;
  title: string;
  type: "Academic" | "Project Build" | "Certification";
  organization: string;
  description: string;
  tags: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  certificateUrl?: string | null;
}
