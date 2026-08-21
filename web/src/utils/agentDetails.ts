import type { Agent } from "../types";

export interface AgentUseCase {
  title: string;
  description: string;
  badge?: string;
}

export interface AgentExtendedInfo {
  longDescription: string;
  useCases: AgentUseCase[];
}

/**
 * Returns in-depth 300+ word technical description and structured real-world use cases
 * tailored for each agent.
 */
export function getAgentExtendedInfo(agent: Agent): AgentExtendedInfo {
  const customDetails = agentDetailRegistry[agent.slug];
  if (customDetails) {
    return customDetails;
  }

  // Fallback dynamic generator for any newly added community agent
  const longDesc = `**${agent.name}** is an autonomous AI agent engineered specifically for the **${agent.category}** domain. Designed to streamline complex workflows and eliminate repetitive manual intervention, it leverages advanced foundation models combined with deterministic execution environments to achieve goals with high precision.

At its core, ${agent.name} utilizes **${agent.frameworks.join(", ") || "custom agentic loops"}** to break high-level user instructions into atomic sub-tasks. By continuously indexing contextual environment data, formulating reasoning chains (such as ReAct, Reflection, or Plan-and-Solve patterns), and dynamically selecting tools, the system operates autonomously while maintaining complete observability.

Built with **${agent.technologies.join(", ") || "modern open-source AI tooling"}**, ${agent.name} offers native interoperability with developer toolchains, version control systems, and enterprise APIs. It handles state management across extended conversational sessions, self-corrects upon encountering runtime errors, and produces validated production-ready artifacts.

Whether deployed locally in a development environment or integrated into automated CI/CD pipelines, ${agent.name} exemplifies modern agentic architecture by bridging raw language model capabilities with reliable, domain-specific execution.`;

  const defaultUseCases: AgentUseCase[] = [
    {
      title: "Automated Workflow Execution",
      description: `Executes multi-step ${agent.category.toLowerCase()} tasks autonomously from high-level natural language instructions.`,
      badge: "Automation"
    },
    {
      title: "Context-Aware Reasoning",
      description: `Analyzes domain-specific project context, schemas, and configurations to generate tailored outputs with minimal human guidance.`,
      badge: "Reasoning"
    },
    {
      title: "Tool Augmentation & API Integration",
      description: `Integrates seamlessly with ${agent.technologies[0] || "external APIs"} and external developer tooling for end-to-end task completion.`,
      badge: "Integration"
    },
    {
      title: "Self-Correction & Quality Assurance",
      description: `Validates generated results against domain rules and automatically iterates on errors before presenting final artifacts.`,
      badge: "Reliability"
    }
  ];

  return {
    longDescription: longDesc,
    useCases: defaultUseCases,
  };
}

const agentDetailRegistry: Record<string, AgentExtendedInfo> = {
  "aider": {
    longDescription: `**Aider** is a command-line AI pair programming agent that edits code directly within your local git repository. By communicating with state-of-the-art Large Language Models such as Claude 3.7 Sonnet, GPT-4o, and local models via Ollama, Aider understands your codebase context and performs complex, multi-file code modifications with surgical accuracy.

What distinguishes Aider from basic code-completion tools is its sophisticated **Repository Map (Repo Map)** architecture. Using tree-sitter AST parsing, Aider builds a concise topological graph of your entire repository's identifiers, types, classes, and function signatures. This enables the agent to maintain high contextual awareness across massive repositories while remaining well within prompt token budgets.

Aider integrates deeply with Git version control. Every modification executed by the agent is automatically tested, formatted, and committed with clean, conventional git commit messages. If a generated change causes a test failure or linting error, Aider automatically ingests the error traceback and self-corrects the code in a continuous feedback loop.

Consistently achieving top scores on the competitive SWE-bench benchmark, Aider represents the gold standard for terminal-based developer autonomy. It supports voice-driven coding, unified diff previews, web scraping for documentation retrieval, and multi-model collaboration right from your shell.`,
    useCases: [
      {
        title: "Full-Stack Feature Implementation",
        description: "Instruct Aider in natural language to build complete end-to-end features spanning multiple backend, frontend, and schema files.",
        badge: "Development"
      },
      {
        title: "Test-Driven Bug Fixing & Self-Correction",
        description: "Feed test suite outputs or error stack traces to Aider; the agent automatically navigates the codebase, pinpoints root causes, and verifies fixes.",
        badge: "Debugging"
      },
      {
        title: "Architectural Codebase Refactoring",
        description: "Safely execute large-scale migrations, API signature modernizations, and framework upgrades across dozens of source files simultaneously.",
        badge: "Refactoring"
      },
      {
        title: "Automated Git History & Commit Generation",
        description: "Automatically packages changes into discrete, semantic git commits with descriptive messages for painless pull request reviews.",
        badge: "Version Control"
      }
    ]
  },
  "swe-agent": {
    longDescription: `**SWE-Agent** is an autonomous software engineering agent developed by Princeton NLP that solves real-world GitHub issues directly in standard software repositories. Powered by an innovative Agent-Computer Interface (ACI), SWE-Agent bridges language models with command-line tools to autonomously navigate, edit, test, and verify complex codebases.

The core breakthrough of SWE-Agent lies in its **Agent-Computer Interface (ACI)** design. Traditional language models struggle when given raw bash shells due to overwhelming output and lack of visual anchoring. The ACI customizes command outputs specifically for LLMs—providing targeted directory listings, file viewers with syntax-aware line numbers, dedicated search utilities, and precise patch application mechanisms.

During its execution loop, SWE-Agent systematically investigates an issue description, locates candidate files using semantic search and grepping, inspects relevant code snippets, forms a hypothesis, creates reproduction tests, and applies minimal code patches. Each step is evaluated in a sandboxed Docker environment to ensure safety and isolation.

On the SWE-bench benchmark (evaluating agents on thousands of real GitHub issues from Django, SymPy, Scikit-learn, and Flask), SWE-Agent demonstrated groundbreaking performance, solving issues that previously required senior human engineers.`,
    useCases: [
      {
        title: "Autonomous GitHub Issue Resolution",
        description: "Point SWE-Agent at a GitHub issue URL to automatically diagnose bugs, craft reproduction scripts, and prepare pull request diffs.",
        badge: "Bug Triage"
      },
      {
        title: "Automated Regression Test Creation",
        description: "Generates reproduction test cases from user bug reports to ensure regressions are captured and permanently prevented in CI pipelines.",
        badge: "Testing"
      },
      {
        title: "Large-Scale Open Source Maintenance",
        description: "Helps maintainers triage backlogs by autonomously preparing draft patches and validating dependencies across major open-source ecosystems.",
        badge: "Maintenance"
      },
      {
        title: "Benchmarking & Model Evaluation",
        description: "Serves as an open standard for measuring language model software engineering abilities on SWE-bench and custom enterprise testbeds.",
        badge: "Research"
      }
    ]
  },
  "crewai": {
    longDescription: `**CrewAI** is a multi-agent orchestration framework designed to enable autonomous AI agents to assume specialized roles, collaborate seamlessly, and execute complex multi-step workflows. Built on a modular architecture, CrewAI empowers developers to construct high-performing AI teams that mirror real-world organizational structures.

In CrewAI, each agent is defined with a specific **Role, Goal, and Backstory**. This structured persona grounding significantly enhances the model's focus and output quality. Tasks are assigned to specific agents or dynamically delegated among team members, supporting both sequential pipelines and hierarchical manager-worker workflows.

CrewAI provides native support for extensive tool integration, agent-to-agent delegation, inter-agent communication, and shared memory (short-term, long-term, and entity memory). When an agent encounters a problem beyond its specialty, it can delegate the sub-task to a peer agent or query shared knowledge vectors before finalizing its response.

Engineered with enterprise production in mind, CrewAI is lightweight, intuitive, and model-agnostic—supporting OpenAI, Anthropic, Google Gemini, Groq, and local Ollama models with equal fluency.`,
    useCases: [
      {
        title: "Market Research & Competitive Intelligence",
        description: "Deploy a crew composed of a Researcher, Analyst, and Writer agent to continuously monitor industry developments and produce executive briefs.",
        badge: "Research"
      },
      {
        title: "Automated Software QA & Code Review Teams",
        description: "Simulate a complete development squad with a Senior Developer agent, Security Auditor agent, and QA Engineer agent reviewing pull requests.",
        badge: "Engineering"
      },
      {
        title: "Multi-Channel Content Generation & Fact-Checking",
        description: "Coordinate topic researchers, copywriters, SEO strategists, and editors to produce verified, high-ranking technical articles and social posts.",
        badge: "Content"
      },
      {
        title: "Complex Business Process Automation",
        description: "Automate onboarding, compliance validation, and multi-tier customer inquiry resolution using hierarchical delegation workflows.",
        badge: "Enterprise"
      }
    ]
  },
  "autogpt": {
    longDescription: `**AutoGPT** is a foundational open-source autonomous agent that demonstrates the potential of LLM-driven recursive autonomy. Driven by goal decomposition and continuous execution loops, AutoGPT chains together thinking, planning, tool usage, and memory storage to accomplish ambitious objectives with minimal human oversight.

The system functions through an iterative **Observe-Orient-Decide-Act (OODA)** loop. Given a high-level mission, AutoGPT creates an execution plan, prioritizes milestones, queries search engines, browses web pages, executes shell commands, writes files, and persists knowledge across iterations using vector databases.

AutoGPT features a robust plugin architecture allowing seamless integration with external APIs, databases, browser automation tools (Playwright), and local file systems. It maintains short-term conversational context as well as long-term vector embeddings to retain learned facts and avoid redundant steps.

As one of the most starred open-source AI repositories in history, AutoGPT catalyzed the global agentic AI movement and continues to evolve with graphical interface builders and multi-agent team support.`,
    useCases: [
      {
        title: "Autonomous Web Research & Data Synthesis",
        description: "Gathers comprehensive data across hundreds of web sources, filters out noise, and synthesizes structured reports on complex topics.",
        badge: "Intelligence"
      },
      {
        title: "Market Analysis & Lead Generation",
        description: "Identifies prospective industry leads, extracts public contact information, and generates targeted outreach dossiers autonomously.",
        badge: "Marketing"
      },
      {
        title: "Automated Code Generation & Script Execution",
        description: "Writes, tests, and executes custom Python scripts to parse data feeds, automate file transformations, and generate dashboards.",
        badge: "Scripting"
      },
      {
        title: "Continuous System Monitoring & Alerting",
        description: "Runs periodic checks across APIs, web services, and market feeds, evaluating changes and triggering notifications on key events.",
        badge: "Monitoring"
      }
    ]
  },
  "flowise": {
    longDescription: `**Flowise** is an open-source visual low-code platform for building customized LLM orchestrations, multi-agent systems, and conversational AI workflows. With an intuitive drag-and-drop canvas, Flowise enables developers and business teams to prototype, test, and deploy complex AI architectures in minutes.

Built natively on top of LangChain and modern agent frameworks, Flowise provides an extensive library of pre-configured nodes covering LLMs, memory modules, document loaders, vector databases, embeddings, custom tools, and autonomous agent loops (such as BabyAGI, AutoGPT, and ReAct agents).

Flowise offers enterprise-ready features including secure credential management, REST API endpoints, webhook triggers, embedded chat widgets, multi-tenant authentication, and single-click Docker deployments. Workflows designed visually can be immediately embedded into websites or consumed via API by backend applications.

By abstracting complex agent orchestration code into visual nodes, Flowise drastically lowers the barrier to deploying enterprise-grade RAG pipelines, customer support agents, and internal productivity bots.`,
    useCases: [
      {
        title: "Enterprise RAG & Document Search Bots",
        description: "Connect proprietary PDFs, Notion pages, and SQL databases to vector stores and deploy a conversational search agent in minutes.",
        badge: "Knowledge Base"
      },
      {
        title: "Custom Multi-Tool Chatbots",
        description: "Create conversational agents equipped with web search, calculator, database query, and CRM integration tools via drag-and-drop.",
        badge: "Chatbots"
      },
      {
        title: "Visual Agent Prototyping & Iteration",
        description: "Quickly experiment with different model providers (Anthropic, OpenAI, Mistral) and prompt strategies without rewriting backend code.",
        badge: "Prototyping"
      },
      {
        title: "API-Driven Autonomous Workflow Integration",
        description: "Expose visual agent flows as secure REST endpoints to power external SaaS platforms, mobile applications, and automation pipelines.",
        badge: "Integration"
      }
    ]
  }
};
