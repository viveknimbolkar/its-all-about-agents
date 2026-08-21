export interface AgentUseCase {
  title: string;
  description: string;
  badge?: string;
}

export interface ArchitecturePillar {
  title: string;
  description: string;
  badge: string;
}

export interface KeyCapability {
  title: string;
  description: string;
  tag: string;
}

export interface ExecutionStep {
  step: number;
  title: string;
  description: string;
  badge: string;
}

export interface AgentExtendedInfo {
  longDescription: string;
  overview?: string;
  architecturePillars?: ArchitecturePillar[];
  keyCapabilities?: KeyCapability[];
  executionLifecycle?: ExecutionStep[];
  integrationEcosystem?: string;
  useCases: AgentUseCase[];
}
