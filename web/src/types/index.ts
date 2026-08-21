export interface Agent {
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  creator?: string;
  frameworks: string[];
  technologies: string[];
  tags: string[];
  status: "active" | "experimental" | "archived";
  openSource: boolean;
  website?: string;
  github?: string;
  documentation?: string;
  featured: boolean;
  logo?: string;
  screenshot?: string;
  architecture?: string;
  categoryDir: string;
  agentDir: string;
  overview?: string;
  longDescription?: string;
  useCases?: string[];
  capabilities?: string[];
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  agentCount: number;
  directory: string;
}
