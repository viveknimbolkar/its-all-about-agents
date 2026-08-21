import type { Agent } from "../types";
import { codingAgentsRegistry } from "./agentDetails/codingAgents";
import { automationAgentsRegistry } from "./agentDetails/automationAgents";
import { multiAgentSystemsRegistry } from "./agentDetails/multiAgentSystems";
import { productivityCreativeAgentsRegistry } from "./agentDetails/productivityCreativeAgents";
import { dataResearchAgentsRegistry } from "./agentDetails/dataResearchAgents";
import { devOpsSecuritySupportAgentsRegistry } from "./agentDetails/devOpsSecuritySupportAgents";
import type {
  AgentExtendedInfo,
  ArchitecturePillar,
  KeyCapability,
  ExecutionStep,
  AgentUseCase
} from "./agentDetails/types";

export type {
  AgentExtendedInfo,
  ArchitecturePillar,
  KeyCapability,
  ExecutionStep,
  AgentUseCase
};

function generateFallbackInfo(agent: Agent): AgentExtendedInfo {
  const longDescription = `**${agent.name}** is an autonomous AI agent engineered specifically for the **${agent.category}** domain. In modern computing environments, domain workflows are frequently encumbered by fragmented toolchains, manual cognitive bottlenecks, and error-prone context switching. ${agent.name} addresses these challenges by integrating advanced foundation reasoning models with structured, deterministic execution environments—enabling complex multi-step objectives to be planned, executed, verified, and delivered with unprecedented precision and velocity.`;

  return {
    longDescription,
    overview: longDescription,
    architecturePillars: [
      {
        title: "Cognitive Decision Loop & Planning",
        description: `${agent.name} orchestrates multi-step decision cycles using advanced planning paradigms such as ReAct and reflective reasoning.`,
        badge: "Cognitive Engine"
      },
      {
        title: "Deterministic Execution & Tool Invocation",
        description: `Equipped with native connectors for ${agent.technologies.slice(0, 3).join(", ") || "tools and APIs"}, the agent executes operations inside isolated runtimes.`,
        badge: "Tool Layer"
      },
      {
        title: "Context Graph & State Management",
        description: `Retains critical operational awareness without exceeding LLM context window boundaries.`,
        badge: "Memory & Context"
      },
      {
        title: "Self-Correction & Error Recovery",
        description: `Parses error traces, identifies root causes, and autonomously modifies its strategy to achieve completion.`,
        badge: "Self-Correction"
      }
    ],
    keyCapabilities: [
      { title: "Autonomous Goal Pursuit", description: "Decomposes abstract objectives into ordered, executable execution plans.", tag: "Autonomy" },
      { title: "Real-Time Observability", description: "Streams structured intermediate reasoning steps and performance metrics.", tag: "Observability" },
      { title: "Tool Augmentation", description: "Integrates with developer tooling, APIs, and file systems.", tag: "Integrations" },
      { title: "Context Optimization", description: "Manages working memory and token efficiency dynamically.", tag: "Context" },
      { title: "Security & Guardrails", description: "Enforces strict boundary validation and execution guardrails.", tag: "Security" },
      { title: "Multi-Model Support", description: "Compatible with modern foundation models.", tag: "Models" }
    ],
    executionLifecycle: [
      { step: 1, title: "Objective Ingestion", description: "Decomposes instructions into ordered dependency graphs.", badge: "Scoping" },
      { step: 2, title: "Context Assembly", description: "Queries working environment and active state.", badge: "Context" },
      { step: 3, title: "Action Dispatch", description: "Executes calibrated operations through designated tool interfaces.", badge: "Execution" },
      { step: 4, title: "Feedback Verification", description: "Evaluates outputs against success criteria and test suites.", badge: "Validation" },
      { step: 5, title: "Artifact Delivery", description: "Presents completed project deliverables and logs.", badge: "Delivery" }
    ],
    integrationEcosystem: `${agent.name} is architected for deployment across developer environments, cloud infrastructure, and CI/CD pipelines with native connectors for ${agent.technologies.join(", ") || "APIs and toolchains"}.`,
    useCases: [
      { title: "End-to-End Workflow Orchestration", description: `Autonomously plans and executes multi-step ${agent.category.toLowerCase()} operational sequences.`, badge: "Automation" },
      { title: "Context-Grounded Deep Analysis", description: `Ingests project metadata and runtime configurations to generate bespoke solutions.`, badge: "Reasoning" },
      { title: "Tool Augmentation & Dispatch", description: `Integrates with cloud APIs and tools directly within target execution environments.`, badge: "Integration" },
      { title: "Self-Healing & Quality Assurance", description: `Monitors execution outcomes and dynamically replans upon encountering anomalies.`, badge: "QA" }
    ]
  };
}

/**
 * Returns in-depth 1,000+ word structured technical description, architecture pillars,
 * key capabilities, execution lifecycle, integration ecosystem, and real-world use cases.
 */
export function getAgentExtendedInfo(agent: Agent): AgentExtendedInfo {
  if (codingAgentsRegistry[agent.slug]) {
    return codingAgentsRegistry[agent.slug];
  }
  if (automationAgentsRegistry[agent.slug]) {
    return automationAgentsRegistry[agent.slug];
  }
  if (multiAgentSystemsRegistry[agent.slug]) {
    return multiAgentSystemsRegistry[agent.slug];
  }
  if (productivityCreativeAgentsRegistry[agent.slug]) {
    return productivityCreativeAgentsRegistry[agent.slug];
  }
  if (dataResearchAgentsRegistry[agent.slug]) {
    return dataResearchAgentsRegistry[agent.slug];
  }
  if (devOpsSecuritySupportAgentsRegistry[agent.slug]) {
    return devOpsSecuritySupportAgentsRegistry[agent.slug];
  }

  return generateFallbackInfo(agent);
}
