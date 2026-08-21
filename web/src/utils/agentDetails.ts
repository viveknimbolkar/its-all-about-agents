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
  },
  "openhands": {
    longDescription: `**OpenHands** (formerly OpenDevin) is a community-driven autonomous AI software development platform capable of writing code, running bash commands, browsing web documentation, and editing multi-file projects in an isolated Docker sandbox.

Driven by an **EventStream architecture**, OpenHands decouples reasoning, action dispatching, and environment observation. The agent interacts with standard development environments just like a human engineer—using grep and find to explore directory trees, running build and test suites in real-time terminal sessions, evaluating stack traces, and iteratively modifying source code.

OpenHands has established itself as one of the highest-ranking open-source systems on the SWE-bench software engineering benchmark. Its sandboxed runtime guarantees secure isolation while giving the language model full terminal sovereignty.

With web UI, VS Code integration, and headless CLI modes, OpenHands provides scalable AI autonomy for triaging issues, refactoring legacy systems, and accelerating open-source development workflows.`,
    useCases: [
      {
        title: "Autonomous GitHub Issue Resolution",
        description: "Feed GitHub issue links directly to OpenHands to diagnose defects, execute reproduction tests, and generate full pull requests.",
        badge: "Engineering"
      },
      {
        title: "End-to-End Feature Development",
        description: "Specify functional requirements; OpenHands plans the architecture, modifies code files, and verifies builds with automated test suites.",
        badge: "Full-Stack"
      },
      {
        title: "Sandboxed Terminal Execution",
        description: "Run complex command-line builds, package installations, and Docker workflows inside isolated developer containers.",
        badge: "Sandbox"
      },
      {
        title: "Codebase Refactoring & Modernization",
        description: "Execute large-scale dependency upgrades and language modernizations with real-time test evaluation and self-healing fixes.",
        badge: "Refactoring"
      }
    ]
  },
  "cline": {
    longDescription: `**Cline** (formerly Claude Dev) is an autonomous coding assistant engineered directly into Visual Studio Code. Equipped with comprehensive tool access, Cline writes code, executes shell commands, inspects compiler diagnostics, and controls a headless browser directly within your editor.

What makes Cline stand out is its **Human-in-the-Loop Safeguard Architecture**. For every destructive action (such as executing bash commands or overwriting files), Cline requests explicit user confirmation with unified diff previews, ensuring developer safety while maintaining high velocity.

Cline natively supports the **Model Context Protocol (MCP)**, allowing developers to extend the agent's capabilities with custom database query tools, GitHub integrations, Figma inspections, and local server debugging utilities.

By combining top-tier frontier models (such as Claude 3.7 Sonnet) with terminal and browser execution, Cline handles complex multi-step refactoring, frontend styling validation, and bug repairs without leaving VS Code.`,
    useCases: [
      {
        title: "In-Editor Autonomous Pair Programming",
        description: "Instruct Cline in natural language to build complete features spanning frontend, backend, and configuration files in VS Code.",
        badge: "IDE Copilot"
      },
      {
        title: "Model Context Protocol (MCP) Expansion",
        description: "Connect custom MCP servers to allow Cline to query production databases, call internal APIs, and inspect design tokens.",
        badge: "MCP"
      },
      {
        title: "Headless Browser UI Testing",
        description: "Cline navigates web applications, captures screenshots, inspects console logs, and validates visual layout fixes in real-time.",
        badge: "Testing"
      },
      {
        title: "Multi-File Code Modernization",
        description: "Refactor legacy TypeScript/Python patterns across dozens of files with automatic compiler error detection and repair loops.",
        badge: "Refactoring"
      }
    ]
  },
  "roo-code": {
    longDescription: `**Roo Code** (formerly Roo Clinic) is a powerful, community-driven AI coding assistant for VS Code that introduces custom operating modes, role-based workflows, and advanced prompt engineering to autonomous software development.

Roo Code features **Specialized Agent Modes** (such as Code Mode, Architect Mode, Ask Mode, and custom user-defined modes). Each mode is configured with tailored system instructions, tool access permissions, and reasoning budgets—allowing developers to separate high-level architectural planning from low-level implementation.

With deep support for Model Context Protocol (MCP), context window compaction, and multi-model switching (OpenAI o3, Claude 3.7, DeepSeek V3/R1, and local Ollama), Roo Code adapts to diverse engineering requirements without vendor lock-in.

Its transparent logging, cost tracking, and precise diff inspection make Roo Code an essential daily driver for professional developers building complex software architectures.`,
    useCases: [
      {
        title: "Architectural Planning & Blueprinting",
        description: "Switch to Architect Mode to formulate detailed system designs and implementation plans before writing any production code.",
        badge: "Architecture"
      },
      {
        title: "Multi-Mode Development Workflows",
        description: "Seamlessly transition between planning in Architect Mode, coding in Code Mode, and asking non-destructive questions in Ask Mode.",
        badge: "Workflows"
      },
      {
        title: "Custom Team Persona Authoring",
        description: "Create customized domain modes (e.g. SRE Specialist, Security Auditor, Technical Writer) tailored to organizational standards.",
        badge: "Customization"
      },
      {
        title: "Multi-Provider Model Switching",
        description: "Dynamically route complex reasoning tasks to reasoning models and high-volume coding tasks to fast coding models.",
        badge: "Flexibility"
      }
    ]
  },
  "goose": {
    longDescription: `**Goose** is an open-source autonomous developer AI agent developed by Block (Square, Cash App) to automate software engineering workflows directly from the command-line interface.

Built with high-performance **Rust**, Goose provides an ultra-fast, extensible CLI that interacts with your local environment, files, and developer toolchains. Goose leverages the **Model Context Protocol (MCP)** to discover and invoke tools, enabling developers to customize its toolchain effortlessly.

Goose is designed with a recipe and playbook philosophy. It automates repetitive developer chores—such as repo scaffolding, database migrations, package upgrades, and incident log triage—by chaining terminal commands, code edits, and verification steps.

Completely model-agnostic, Goose works with cloud providers (Anthropic, OpenAI, Google) as well as locally hosted open models, delivering enterprise developer autonomy with minimal latency.`,
    useCases: [
      {
        title: "Terminal-First Engineering Automation",
        description: "Execute complex development and DevOps tasks straight from natural language shell prompts in high-performance Rust.",
        badge: "CLI"
      },
      {
        title: "Automated Incident & Log Diagnosis",
        description: "Point Goose at server crash dumps and build logs to trace root causes and formulate corrective code modifications.",
        badge: "SRE & Triage"
      },
      {
        title: "Repeatable Developer Playbooks",
        description: "Execute structured multi-step migration and onboarding recipes across organizational repositories.",
        badge: "Playbooks"
      },
      {
        title: "Extensible Toolchain with MCP",
        description: "Plug in custom Model Context Protocol servers to grant Goose access to proprietary internal toolchains and APIs.",
        badge: "Extensibility"
      }
    ]
  },
  "pythagora": {
    longDescription: `**Pythagora** (formerly GPT-Pilot) is an autonomous software developer agent designed to build real, production-ready full-stack applications from scratch by pairing closely with the developer.

Unlike simple single-prompt code generators, Pythagora follows a **Step-by-Step Recursive Breakdown** approach. It begins by interviewing the user to clarify requirements, produces an architectural blueprint, designs database schemas, scaffolds folder structures, and implements features file-by-file while prompting the user to verify each milestone.

Whenever a runtime error, syntax bug, or broken test occurs, Pythagora ingests terminal feedback, formulates debugging hypotheses, applies fixes, and re-tests until the feature is functional.

By breaking complex software projects into bite-sized, verifiable tasks, Pythagora eliminates hallucination traps and allows developers to scaffold full-stack SaaS apps with databases, authentication, and frontend UI in hours.`,
    useCases: [
      {
        title: "Full-Stack SaaS MVP Generation",
        description: "Interactively build full-stack web applications with authentication, databases, and UI components from scratch.",
        badge: "SaaS Scaffolding"
      },
      {
        title: "Guided Interactive Pair Programming",
        description: "Collaboratively write and verify complex software modules step-by-step with automated runtime error recovery.",
        badge: "Pair Programming"
      },
      {
        title: "Backend API & Database Modeling",
        description: "Design relational database schemas, migrations, and RESTful/GraphQL endpoints with complete test coverage.",
        badge: "Backend"
      },
      {
        title: "Iterative Codebase Enhancement",
        description: "Introduce major new modules into existing applications while ensuring legacy components remain unbroken.",
        badge: "Evolution"
      }
    ]
  },
  "chatdev": {
    longDescription: `**ChatDev** is a communicative multi-agent software development framework that simulates an entire virtual software company using collaborative language models.

In ChatDev, agents operate within a structured organizational hierarchy—assuming roles such as **Chief Executive Officer (CEO)**, **Chief Product Officer (CPO)**, **Chief Technology Officer (CTO)**, **Programmer**, **Code Reviewer**, and **Test Engineer**. These agents interact through standardized communicative phases called **ChatChains**.

During development, agents engage in multi-turn dialogues: the CEO and CPO formulate product specifications, the CTO designs the architecture, the Programmer writes code, and Reviewers/Testers perform static analysis and runtime validation.

ChatDev enables developers and researchers to study emergent multi-agent collaboration, producing complete, functional desktop applications, games, and web tools with minimal human intervention.`,
    useCases: [
      {
        title: "Simulated Software Company Workflows",
        description: "Coordinate a complete virtual engineering team (CEO, CTO, Dev, QA) to autonomously build functional applications.",
        badge: "Simulation"
      },
      {
        title: "Rapid Lightweight Tool Prototyping",
        description: "Generate executable mini-games, utility scripts, and desktop graphical tools from one-line descriptions.",
        badge: "Prototyping"
      },
      {
        title: "Multi-Agent Collective Intelligence Research",
        description: "Analyze communicative patterns, task delegation dynamics, and hallucination reduction in multi-agent societies.",
        badge: "Research"
      },
      {
        title: "Automated Multi-Perspective Code Reviews",
        description: "Subject code changes to multi-agent critique boards evaluating security, performance, and readability.",
        badge: "Code Review"
      }
    ]
  },
  "camel": {
    longDescription: `**CAMEL** (Communicative Agents for "Mind" Exploration) is a pioneering multi-agent framework designed to study and orchestrate autonomous cooperation among AI agents.

CAMEL introduces **Inception Prompting**, a methodology that guides conversational agents to stay aligned, maintain mutual focus, and solve complex multi-domain problems autonomously without drifting into repetitive loops.

The CAMEL framework provides rich primitives for constructing agent societies, workforce graphs, multi-agent debates, and embodied agents equipped with tools, web browsing capabilities, and multimodal perception.

Widely recognized in academic research and industry, CAMEL powers multi-agent data generation, strategic simulation, and complex cross-disciplinary problem solving.`,
    useCases: [
      {
        title: "Autonomous Agent-to-Agent Roleplay",
        description: "Pair specialized domain agents (e.g. Physicist & Programmer) to co-develop solutions without human prompt injection.",
        badge: "Roleplay"
      },
      {
        title: "High-Quality Synthetic Data Generation",
        description: "Simulate multi-agent expert dialogues to generate rich datasets for instruction tuning and alignment.",
        badge: "Data Synthesis"
      },
      {
        title: "Societal AI Simulation & Gaming",
        description: "Model economic, social, and strategic interactions among large populations of autonomous language agents.",
        badge: "Simulation"
      },
      {
        title: "Multimodal Problem Decomposition",
        description: "Combine vision, audio, web browsing, and code execution tools across distributed agent teams.",
        badge: "Multimodal"
      }
    ]
  },
  "dify": {
    longDescription: `**Dify** is an open-source LLM application development platform and visual multi-agent workflow orchestration engine used by over 100,000 teams worldwide.

Dify unifies **LLMOps, BaaS (Backend-as-a-Service), and Multi-Agent Orchestration**. Its intuitive visual canvas enables developers to construct complex agentic workflows combining LLM reasoning, code nodes, condition branches, vector RAG retrieval, and external API integrations.

With support for hundreds of model providers, built-in hybrid search RAG pipelines, API publishing, and real-time observability, Dify bridges the gap between raw AI research and enterprise production applications.

Whether creating customer support copilots, automated report generators, or multi-agent research pipelines, Dify provides enterprise-ready scalability, security, and developer ergonomics.`,
    useCases: [
      {
        title: "Enterprise Knowledge Base & RAG Bots",
        description: "Connect PDFs, Notion, web pages, and SQL databases to deploy hybrid search retrieval bots in minutes.",
        badge: "RAG & Search"
      },
      {
        title: "Visual Multi-Agent Workflow Canvas",
        description: "Design multi-step pipelines orchestrating LLMs, API webhooks, Python scripts, and agent loops visually.",
        badge: "Workflows"
      },
      {
        title: "Enterprise LLMOps & Prompt Management",
        description: "Track prompt performance, token costs, latency metrics, and user feedback in unified analytics dashboards.",
        badge: "LLMOps"
      },
      {
        title: "API & Embedded Widget Publishing",
        description: "Deploy visual agent flows as secure REST API endpoints or embeddable JavaScript chat widgets with one click.",
        badge: "Deployment"
      }
    ]
  },
  "openai-swarm": {
    longDescription: `**OpenAI Swarm** is an educational, lightweight multi-agent orchestration framework created by OpenAI Solutions to explore ergonomic, inspectable agent coordination patterns.

Swarm focuses on simplicity, stateless execution, and transparency. It introduces two foundational primitives: **Agents** (encapsulating instructions and callable Python functions) and **Handoffs** (where an agent transfers the conversation control to another specialized agent by returning an agent object).

Because Swarm operates without heavy abstractions or hidden magic, developers have complete control over conversation loops, context variables, and tool execution lifecycles.

Swarm serves as an industry blueprint for building fast, scalable triage bots, customer service routing systems, and multi-tier agent workflows.`,
    useCases: [
      {
        title: "Dynamic Customer Inquiry Routing",
        description: "Evaluate user messages in a triage agent and seamlessly hand off conversations to billing, technical, or sales agents.",
        badge: "Triage"
      },
      {
        title: "State-Free Multi-Agent Coordination",
        description: "Implement stateless, scalable multi-agent systems without complex database overhead or state serialization.",
        badge: "Lightweight"
      },
      {
        title: "Function-Calling Workflow Execution",
        description: "Execute Python functions and APIs directly within conversational loops using native OpenAI tool schemas.",
        badge: "Tool Calling"
      },
      {
        title: "Agent Architecture Prototyping",
        description: "Rapidly test and demonstrate multi-agent handoff mechanics before implementing in production frameworks.",
        badge: "Prototyping"
      }
    ]
  },
  "autogen-studio": {
    longDescription: `**AutoGen Studio** is an open-source graphical developer interface for rapidly prototyping, managing, and evaluating multi-agent applications built on Microsoft AutoGen.

Developed by Microsoft Research, AutoGen Studio provides a declarative, low-code playground where developers can author agent personas, define custom skills, establish team communication topologies, and test interactions in real time.

AutoGen Studio features session replays, agent response benchmarking, and isolated Docker sandbox execution, ensuring code written by agents is validated safely.

Workflows created in the visual playground can be exported as clean, declarative JSON specifications and integrated directly into backend production services.`,
    useCases: [
      {
        title: "Visual Multi-Agent Team Authoring",
        description: "Configure agent roles, system prompts, and group chat topologies through an intuitive graphical dashboard.",
        badge: "Visual Studio"
      },
      {
        title: "Custom Skill & Tool Validation",
        description: "Write custom Python skills in the UI and test their execution against agent workflows in real-time.",
        badge: "Skill Authoring"
      },
      {
        title: "Interactive Session Replay & Debugging",
        description: "Inspect multi-agent thought chains, tool invocations, and token metrics step-by-step in an interactive playground.",
        badge: "Debugging"
      },
      {
        title: "Declarative JSON Export for Production",
        description: "Export visual agent configurations directly into Python production scripts with zero friction.",
        badge: "Export"
      }
    ]
  },
  "smolagents": {
    longDescription: `**Smolagents** is a minimalist, code-first Python library developed by Hugging Face that simplifies autonomous AI agent creation into lightweight, powerful code.

Unlike conventional JSON-based tool-calling frameworks, Smolagents pioneers **CodeAgents**—where language models write raw, executable Python code to interact with tools, manipulate variables, and handle control flows. This approach drastically reduces prompt token overhead and enhances mathematical and programmatic precision.

Smolagents integrates natively with Hugging Face Hub tools, local Transformers pipelines, and LiteLLM endpoints. It features a secure, sandboxed AST-based Python interpreter that executes generated code safely.

With its compact footprint (~1,000 lines of code), Smolagents offers unbeatable speed, interpretability, and flexibility for embedded Python applications.`,
    useCases: [
      {
        title: "Code-First Autonomous Data Analysis",
        description: "Agents write Python loops, filter Pandas dataframes, and generate visualizations directly in real-time.",
        badge: "CodeAgent"
      },
      {
        title: "Hugging Face Model & Tool Orchestration",
        description: "Seamlessly discover and invoke thousands of specialized computer vision, audio, and NLP models on the Hugging Face Hub.",
        badge: "Hugging Face"
      },
      {
        title: "Lightweight Microservice Integration",
        description: "Embed autonomous agent capabilities into existing Python services without massive dependency trees.",
        badge: "Microservices"
      },
      {
        title: "Multi-Modal Execution Pipelines",
        description: "Chain image generation, text-to-speech, web scraping, and document OCR tools using expressive Python code.",
        badge: "Multimodal"
      }
    ]
  },
  "langgraph": {
    longDescription: `**LangGraph** is a framework developed by LangChain designed to orchestrate stateful, multi-actor LLM applications as cyclic graph structures.

Traditional linear agent chains struggle with complex reasoning loops, branch exploration, and state recovery. LangGraph models agent workflows as **Directed Cyclic Graphs**, where nodes represent computation (LLM calls, tool execution) and edges define conditional routing and state transitions.

LangGraph provides built-in persistence, time-travel debugging (enabling developers to inspect and rewind agent state), and first-class **Human-in-the-Loop** approval checkpoints.

Engineered for production reliability, LangGraph is the foundation of choice for enterprise-grade autonomous systems, customer support automation, and complex multi-agent reasoning pipelines.`,
    useCases: [
      {
        title: "Cyclic Reasoning & Self-Correction Loops",
        description: "Build autonomous loops that iteratively write, test, and refine code until strict exit criteria are satisfied.",
        badge: "Cyclic Graphs"
      },
      {
        title: "Human-in-the-Loop Approval Checkpoints",
        description: "Pause agent execution before sensitive actions (e.g. database mutations or emails) for human review and approval.",
        badge: "Human-in-the-Loop"
      },
      {
        title: "Hierarchical Multi-Agent Supervision",
        description: "Coordinate networks of specialized sub-agents with centralized supervisor nodes sharing typed state channels.",
        badge: "Multi-Agent"
      },
      {
        title: "Time-Travel State Debugging",
        description: "Save checkpoints of complex workflows, inspect past states, and replay execution paths from arbitrary points in time.",
        badge: "Persistence"
      }
    ]
  },
  "superagi": {
    longDescription: `**SuperAGI** is an open-source autonomous AI agent infrastructure framework built to scale agent deployment, concurrency, and management for enterprise teams.

SuperAGI provides full lifecycle support for autonomous agents—including graphical management consoles, asynchronous job workers (Celery + Redis), performance telemetry, vector storage connectors, and an extensive open **Tool Marketplace**.

Developers can provision concurrent agent swarms, inject real-time feedback via the Action Console, and monitor agent token expenditures and run durations through centralized dashboards.

With modular architecture and support for leading vector databases (Pinecone, Qdrant, Chroma), SuperAGI offers enterprise infrastructure for autonomous market research, data aggregation, and workflow automation.`,
    useCases: [
      {
        title: "Concurrent Agent Fleet Management",
        description: "Deploy and manage swarms of autonomous agents running background task queues asynchronously.",
        badge: "Infrastructure"
      },
      {
        title: "Extensible Tool Marketplace Integration",
        description: "Equip agents with over 50 pre-built tools covering web scraping, social media posting, SQL, and GitHub.",
        badge: "Tool Marketplace"
      },
      {
        title: "Real-Time Action Feedback Console",
        description: "Inject human guidance, approve sensitive steps, and correct agent trajectories during live executions.",
        badge: "Action Console"
      },
      {
        title: "Autonomous Market Research & Scraping",
        description: "Orchestrate recurring data extraction and synthesis tasks across financial, news, and market data feeds.",
        badge: "Automation"
      }
    ]
  },
  "activepieces": {
    longDescription: `**Activepieces** is an open-source, all-in-one business workflow automation platform designed as a self-hostable, developer-friendly alternative to Zapier and Make.

Activepieces features an intuitive visual workflow designer powered by an **AI Copilot** that translates natural language prompts into automated pipelines. With over 200 pre-built connectors ("Pieces") across tools like Slack, Gmail, OpenAI, HubSpot, and GitHub, Activepieces automates complex business processes seamlessly.

Developers can write custom TypeScript/Node.js code snippets in sandboxed environments, configure webhooks, establish multi-branching logic, and self-host the entire platform with a single Docker Compose command.

By combining enterprise security, open-source transparency, and native AI capabilities, Activepieces delivers modern automation infrastructure for engineering and business teams.`,
    useCases: [
      {
        title: "AI-Powered Inbound Lead Enrichment",
        description: "Automatically extract, summarize, score, and route inbound leads from web forms to CRMs and Slack channels.",
        badge: "Sales Ops"
      },
      {
        title: "Cross-Platform Incident Notification",
        description: "Filter and summarize error alerts from monitoring tools and dispatch actionable incident cards to engineering teams.",
        badge: "DevOps Alerts"
      },
      {
        title: "Visual AI Workflow Scaffolding",
        description: "Use the built-in AI Copilot to generate, configure, and refine multi-step automation flows using plain English.",
        badge: "AI Copilot"
      },
      {
        title: "Self-Hosted Enterprise Automation",
        description: "Run secure, compliant automation infrastructure entirely within private cloud environments via Docker.",
        badge: "Self-Hosted"
      }
    ]
  },
  "autopr": {
    longDescription: `**AutoPR** is an open-source autonomous AI software developer built to run directly inside GitHub Actions workflows.

When a GitHub issue is created, labeled, or assigned, AutoPR automatically triggers in the repository's CI environment. It inspects the issue description, searches the repository codebase using semantic indexing and grep, formulates an execution plan, generates code modifications, and creates a comprehensive pull request with step-by-step reasoning.

AutoPR requires zero dedicated server infrastructure—executing entirely within GitHub's secure virtual environments using your OpenAI or Anthropic API key.

By automating bug fixes, documentation updates, and boilerplate generation from issue templates, AutoPR accelerates open-source repository maintenance and team development velocity.`,
    useCases: [
      {
        title: "Issue-to-Pull-Request Automation",
        description: "Automatically convert labeled GitHub issues into complete, review-ready pull requests with automated diffs.",
        badge: "GitHub Actions"
      },
      {
        title: "Automated Documentation Updates",
        description: "Generate documentation syncs and README updates from codebase changes and issue discussions.",
        badge: "Documentation"
      },
      {
        title: "Boilerplate Scaffolding in CI",
        description: "Scaffold boilerplate routes, controllers, and models automatically when feature request issues are filed.",
        badge: "Scaffolding"
      },
      {
        title: "Zero-Infrastructure Developer Assistance",
        description: "Deploy autonomous PR generation across any GitHub repository with a single YAML workflow configuration.",
        badge: "CI/CD"
      }
    ]
  },
  "paperqa": {
    longDescription: `**PaperQA** is an open-source scientific evidence synthesis agent developed by FutureHouse to extract, evaluate, and cite factual conclusions from complex academic literature.

Unlike basic RAG implementations, PaperQA uses a **Multi-Stage Evidence Extraction Pipeline**. When provided with hundreds of full-text scientific PDFs, it parses mathematical equations and tables, identifies high-relevance paragraphs, assigns evidence quality scores, and generates cohesive synthesis answers where every claim is strictly anchored to a specific journal citation.

PaperQA is designed to eliminate hallucination in high-stakes biomedical and technical domains. It explicitly indicates when evidence is insufficient or contradictory rather than generating fabricated conclusions.

Widely utilized by academic researchers, pharmaceutical labs, and clinical teams, PaperQA accelerates systematic literature reviews and cross-disciplinary meta-analyses.`,
    useCases: [
      {
        title: "Systematic Academic Literature Reviews",
        description: "Synthesize hundreds of full-text scientific papers into comprehensive, fact-checked literature reviews with formal citations.",
        badge: "Literature Review"
      },
      {
        title: "Biomedical & Clinical Evidence Extraction",
        description: "Extract specific clinical trial outcomes, dosages, and contraindications backed by peer-reviewed paper references.",
        badge: "Biomedical"
      },
      {
        title: "Cross-Disciplinary Prior Art Discovery",
        description: "Identify foundational equations, methodologies, and prior discoveries across physics, chemistry, and biology journals.",
        badge: "Prior Art"
      },
      {
        title: "Academic Grant & Proposal Drafting",
        description: "Retrieve foundational evidence and compile bibliography references for scientific grant proposals.",
        badge: "Grant Writing"
      }
    ]
  },
  "chemcrow": {
    longDescription: `**ChemCrow** is an open-source AI agent designed for chemistry and drug discovery developed by the Andrew White Lab.

ChemCrow augments large language models with **18+ Specialized Chemistry Tools**—including RDKit molecular analysis, chemical reaction planners, literature searchers, safety predictors, and database connectors (PubChem, ChemSpace).

Given an organic target molecule, ChemCrow plans complete multi-step chemical synthesis pathways, validates safety hazards (flammability, explosive potential, toxicity), computes molecular properties, and outputs validated lab protocols.

Demonstrating the power of tool-augmented AI agents in the physical sciences, ChemCrow bridges computational chemistry with automated wet-lab robotic synthesis platforms.`,
    useCases: [
      {
        title: "Multi-Step Organic Synthesis Planning",
        description: "Plan retrosynthetic pathways and step-by-step chemical synthesis routes for target drug molecules.",
        badge: "Synthesis"
      },
      {
        title: "Chemical Safety & Hazard Screening",
        description: "Evaluate reaction precursors and intermediates for explosive, toxic, or hazardous environmental risks.",
        badge: "Safety"
      },
      {
        title: "Automated Molecular Property Analysis",
        description: "Calculate LogP, molecular weight, polar surface area, and drug-likeness parameters using RDKit.",
        badge: "Molecular Modeling"
      },
      {
        title: "Robotic Laboratory Integration",
        description: "Generate machine-executable synthesis protocols to control automated liquid-handling and synthesis robots.",
        badge: "Lab Automation"
      }
    ]
  },
  "openperplex": {
    longDescription: `**OpenPerplex** is an open-source conversational AI search and research engine built as a transparent, self-hostable alternative to Perplexity AI.

OpenPerplex combines real-time search backends (SearXNG, Google) with intelligent document scraping and LLM synthesis. When a user poses a query, the agent performs multi-query search expansions, scrapes top source documents, filters noise, and compiles a comprehensive markdown answer with clickable footnote citations.

With support for customizable deep-research modes, multiple language model providers (Groq, OpenAI, Anthropic), and high-throughput REST APIs, OpenPerplex enables privacy-conscious teams to deploy private enterprise search bots with zero data telemetry.`,
    useCases: [
      {
        title: "Real-Time Fact-Checked Research",
        description: "Generate structured markdown research briefs on current events and technical topics anchored with live web citations.",
        badge: "Live Search"
      },
      {
        title: "Private Self-Hosted Search Engines",
        description: "Deploy internal enterprise search portals without sending search queries or telemetry to commercial aggregators.",
        badge: "Privacy"
      },
      {
        title: "Market Intelligence & Competitor Tracking",
        description: "Monitor real-time product launches, pricing changes, and regulatory filings across industry portals.",
        badge: "Market Intel"
      },
      {
        title: "Automated News Digest Synthesis",
        description: "Compile and summarize daily sector-specific news feeds into concise executive briefings.",
        badge: "News Digest"
      }
    ]
  },
  "vanna": {
    longDescription: `**Vanna.ai** is an open-source Python RAG framework that enables high-accuracy SQL generation, database chat, and automated data visualization across enterprise data warehouses.

Vanna uses a **Retrieval-Augmented Text-to-SQL Architecture**. By indexing database schemas, DDL statements, documentation, and verified SQL query pairs into a vector database (Chroma, Pinecone, Qdrant), Vanna retrieves the exact table context required to generate accurate, dialect-specific SQL queries (Postgres, Snowflake, BigQuery, MySQL, DuckDB).

Vanna continuously learns from user interactions: when a user approves or corrects a generated query, Vanna stores the validated pair into its knowledge store, improving future query precision.

With native Streamlit, Slack bot, and FastAPI integrations, Vanna allows organizations to democratize data analytics for non-technical stakeholders safely and reliably.`,
    useCases: [
      {
        title: "Self-Service Conversational BI",
        description: "Empower non-technical stakeholders to query complex data warehouses in plain English without writing SQL.",
        badge: "Text-to-SQL"
      },
      {
        title: "Automated Chart & Dashboard Generation",
        description: "Automatically execute generated SQL queries and render interactive Plotly visualizations and KPIs.",
        badge: "Data Viz"
      },
      {
        title: "Self-Learning Query Store",
        description: "Improve SQL generation accuracy over time by learning from approved business queries and human feedback.",
        badge: "Self-Learning"
      },
      {
        title: "Slack & Microsoft Teams Data Bots",
        description: "Deploy conversational data analysts into company chat channels to answer operational metrics questions instantly.",
        badge: "Chatbot"
      }
    ]
  },
  "wrenai": {
    longDescription: `**WrenAI** is an open-source AI agent for SQL generation and business intelligence built by Canner.

WrenAI incorporates a **Semantic Modeling Engine (Wren Engine)** that sits between relational databases and language models. By defining business calculation logic, table relationships, and KPI definitions in the semantic layer, WrenAI prevents the hallucinations that typically plague raw LLM SQL generation.

WrenAI supports modern data stacks including PostgreSQL, MySQL, BigQuery, Snowflake, and DuckDB. It provides interactive chart authoring, query validation, and human-in-the-loop adjustments through an intuitive web interface.

By standardizing domain definitions, WrenAI allows enterprise analytics teams to deliver trustworthy conversational BI across diverse data sources.`,
    useCases: [
      {
        title: "Semantic-First SQL Generation",
        description: "Generate SQL queries governed by organizational semantic models and verified business metric formulas.",
        badge: "Semantic Modeling"
      },
      {
        title: "Executive Metric Inquiries",
        description: "Ask complex multi-table analytical questions and receive verified charts, breakdowns, and trend analyses.",
        badge: "Analytics"
      },
      {
        title: "Embedded BI & Analytics",
        description: "Integrate conversational data exploration into customer-facing SaaS applications via WrenAI APIs.",
        badge: "Embedded BI"
      },
      {
        title: "Data Team Workflow Acceleration",
        description: "Assist analytics engineers in authoring complex multi-stage CTEs and database aggregation queries.",
        badge: "Productivity"
      }
    ]
  },
  "db-gpt": {
    longDescription: `**DB-GPT** is an open-source AI-native data application development framework featuring multi-model orchestration, private RAG, and Service-oriented Multi-Agent (SOTA) data capabilities.

DB-GPT is architected specifically around data security and multi-agent synergy. It provides modular components for Text-to-SQL generation, data preprocessing ETL, private knowledge base retrieval, and specialized agents (ChatData, ChatDB, ChatExcel, and ChatDashboard).

With native support for running open-source local LLMs (Llama 3, Qwen, DeepSeek), DB-GPT enables financial institutions and healthcare enterprises to deploy automated data intelligence without risking proprietary data leaks.`,
    useCases: [
      {
        title: "Private Enterprise Data Chat",
        description: "Interact with proprietary SQL databases and spreadsheets securely using local, self-hosted language models.",
        badge: "Data Privacy"
      },
      {
        title: "Multi-Agent Data Pipelines",
        description: "Coordinate specialized agents for data extraction, SQL execution, anomaly detection, and report authoring.",
        badge: "Multi-Agent"
      },
      {
        title: "Automated Excel & Spreadsheet Analysis",
        description: "Upload complex multi-sheet Excel files for autonomous formula auditing, cleanup, and statistical synthesis.",
        badge: "Excel"
      },
      {
        title: "Visual Data App Scaffolding",
        description: "Build customized AI data applications and dashboards using modular low-code pipeline components.",
        badge: "App Builder"
      }
    ]
  },
  "sql-coder": {
    longDescription: `**SQLCoder** is a family of open-weights foundation models and agents developed by Defog.ai, fine-tuned exclusively for enterprise-grade Text-to-SQL generation.

Trained on curated real-world SQL datasets with complex multi-table schema joins, window functions, and aggregations, SQLCoder consistently outperforms general-purpose models (such as GPT-4) on the industry-standard sql-eval benchmark.

Available in 7B, 15B, and 34B parameter sizes, SQLCoder can be deployed locally inside enterprise VPCs using vLLM or Ollama, delivering low-latency, zero-cost, and private SQL generation across PostgreSQL, MySQL, Snowflake, and BigQuery.`,
    useCases: [
      {
        title: "Enterprise Text-to-SQL Microservices",
        description: "Deploy high-throughput, private Text-to-SQL API endpoints running locally on enterprise GPU clusters.",
        badge: "Open Weights"
      },
      {
        title: "Complex Join & Subquery Generation",
        description: "Accurately translate intricate natural language questions into performant SQL queries across 10+ table schemas.",
        badge: "Complex SQL"
      },
      {
        title: "Database Query Optimization",
        description: "Refactor slow legacy SQL queries into optimized executions with proper indexes and partition constraints.",
        badge: "Optimization"
      },
      {
        title: "Multi-Dialect SQL Translation",
        description: "Convert SQL scripts seamlessly between Postgres, MySQL, Snowflake, BigQuery, and SQLite syntaxes.",
        badge: "Dialect Sync"
      }
    ]
  },
  "kubiya": {
    longDescription: `**Kubiya** is an open-source conversational AI teammate built for DevOps, Platform Engineering, and Site Reliability Engineering (SRE) teams.

Operating inside Slack, Microsoft Teams, or command-line terminals, Kubiya interprets natural language infrastructure requests, translates them into Terraform, Kubernetes, or cloud CLI actions, executes them in sandboxed runners, and reports back in real-time.

Kubiya features robust **Enterprise RBAC and Human Approval Gates**, allowing platform engineers to define which actions require senior engineer sign-off while granting developers autonomous self-service access to staging environments and cluster diagnostics.`,
    useCases: [
      {
        title: "Self-Service Cloud Provisioning",
        description: "Allow developers to spin up ephemeral Kubernetes namespaces, RDS databases, and preview environments via Slack.",
        badge: "Platform Ops"
      },
      {
        title: "Conversational Incident Troubleshooting",
        description: "Ask Kubiya to diagnose crashing pods, inspect deployment logs, and suggest remediation steps in plain English.",
        badge: "Incident Response"
      },
      {
        title: "Just-In-Time (JIT) Access Delegation",
        description: "Grant temporary, auditable cloud permissions with automated expiration and Slack approval workflows.",
        badge: "IAM & Access"
      },
      {
        title: "Automated Cluster Maintenance",
        description: "Schedule recurring node cleanup, certificate renewals, and cost optimization audits autonomously.",
        badge: "Cluster Ops"
      }
    ]
  },
  "localstack-ai": {
    longDescription: `**LocalStack AI** is an intelligent cloud emulation agent that enables developers to build, test, and debug AWS cloud architectures completely offline on local machines.

LocalStack AI integrates deep knowledge of AWS APIs, Terraform configurations, and CloudFormation schemas with a local Docker-based emulator supporting over 100+ AWS services (S3, Lambda, DynamoDB, SQS, IAM, ECS, API Gateway).

By inspecting Infrastructure-as-Code (IaC) templates and local runtime behavior, LocalStack AI diagnoses IAM permission mismatches, networking bugs, and misconfigured Lambda triggers before any code is pushed to production cloud environments.`,
    useCases: [
      {
        title: "Offline Cloud Architecture Testing",
        description: "Develop, execute, and test complete AWS serverless stacks locally without internet connectivity or cloud costs.",
        badge: "Local AWS"
      },
      {
        title: "Automated IaC Error Detection",
        description: "Identify misconfigured IAM policies, security group blocks, and resource references before running terraform apply.",
        badge: "IaC Verification"
      },
      {
        title: "Fast CI/CD Cloud Integration Tests",
        description: "Run end-to-end cloud integration test suites locally inside CI runners without provisioning live AWS resources.",
        badge: "CI Testing"
      },
      {
        title: "Chaos & Resilience Simulation",
        description: "Simulate cloud outages, API rate limits, and latency spikes locally to validate application fault tolerance.",
        badge: "Chaos Testing"
      }
    ]
  },
  "terrascan": {
    longDescription: `**Terrascan** is an open-source static code analysis and security compliance agent for Infrastructure as Code (IaC) developed by Tenable.

Terrascan leverages over **500+ Open Policy Agent (OPA) Rego Policies** to scan Terraform, Kubernetes manifests, Helm charts, Dockerfiles, and CloudFormation templates. It detects security misconfigurations, privilege escalations, unencrypted storage volumes, and compliance violations before cloud provisioning occurs.

With seamless integrations for Git pre-commit hooks, CI/CD pipelines, and Kubernetes admission controllers, Terrascan enables security teams to enforce compliance standards (CIS Benchmark, NIST, SOC2, HIPAA) across all development workflows.`,
    useCases: [
      {
        title: "Pre-Deployment Cloud Security Auditing",
        description: "Detect exposed S3 buckets, open security groups, and root container privileges in Terraform and Kubernetes code.",
        badge: "Cloud Security"
      },
      {
        title: "Continuous Compliance Policy Enforcement",
        description: "Validate infrastructure manifests against CIS Benchmarks, SOC2, HIPAA, and custom enterprise security rules.",
        badge: "Compliance"
      },
      {
        title: "Automated Pull Request Security Gating",
        description: "Block merging of pull requests introducing critical infrastructure vulnerabilities in CI/CD pipelines.",
        badge: "CI/CD Gate"
      },
      {
        title: "Kubernetes Admission Control",
        description: "Enforce security policies at cluster admission to prevent deployment of non-compliant container workloads.",
        badge: "Kubernetes"
      }
    ]
  },
  "devops-gpt": {
    longDescription: `**DevOps-GPT** is an open-source AI agent framework that combines software development with automated DevOps and deployment pipeline execution.

By breaking software requirements into distinct developmental milestones, DevOps-GPT coordinates specialized agent personas (Developer, QA Engineer, DevOps Specialist) to write source code, containerize applications with optimized Dockerfiles, and generate deployment scripts.

DevOps-GPT bridges the gap between raw code generation and operational deployment, delivering turnkey applications complete with CI/CD integration configurations.`,
    useCases: [
      {
        title: "Autonomous Service Scaffolding & Containerization",
        description: "Convert requirement stories into functioning code complete with multi-stage Dockerfiles and health checks.",
        badge: "Containerization"
      },
      {
        title: "Automated CI/CD Workflow Generation",
        description: "Generate GitHub Actions and GitLab CI pipeline definitions tailored to application tech stacks.",
        badge: "CI/CD"
      },
      {
        title: "Multi-Agent DevOps Collaboration",
        description: "Simulate collaborative interactions between software developer, tester, and SRE agents during build cycles.",
        badge: "Multi-Agent"
      },
      {
        title: "Deployment Script Optimization",
        description: "Generate and validate Kubernetes deployment manifests and Helm charts from application source code.",
        badge: "Deployment"
      }
    ]
  },
  "garak": {
    longDescription: `**Garak** is an open-source generative AI vulnerability scanner and automated red-teaming agent designed to probe language models and agentic workflows for security flaws.

Operating like Nmap or Nessus for LLMs, Garak runs over **100+ Automated Vulnerability Probes**—including direct prompt injections, DAN jailbreaks, system prompt extraction, training data leakage, toxic content generation, and hallucinatory fact fabrication.

Garak supports models across Hugging Face, OpenAI, Anthropic, Ollama, and Replicate. It outputs comprehensive security audit reports in HTML and SARIF formats, enabling cybersecurity and DevSecOps teams to gate production model deployments.`,
    useCases: [
      {
        title: "Pre-Deployment LLM Security Audits",
        description: "Probe candidate language models for safety alignment and vulnerability resilience prior to production launch.",
        badge: "Model Auditing"
      },
      {
        title: "Automated Jailbreak & Prompt Injection Testing",
        description: "Subject conversational systems to thousands of adversarial prompt injection variants and jailbreak exploits.",
        badge: "Red Teaming"
      },
      {
        title: "System Prompt Extraction Detection",
        description: "Verify that proprietary agent instructions and API keys cannot be extracted via adversarial conversational manipulation.",
        badge: "Data Protection"
      },
      {
        title: "Continuous CI/CD Security Gating",
        description: "Automate model vulnerability testing within continuous integration pipelines to prevent security regressions.",
        badge: "CI/CD Security"
      }
    ]
  },
  "pyrit": {
    longDescription: `**PyRIT** (Python Risk Identification Tool) is an open-source enterprise AI red-teaming framework created by the Microsoft AI Red Team.

PyRIT automates the discovery of security, safety, and privacy risks across generative AI systems. By orchestrating multi-turn dynamic attack strategies with autonomous scoring agents, PyRIT evaluates how AI copilots respond to multi-step adversarial persuasion, malware generation prompts, and data exfiltration attempts.

Built for enterprise compliance, PyRIT provides standardized vulnerability taxonomies, memory persistence, and automated risk scoring matrices aligned with global AI safety regulations.`,
    useCases: [
      {
        title: "Autonomous Enterprise Red Teaming",
        description: "Simulate skilled human red teamers probing enterprise copilots with multi-turn persuasion and evasion tactics.",
        badge: "Enterprise AI"
      },
      {
        title: "Cross-Domain Safety Benchmarking",
        description: "Score model adherence to organizational safety policies across hate speech, cyberattacks, and privacy guidelines.",
        badge: "Benchmarking"
      },
      {
        title: "Adversarial Strategy Evaluation",
        description: "Test defensive prompt filters and guardrail classifiers against dynamically evolving adversarial attack vectors.",
        badge: "Guardrails"
      },
      {
        title: "Regulatory Compliance Reporting",
        description: "Generate structured risk identification telemetry suitable for enterprise compliance audits and board reporting.",
        badge: "Compliance"
      }
    ]
  },
  "vigil": {
    longDescription: `**Vigil** is an open-source prompt injection detection scanner and real-time guardrail agent engineered to protect AI pipelines from untrusted inputs.

Vigil implements a **Defense-in-Depth Inspection Pipeline** combining YARA signature matching, vector semantic similarity, heuristic rule sets, and transformer-based prompt injection classifiers.

By scanning inputs before they reach language models and monitoring outputs for canary token leakage, Vigil delivers ultra-low-latency protection against jailbreaks, indirect prompt injections, and data exfiltration in production AI applications.`,
    useCases: [
      {
        title: "Real-Time Input Guardrailing",
        description: "Inspect and block adversarial prompt injection attempts before they reach downstream LLMs and multi-agent systems.",
        badge: "Guardrail"
      },
      {
        title: "Indirect Prompt Injection Defense",
        description: "Sanitize third-party web content, emails, and PDFs before ingesting them into RAG and autonomous agent pipelines.",
        badge: "RAG Security"
      },
      {
        title: "Canary Token Leakage Monitoring",
        description: "Inject invisible canary tokens into system instructions to detect unauthorized prompt exfiltration in real-time.",
        badge: "Canary Detection"
      },
      {
        title: "API Gateway Security Middleware",
        description: "Deploy Vigil as a high-throughput security proxy protecting customer-facing LLM endpoints from abuse.",
        badge: "API Gateway"
      }
    ]
  },
  "typebot": {
    longDescription: `**Typebot** is an open-source conversational app builder and AI customer engagement agent that transforms traditional static forms into interactive chat experiences.

With Typebot's visual block canvas, marketing and support teams can build conversational flows that collect customer data, qualify leads, answer product questions using LLM nodes, and trigger webhook automations across CRMs, Slack, and email platforms.

Typebot offers high-speed web embedding (via React, Web Components, or iframe), end-to-end self-hosting capabilities, and detailed funnel analytics to maximize customer conversion rates.`,
    useCases: [
      {
        title: "Conversational Inbound Lead Capture",
        description: "Replace static web forms with engaging, personalized chat widgets that capture and qualify sales leads.",
        badge: "Lead Gen"
      },
      {
        title: "Automated Customer Support Triage",
        description: "Answer common user queries conversantly and seamlessly route complex support tickets to human agents.",
        badge: "Support Triage"
      },
      {
        title: "Interactive User Onboarding & Surveys",
        description: "Guide newly registered SaaS users through personalized onboarding surveys with high completion rates.",
        badge: "Onboarding"
      },
      {
        title: "Multi-Platform CRM Synchronization",
        description: "Sync conversational inputs directly to HubSpot, Notion, Google Sheets, and PostgreSQL in real-time.",
        badge: "Integrations"
      }
    ]
  },
  "livekit-agent": {
    longDescription: `**LiveKit Agents** is an open-source framework designed for building ultra-low-latency real-time voice, video, and multimodal AI agents over WebRTC.

LiveKit Agents coordinates Speech-to-Text (STT), Large Language Models (LLMs), and Text-to-Speech (TTS) pipelines into an integrated event-driven system. It features sub-second response latency (<500ms), adaptive Voice Activity Detection (VAD), intelligent interruption handling, and computer vision input streaming.

Whether creating automated voice call center agents, real-time video tutors, or hands-free in-app copilots, LiveKit Agents provides the enterprise infrastructure to deploy multimodal voice assistants at scale.`,
    useCases: [
      {
        title: "Sub-Second Conversational Voice Bots",
        description: "Deploy ultra-fast voice assistants capable of natural turn-taking and graceful interruption handling.",
        badge: "Voice Agent"
      },
      {
        title: "Multimodal Video Tutors & Support",
        description: "Build interactive agents that observe live video feeds, analyze user screens, and guide users conversationally.",
        badge: "Multimodal Video"
      },
      {
        title: "Telephony & Call Center Automation",
        description: "Connect voice agents directly to standard telephone lines via SIP trunking for inbound and outbound support calls.",
        badge: "Telephony"
      },
      {
        title: "Hands-Free Mobile & Desktop Copilots",
        description: "Embed real-time voice interaction directly into iOS, Android, and web applications via WebRTC SDKs.",
        badge: "In-App Voice"
      }
    ]
  },
  "vocode": {
    longDescription: `**Vocode** is an open-source framework for building voice-based AI agents that can hold real-time phone calls, web chats, and Zoom meetings.

Vocode abstracts the complexities of real-time audio streaming, speech transcription, conversation state management, and telephony protocols (Twilio, Vonage). It provides modular pipelines for integrating leading speech synthesizers (ElevenLabs, Cartesia, Azure) and language models.

Developers use Vocode to deploy automated phone calling systems for appointment scheduling, patient check-ins, customer satisfaction surveys, and sales qualification.`,
    useCases: [
      {
        title: "Outbound Automated Phone Outreach",
        description: "Place automated phone calls to schedule appointments, confirm deliveries, and follow up with leads.",
        badge: "Outbound Calling"
      },
      {
        title: "Inbound 24/7 Phone Support",
        description: "Answer incoming support telephone calls, resolve customer queries, and transfer callers when necessary.",
        badge: "Inbound Support"
      },
      {
        title: "Real-Time Meeting Voice Assistants",
        description: "Deploy voice agents that join Zoom or Google Meet sessions to take notes and answer live participant questions.",
        badge: "Meeting Copilot"
      },
      {
        title: "Voice-Driven Form Completion",
        description: "Conduct conversational phone interviews to collect structured data and update backend databases.",
        badge: "Data Collection"
      }
    ]
  },
  "papercups": {
    longDescription: `**Papercups** is an open-source customer messaging platform and AI support copilot engineered as a self-hostable alternative to Intercom and Drift.

Papercups provides customizable React live chat widgets, two-way Slack synchronization (allowing support agents to reply to customer inquiries directly from Slack channels), email inbox management, and automated AI response drafting.

With complete self-hosting support via Docker, Papercups ensures enterprise customer conversation data remains private and compliant with data sovereignty laws.`,
    useCases: [
      {
        title: "Self-Hosted Customer Live Chat",
        description: "Embed lightweight, privacy-compliant live chat widgets into web and mobile applications.",
        badge: "Live Chat"
      },
      {
        title: "Slack-Connected Support Inboxes",
        description: "Empower engineering and support teams to reply to customer chats directly inside designated Slack channels.",
        badge: "Slack Sync"
      },
      {
        title: "AI-Suggested Support Replies",
        description: "Automatically draft proposed response suggestions for human agents based on past resolved tickets.",
        badge: "AI Copilot"
      },
      {
        title: "Multi-Channel Customer History",
        description: "Consolidate customer email threads and live chat histories into a unified contact timeline.",
        badge: "Omnichannel"
      }
    ]
  },
  "fabric": {
    longDescription: `**Fabric** is an open-source modular framework created by Daniel Miessler designed to augment human productivity using AI through standardized, reusable prompt patterns.

Rooted in the **Unix Philosophy**, Fabric allows users to pipe text, terminal diffs, YouTube transcripts, and markdown directly into specialized AI patterns straight from the command line (\`pbpaste | fabric -p extract_wisdom\`).

Fabric includes over **100+ Curated Patterns**—such as extracting key wisdom from lectures, writing essays, creating threat models, analyzing code changes, and summarizing research papers across OpenAI, Anthropic, Ollama, and Groq providers.`,
    useCases: [
      {
        title: "Terminal-First Knowledge Distillation",
        description: "Pipe long articles, YouTube video transcripts, and podcast audio into Fabric to extract actionable insights and wisdom.",
        badge: "CLI Augmentation"
      },
      {
        title: "Automated Content Repurposing",
        description: "Transform rough voice notes and stream-of-consciousness drafts into structured essays, documentation, or tweets.",
        badge: "Content Creation"
      },
      {
        title: "Developer Diff & Code Analysis",
        description: "Pipe git diffs directly into Fabric patterns to generate clean release notes and code review critiques.",
        badge: "Dev Productivity"
      },
      {
        title: "Cybersecurity Threat Modeling",
        description: "Run architecture descriptions through curated cybersecurity patterns to identify attack surfaces and mitigations.",
        badge: "Threat Modeling"
      }
    ]
  },
  "gpt-engineer": {
    longDescription: `**GPT-Engineer** is an open-source autonomous software engineering agent that transforms natural language project prompts into complete, multi-file codebases.

GPT-Engineer's signature capability is its **Clarification Interview Loop**. Before writing code, the agent identifies ambiguities in the project description and asks clarifying questions, ensuring requirements and design choices are fully aligned.

Once clarified, GPT-Engineer generates the entire directory structure, source code files, setup scripts, and dependency manifests, enabling developers to build working prototypes in minutes.`,
    useCases: [
      {
        title: "Zero-to-One Full-Stack Scaffolding",
        description: "Scaffold complete, runnable web applications with frontend components, backend APIs, and setup scripts from scratch.",
        badge: "App Scaffolding"
      },
      {
        title: "Requirement Clarification & Alignment",
        description: "Interactively resolve underspecified software requirements through structured Q&A before writing code.",
        badge: "Requirements"
      },
      {
        title: "Rapid Proof-of-Concept Prototyping",
        description: "Validate new software product concepts by generating functioning MVPs in minutes.",
        badge: "Prototyping"
      },
      {
        title: "Boilerplate & Test Generation",
        description: "Generate unit test suites, configuration templates, and API scaffolding for existing projects.",
        badge: "Test Generation"
      }
    ]
  },
  "khoj": {
    longDescription: `**Khoj** is an open-source personal AI second brain and desktop assistant that indexes your markdown notes, PDFs, Obsidian vaults, Emacs org-mode files, and GitHub repositories.

Designed with an **Offline-First, Privacy-Centric Architecture**, Khoj allows users to search, synthesize, and converse with their accumulated personal knowledge using local models (via Ollama) without internet connectivity or data telemetry.

Khoj features native integrations with Obsidian, Emacs, desktop widgets, and WhatsApp, empowering individuals to query their personal thoughts, journal entries, and research notes seamlessly.`,
    useCases: [
      {
        title: "Personal Knowledge Base Q&A",
        description: "Query years of accumulated personal markdown notes, journal entries, and PDFs in conversational natural language.",
        badge: "Second Brain"
      },
      {
        title: "Obsidian & Emacs Integration",
        description: "Embed conversational AI search and synthesis directly inside Obsidian note vaults and Emacs org-mode buffers.",
        badge: "Note Copilot"
      },
      {
        title: "Offline Local AI Assistant",
        description: "Run private, offline document search and text generation using locally hosted models on personal hardware.",
        badge: "Local AI"
      },
      {
        title: "Internet-Assisted Note Synthesis",
        description: "Blend local personal notes with live web research to draft structured essays and study guides.",
        badge: "Research"
      }
    ]
  },
  "quivr": {
    longDescription: `**Quivr** (Your GenAI Second Brain) is an open-source personal AI knowledge assistant that allows users to dump documents, presentations, spreadsheets, audio files, and code into organized "Brains" and converse with them in natural language.

Built on **Supabase pgvector and Next.js**, Quivr enables rapid document ingestion, semantic chunking, and low-latency retrieval. Users can isolate knowledge bases for different projects, share Brains with team members, and toggle between commercial (GPT-4, Claude) and local LLMs.`,
    useCases: [
      {
        title: "Project-Specific Knowledge Brains",
        description: "Isolate client contracts, research docs, and project assets into dedicated, shareable knowledge bases.",
        badge: "Knowledge Isolation"
      },
      {
        title: "Multi-Format Enterprise Ingestion",
        description: "Upload PDFs, PowerPoint presentations, CSVs, and audio files for unified conversational search.",
        badge: "Document Ingestion"
      },
      {
        title: "Team Knowledge Base Collaboration",
        description: "Share indexed organizational Brains across cross-functional teams with role-based access permissions.",
        badge: "Team Collaboration"
      },
      {
        title: "Conversational Document Synthesis",
        description: "Extract executive summaries, action items, and data tables from complex multi-page PDF reports.",
        badge: "Synthesis"
      }
    ]
  },
  "comfyui": {
    longDescription: `**ComfyUI** is the industry-standard node-based visual orchestration engine and backend runtime for generative image and video diffusion models (Stable Diffusion, SDXL, Flux, AnimateDiff).

ComfyUI breaks diffusion pipelines into modular graph nodes (Clip Text Encode, KSampler, VAE Decode, LoRA Loader, ControlNet). This architecture enables granular control over latent noise, prompt weightings, and model checkpoints with maximum VRAM efficiency.

With headless REST APIs, WebSocket streaming, and a vast ecosystem of community nodes, ComfyUI powers both experimental generative workflows and commercial AI media rendering backends.`,
    useCases: [
      {
        title: "Node-Based Visual Asset Generation",
        description: "Construct modular, reusable visual generation workflows combining multiple checkpoints, LoRAs, and ControlNets.",
        badge: "Diffusion Engine"
      },
      {
        title: "AI Video Generation & Animation",
        description: "Animate static images and produce high-resolution AI video sequences using AnimateDiff and video diffusion nodes.",
        badge: "Video Synthesis"
      },
      {
        title: "Precision Character & Style Consistency",
        description: "Enforce character face consistency and artistic styles across complex scenes using IP-Adapter and ControlNet.",
        badge: "Consistency"
      },
      {
        title: "Headless Production Rendering APIs",
        description: "Deploy ComfyUI as a scalable backend rendering engine for commercial web and mobile creative applications.",
        badge: "API Rendering"
      }
    ]
  },
  "whisperx": {
    longDescription: `**WhisperX** is an open-source speech recognition agent that supercharges OpenAI's Whisper with word-level phonetic forced alignment, speaker diarization (identifying who spoke when), and batch inference acceleration via CTranslate2.

Operating at up to **70x Real-Time Speed**, WhisperX processes hours of multi-speaker audio in minutes, generating word-accurate timestamped transcripts and speaker turn labels for video subtitles, podcast indexing, and meeting records.`,
    useCases: [
      {
        title: "Word-Accurate Animated Video Subtitling",
        description: "Generate word-level timestamped transcripts (.srt, .vtt, .json) for animated subtitles in video editors.",
        badge: "Subtitling"
      },
      {
        title: "Multi-Speaker Meeting Diarization",
        description: "Transcribe multi-person conference calls with clear speaker identification and turn-taking segmentation.",
        badge: "Diarization"
      },
      {
        title: "High-Throughput Audio Batch Transcription",
        description: "Transcribe large audio archives at up to 70x real-time speed using CTranslate2 and VAD preprocessing.",
        badge: "Batch Processing"
      },
      {
        title: "Dataset Preprocessing for TTS Training",
        description: "Align long-form voice recordings to clean text transcriptions for voice cloning and TTS model training.",
        badge: "ML Preprocessing"
      }
    ]
  },
  "bark": {
    longDescription: `**Bark** is an open-source transformer-based text-to-audio model and agent developed by Suno capable of generating realistic human speech, music, and background ambient sounds.

Unlike traditional phonetic text-to-speech systems, Bark is a **Generative Audio Transformer** that produces speech with natural human nuances—including laughter, sighs, hesitations, throat clearing, and emotional cadence directly from text prompts.

Supporting over 13+ languages and simple musical melodies, Bark offers unparalleled vocal expression for character audio, podcast pilots, and creative audio generation.`,
    useCases: [
      {
        title: "Expressive Character Voiceovers",
        description: "Generate emotionally nuanced character voices with realistic sighs, laughs, and cadence for games and audiobooks.",
        badge: "Voice Synthesis"
      },
      {
        title: "AI-Generated Podcast Pilots",
        description: "Synthesize realistic two-person conversational podcasts featuring natural human hesitations and interjections.",
        badge: "Podcasting"
      },
      {
        title: "Multilingual Voice Generation",
        description: "Generate natural-sounding voiceovers across 13+ languages from written text prompts.",
        badge: "Multilingual"
      },
      {
        title: "Ambient Sound & Musical Melodies",
        description: "Generate background soundscapes, simple musical riffs, and vocal melodies directly from text.",
        badge: "Creative Audio"
      }
    ]
  },
  "mentat": {
    longDescription: `**Mentat** is an open-source command-line AI coding assistant that can read, understand, and coordinate edits across entire codebases directly from your shell.

Unlike traditional autocomplete plugins, Mentat maintains a mental model of your project architecture. It applies unified multi-file diffs in real time, integrates deeply with git version control, and evaluates compile and test feedback directly in the terminal.

Equipped with token budget management and AST-based context inclusion, Mentat provides professional developers with a rapid terminal pair programmer that makes multi-file changes reliably.`,
    useCases: [
      {
        title: "Terminal-Driven Feature Development",
        description: "Build complete multi-file features from natural language instructions without leaving the shell.",
        badge: "CLI"
      },
      {
        title: "Large-Scale Architecture Refactoring",
        description: "Rename interfaces, update module imports, and apply breaking changes across dozens of files.",
        badge: "Refactoring"
      },
      {
        title: "Interactive Codebase Auditing",
        description: "Ask questions about data flows, configurations, and internal APIs in complex unfamiliar repositories.",
        badge: "Code Q&A"
      },
      {
        title: "Automated Git Diff Application",
        description: "Review and selectively accept unified diff blocks before committing changes to Git.",
        badge: "Git Flow"
      }
    ]
  },
  "codebuff": {
    longDescription: `**Codebuff** is an open-source autonomous terminal coding agent designed to turn natural language feature specifications into production-ready git commits.

Codebuff indexes full repository structures, edits multiple source files simultaneously, and executes local test suites autonomously in a continuous self-healing loop until all assertions pass.

With interactive diff previews, branch isolation, and multi-model routing (Claude 3.7 Sonnet, OpenAI o3), Codebuff delivers high developer velocity directly in the terminal.`,
    useCases: [
      {
        title: "Autonomous Feature Delivery",
        description: "Write full-stack features and API endpoints from high-level specifications directly from the shell.",
        badge: "Full-Stack"
      },
      {
        title: "Automated Test-Driven Bug Fixing",
        description: "Inspect failing test traces, identify root causes in source code, and iterate until test suites pass.",
        badge: "TDD"
      },
      {
        title: "Rapid Automation Scripting",
        description: "Build and verify administrative shell scripts, data parsers, and cron jobs interactively.",
        badge: "Scripting"
      },
      {
        title: "Multi-File Dependency Updates",
        description: "Migrate deprecated API calls and library methods across entire project directories.",
        badge: "Modernization"
      }
    ]
  },
  "phidata": {
    longDescription: `**Phidata** (now Agno) is a high-performance open-source framework for building autonomous multi-agent systems with multimodal reasoning, persistent memory, and structured database tool calling.

Designed for production speed and developer ergonomics, Phidata eliminates heavy abstraction layers. It provides first-class support for multimodal inputs (audio, video, vision, PDFs), semantic session memory backed by PostgreSQL/PgVector, and structured output validation with Pydantic.

Phidata is widely used to deploy multi-agent research teams, financial data analysis bots, and high-throughput agent API services in FastAPI.`,
    useCases: [
      {
        title: "Multimodal Data & Financial Analysis",
        description: "Query relational SQL databases, analyze charts visually, and generate executive financial briefs in real time.",
        badge: "Financial AI"
      },
      {
        title: "Autonomous Multi-Agent Research Swarms",
        description: "Coordinate web searcher, document reader, and technical writer agents with shared persistent memory.",
        badge: "Multi-Agent"
      },
      {
        title: "High-Throughput FastAPI Agent Gateways",
        description: "Deploy production-ready multi-agent API endpoints with sub-second response latencies.",
        badge: "FastAPI"
      },
      {
        title: "Persistent Conversational Memory",
        description: "Maintain long-term user preferences, conversation histories, and vector embeddings in PostgreSQL.",
        badge: "Memory"
      }
    ]
  },
  "agentverse": {
    longDescription: `**AgentVerse** is an open-source framework developed by OpenBMB and Tsinghua University designed to simulate large societies of autonomous agents and coordinate collaborative problem solving.

AgentVerse features two distinct operating modes: **Task Solving Mode** (where specialized agents debate, review, and execute complex workflows) and **Social Simulation Mode** (where autonomous agents interact dynamically inside virtual environments).

With modular primitives for perception, memory, planning, and communication, AgentVerse is a foundational framework for studying collective AI intelligence and multi-agent coordination.`,
    useCases: [
      {
        title: "Collaborative Problem Solving & Debates",
        description: "Assemble multi-agent committees that deliberate, critique hypotheses, and formulate robust solutions.",
        badge: "Deliberation"
      },
      {
        title: "Emergent Social Behavior Simulation",
        description: "Simulate social, economic, and organizational interactions across populations of autonomous language agents.",
        badge: "Simulation"
      },
      {
        title: "Multi-Agent Software Design Audits",
        description: "Simulate architecture review boards evaluating software designs from security and performance viewpoints.",
        badge: "Architecture"
      },
      {
        title: "Synthetic Data & Dialogue Generation",
        description: "Generate multi-party conversational datasets for LLM fine-tuning and evaluation benchmarks.",
        badge: "Data Synthesis"
      }
    ]
  },
  "agency-swarm": {
    longDescription: `**Agency Swarm** is an open-source multi-agent orchestration framework built on top of the OpenAI Assistants API.

Agency Swarm allows developers to organize autonomous agents into formal **Agency Org Charts** (CEO, Marketing, Developer, QA). Agents communicate through defined directional channels, invoke typed Pydantic tools, and share conversational context seamlessly.

Built on native OpenAI Assistants primitives (Threads, Runs, Vector Stores), Agency Swarm provides an enterprise-ready blueprint for automating digital agencies and business operations.`,
    useCases: [
      {
        title: "Autonomous Digital Agency Operations",
        description: "Automate inbound lead qualification, social content authoring, and customer reporting across agent teams.",
        badge: "Agency Ops"
      },
      {
        title: "Hierarchical Multi-Agent Triage",
        description: "Route user requests through a central CEO agent down to specialized technical worker agents.",
        badge: "Hierarchy"
      },
      {
        title: "Typed Tool Creation with Pydantic",
        description: "Define validated Python tools and API connectors with automatic JSON schema generation.",
        badge: "Tooling"
      },
      {
        title: "Stateful Thread Collaboration",
        description: "Leverage OpenAI Assistants API threads for persistent multi-turn conversational memory.",
        badge: "Persistence"
      }
    ]
  },
  "gpteam": {
    longDescription: `**GPTeam** is an open-source collaborative multi-agent execution framework that delivers complex projects through cooperative agent personas.

In GPTeam, agents are endowed with distinct personalities, memories, and domain skill sets. When assigned an objective, agents collaborate in shared communication channels, divide tasks into sub-milestones, deliberate on optimal approaches, and execute actions with vector memory search.`,
    useCases: [
      {
        title: "Cross-Disciplinary Brainstorming",
        description: "Coordinate collaborative brainstorming sessions among diverse domain expert personas.",
        badge: "Ideation"
      },
      {
        title: "Collaborative Editorial Pipelines",
        description: "Simulate research, initial drafting, and editorial review loops across specialized writer agents.",
        badge: "Content"
      },
      {
        title: "Team Dynamics & Delegation Research",
        description: "Analyze coordination efficiency and emergent leadership structures in autonomous agent teams.",
        badge: "Research"
      },
      {
        title: "Autonomous Project Decomposition",
        description: "Break complex multi-week initiatives into actionable sub-tasks distributed across team personas.",
        badge: "Planning"
      }
    ]
  },
  "haystack": {
    longDescription: `**Haystack** is an open-source modular NLP and agent orchestration framework created by deepset for building production-grade RAG and search applications.

Built on a **Component Pipeline Architecture (Haystack 2.0)**, Haystack allows developers to assemble directed graphs combining document embedders, dense/sparse retrievers, rankers, language models, and agentic tool loops.

With enterprise connectors for Elasticsearch, OpenSearch, Qdrant, Milvus, and Pinecone, Haystack powers mission-critical search and question-answering systems across enterprise knowledge bases.`,
    useCases: [
      {
        title: "Enterprise Hybrid Search & RAG",
        description: "Combine BM25 keyword matching with dense vector embeddings for ultra-accurate document search.",
        badge: "Hybrid RAG"
      },
      {
        title: "Agentic Information Extraction",
        description: "Deploy tool-augmented agents that fetch live data, query internal indices, and extract structured JSON.",
        badge: "Extraction"
      },
      {
        title: "Multilingual Document Intelligence",
        description: "Build semantic search and question-answering pipelines across documents in over 50 languages.",
        badge: "Multilingual"
      },
      {
        title: "Extensible Modular DAG Pipelines",
        description: "Construct, visualize, and monitor custom LLM component graphs with zero vendor lock-in.",
        badge: "DAG Pipeline"
      }
    ]
  },
  "semantic-kernel": {
    longDescription: `**Semantic Kernel** is an open-source enterprise AI orchestration SDK developed by Microsoft that integrates Large Language Models with conventional programming languages (C#, Python, Java).

Semantic Kernel introduces core enterprise primitives: **Plugins** (native code or OpenAPI endpoints), **Planners** (agents that synthesize goal-driven execution plans), and **Memories** (semantic vector indexing).

Designed for enterprise governance and telemetry, Semantic Kernel enables developers to modernize existing enterprise systems with generative AI safely and reliably.`,
    useCases: [
      {
        title: "Enterprise Application AI Integration",
        description: "Embed autonomous copilots into existing .NET (C#), Python, and Java enterprise backends.",
        badge: "Enterprise SDK"
      },
      {
        title: "Dynamic Multi-Plugin Orchestration",
        description: "Use AI Planners to dynamically chain business plugins and complete transactional workflows.",
        badge: "Planners"
      },
      {
        title: "OpenAPI Standard Tool Ingestion",
        description: "Expose enterprise REST APIs as callable AI agent tools directly from OpenAPI specifications.",
        badge: "OpenAPI"
      },
      {
        title: "Enterprise Security & Observability",
        description: "Enforce enterprise telemetry, token logging, and RBAC security policies across AI calls.",
        badge: "Governance"
      }
    ]
  },
  "taskweaver": {
    longDescription: `**TaskWeaver** is an open-source code-first agent framework developed by Microsoft Research for data analytics and complex task execution.

Unlike traditional JSON tool-calling frameworks, TaskWeaver converts user requests into executable Python code snippets and runs them within a stateful process runtime. It directly manipulates complex in-memory data structures like Pandas DataFrames, NumPy arrays, and custom Python objects.

With automated debugging loops and domain plugin support, TaskWeaver delivers exceptional accuracy for data science, algorithmic problem solving, and complex system automation.`,
    useCases: [
      {
        title: "Code-First Data Science Automation",
        description: "Filter, transform, aggregate, and visualize large datasets on the fly using executable Python code.",
        badge: "Data Science"
      },
      {
        title: "Complex Mathematical Computation",
        description: "Run algorithmic optimization, statistical modeling, and simulations without JSON serialization overhead.",
        badge: "Math & Analytics"
      },
      {
        title: "Stateful Multi-Turn Analytics",
        description: "Retain data frames, intermediate variables, and plotting objects across multi-turn user conversations.",
        badge: "Stateful Runtime"
      },
      {
        title: "Self-Healing Code Execution",
        description: "Automatically inspect runtime tracebacks, self-correct generated Python code, and re-execute safely.",
        badge: "Self-Healing"
      }
    ]
  },
  "scite": {
    longDescription: `**Scite AI** is an award-winning scientific research agent that helps researchers discover and evaluate scientific literature through **Smart Citations**.

Scite indexes over **1.2 Billion Smart Citation Statements** extracted from peer-reviewed publications. It categorizes citations by sentiment—showing whether subsequent studies supported, mentioned, or contrasted the cited claim.

Researchers use Scite to fact-check scientific claims, conduct systematic literature reviews, and ensure citations in draft manuscripts are accurate and unretracted.`,
    useCases: [
      {
        title: "Scientific Claim Fact-Checking",
        description: "Verify whether specific scientific hypotheses have been supported or contrasted by subsequent research.",
        badge: "Smart Citations"
      },
      {
        title: "Systematic Bibliography Auditing",
        description: "Scan research bibliographies to flag retracted, disputed, or heavily criticized reference papers.",
        badge: "Reference Audit"
      },
      {
        title: "Evidence-Backed Academic Writing",
        description: "Find verified supporting evidence statements from peer-reviewed literature for research claims.",
        badge: "Academic Writing"
      },
      {
        title: "Citation Sentiment Analysis",
        description: "Analyze how a researcher's published work is perceived and contextualized across the global scientific community.",
        badge: "Citation Analytics"
      }
    ]
  },
  "consensus": {
    longDescription: `**Consensus** is an AI-powered academic search engine and scientific research assistant that extracts evidence-based answers from over 200 million peer-reviewed studies.

Consensus features an automated **Consensus Meter** that analyzes the degree of scientific agreement across published literature on biomedical, economic, and social questions.

With automated study snapshots (Sample Size, Methodology, Study Design) and structured literature reviews, Consensus democratizes access to verified scientific consensus.`,
    useCases: [
      {
        title: "Evidence-Based Medical & Health Inquiries",
        description: "Determine scientific consensus on clinical treatments, dietary interventions, and protocols.",
        badge: "Evidence Search"
      },
      {
        title: "Rapid Academic Literature Survey",
        description: "Survey the landscape of peer-reviewed findings on specific research questions in seconds.",
        badge: "Literature Survey"
      },
      {
        title: "Fact-Checking & Misinformation Debunking",
        description: "Cross-examine public health and technical claims against aggregated scientific research.",
        badge: "Fact-Checking"
      },
      {
        title: "Study Quality & Methodology Screening",
        description: "Evaluate sample sizes, animal vs human trials, and study designs with structured snapshot badges.",
        badge: "Methodology"
      }
    ]
  },
  "chatpdf": {
    longDescription: `**ChatPDF** is a popular conversational document research agent that enables instant semantic search, extraction, and Q&A over complex PDF documents.

ChatPDF parses academic research papers, financial filings (10-Ks, annual reports), legal contracts, and technical manuals. It provides page-level citation anchors, multi-language translation, and structured data summaries.

Widely utilized by students, legal professionals, and financial analysts, ChatPDF accelerates document comprehension without requiring manual scanning of dense multi-page texts.`,
    useCases: [
      {
        title: "Academic Paper Rapid Comprehension",
        description: "Extract methodology details, data tables, and conclusion summaries from scientific PDF papers.",
        badge: "PDF Research"
      },
      {
        title: "Financial & 10-K Filing Analysis",
        description: "Query annual reports and earnings releases for revenue numbers, risk disclosures, and balance sheet details.",
        badge: "Financial Docs"
      },
      {
        title: "Legal Contract Due Diligence",
        description: "Inspect contracts and terms of service for indemnity clauses, liability caps, and termination dates.",
        badge: "Legal Tech"
      },
      {
        title: "Multi-Language Document Translation",
        description: "Ask questions in one language and receive accurate answers extracted from foreign-language PDFs.",
        badge: "Cross-Lingual"
      }
    ]
  },
  "sweep": {
    longDescription: `**Sweep** is an open-source AI junior developer agent that operates natively on GitHub repositories to resolve issues, write tests, and create complete pull requests.

When an issue is labeled or assigned, Sweep searches the codebase using tree-sitter AST queries, generates targeted code modifications, evaluates local lint and unit tests in CI, and opens a clean pull request with automated explanations.

Developers can interactively refine code changes by commenting directly on the pull request, making Sweep an autonomous extension of software engineering teams.`,
    useCases: [
      {
        title: "Autonomous GitHub Issue Resolution",
        description: "Turn bug reports and feature requests into tested pull requests complete with unit tests.",
        badge: "GitHub PRs"
      },
      {
        title: "Interactive PR Comment Refinement",
        description: "Request iterative code adjustments by commenting directly on pull request review threads.",
        badge: "PR Review"
      },
      {
        title: "Automated Test Suite Generation",
        description: "Generate unit tests and regression assertions for uncovered functions across the repository.",
        badge: "Testing"
      },
      {
        title: "Codebase Refactoring & Cleanup",
        description: "Modernize deprecated libraries and enforce consistent typing standards automatically.",
        badge: "Refactoring"
      }
    ]
  },
  "tabby": {
    longDescription: `**Tabby** is an open-source, self-hosted AI coding assistant engineered as a private, on-premises alternative to GitHub Copilot.

Built in high-performance **Rust**, Tabby runs locally on developer workstations or enterprise GPU servers. It provides real-time inline code completions, in-editor chat, and symbol-aware code navigation without transmitting proprietary source code to third-party cloud APIs.

Tabby integrates with VS Code, IntelliJ, NeoVim, and Eclipse, making it the premier choice for security-conscious and air-gapped engineering organizations.`,
    useCases: [
      {
        title: "Private On-Premises Code Completion",
        description: "Deploy offline, low-latency inline code completions within air-gapped enterprise networks.",
        badge: "Self-Hosted"
      },
      {
        title: "Symbol-Aware In-Editor Chat",
        description: "Ask contextual questions about proprietary internal libraries and software architectures in VS Code.",
        badge: "IDE Chat"
      },
      {
        title: "Internal Model Fine-Tuning",
        description: "Serve open-weights coding models fine-tuned exclusively on organizational codebases and style conventions.",
        badge: "Custom Models"
      },
      {
        title: "Multi-IDE Developer Productivity",
        description: "Enable intelligent pair programming across VS Code, IntelliJ, NeoVim, and Eclipse.",
        badge: "Multi-IDE"
      }
    ]
  },
  "open-interpreter": {
    longDescription: `**Open Interpreter** is an open-source natural language computer interface that lets language models run code locally (Python, JavaScript, Shell, AppleScript) to complete real-world tasks on your computer.

Operating through a simple terminal or desktop interface, Open Interpreter edits local datasets, manipulates photos and videos, manages files, controls desktop applications via vision models (01 Light), and automates web research with complete local privacy.`,
    useCases: [
      {
        title: "Local Data Transformation & Plotting",
        description: "Clean, filter, and graph massive CSV/JSON files locally in memory using natural language prompts.",
        badge: "Local Data"
      },
      {
        title: "Batch Media Conversion & Editing",
        description: "Crop hundreds of photos, convert video formats, and extract audio tracks using native OS tools.",
        badge: "Media Ops"
      },
      {
        title: "Desktop OS Chore Automation",
        description: "Control desktop apps, reorganize messy file directories, and automate system tasks via natural language.",
        badge: "OS Automation"
      },
      {
        title: "Offline Local Model Execution",
        description: "Run code execution workflows entirely offline using local models via Ollama and LM Studio.",
        badge: "Offline AI"
      }
    ]
  },
  "duckdb-nsql": {
    longDescription: `**DuckDB-NSQL** is an open-source 7B parameter foundation model and agent fine-tuned specifically for DuckDB SQL syntax by Numbers Station and MotherDuck.

Trained on complex OLAP queries, analytical aggregations, and DuckDB dialect extensions (UNION BY NAME, ASOF joins, Parquet/CSV scanning), DuckDB-NSQL translates natural language questions into ultra-fast, in-memory analytical SQL queries without sending data to external APIs.`,
    useCases: [
      {
        title: "Local In-Memory Analytical Queries",
        description: "Query large local Parquet, JSON, and CSV files in natural language using ultra-fast DuckDB syntax.",
        badge: "Embedded OLAP"
      },
      {
        title: "Embedded Analytics in Desktop Apps",
        description: "Integrate conversational analytical querying into desktop software and CLI tools with zero cloud dependencies.",
        badge: "Desktop BI"
      },
      {
        title: "Direct S3 Lakehouse Exploration",
        description: "Query remote S3 Parquet tables directly from natural language prompts with zero data transfer costs.",
        badge: "Data Lake"
      },
      {
        title: "Complex Temporal & Aggregation Queries",
        description: "Generate sophisticated window functions, pivot tables, and ASOF joins automatically.",
        badge: "Advanced SQL"
      }
    ]
  },
  "chatchat": {
    longDescription: `**Langchain-Chatchat** is an open-source enterprise local knowledge base Q&A solution built on LangChain that supports complete offline deployment.

Chatchat ingests enterprise documents (Word, PDF, Markdown, Excel) into local vector stores and serves accurate, cited answers using locally hosted open-source LLMs (Qwen, Llama, ChatGLM). It provides an intuitive WebUI and RESTful APIs for air-gapped knowledge management.`,
    useCases: [
      {
        title: "Air-Gapped Enterprise Knowledge Bases",
        description: "Deploy secure, self-contained internal Q&A bots without requiring internet connectivity.",
        badge: "Air-Gapped"
      },
      {
        title: "Offline Regulatory Document Search",
        description: "Search sensitive financial, legal, and medical compliance manuals with local privacy.",
        badge: "Compliance"
      },
      {
        title: "Multi-Format Enterprise Ingestion",
        description: "Index Word docs, PDFs, spreadsheets, and markdown into unified searchable vector stores.",
        badge: "Document ETL"
      },
      {
        title: "Customer Support Knowledge Portals",
        description: "Equip internal support teams with rapid, cited product documentation search.",
        badge: "Support Portal"
      }
    ]
  },
  "infracost": {
    longDescription: `**Infracost** is an open-source cloud cost estimation and FinOps agent that integrates directly into developer pull requests.

Infracost analyzes Terraform code changes, calculates exact cloud pricing across AWS, Azure, and Google Cloud, and suggests architectural optimizations to eliminate cloud waste before merging.

By analyzing over 8 million cloud resource prices in real-time, Infracost enables engineering teams to prevent cloud bill shock and practice continuous FinOps in CI/CD.`,
    useCases: [
      {
        title: "Pull Request Cloud Cost Diff Breakdown",
        description: "Display precise monthly cost estimates directly inside GitHub and GitLab pull request comments.",
        badge: "FinOps PR"
      },
      {
        title: "Automated Cloud Cost Optimization",
        description: "Suggest architectural optimizations (e.g. gp2 to gp3 storage, right-sizing instance families) in CI.",
        badge: "Cost Optimization"
      },
      {
        title: "FinOps Policy & Budget Guardrails",
        description: "Block or flag infrastructure pull requests that exceed predefined monthly budget thresholds.",
        badge: "Budget Gates"
      },
      {
        title: "Multi-Cloud Pricing Intelligence",
        description: "Query real-time pricing across AWS, Azure, and Google Cloud resource catalogs.",
        badge: "Multi-Cloud"
      }
    ]
  },
  "checkov": {
    longDescription: `**Checkov** is an open-source static code analysis agent for Infrastructure-as-Code (IaC) and software supply chains developed by Bridgecrew and Palo Alto Networks.

Checkov scans Terraform, CloudFormation, Kubernetes manifests, Helm charts, Dockerfiles, and GitHub Actions workflows against over **1,000+ Built-In Security Policies** (CIS Benchmark, HIPAA, SOC2, PCI-DSS) to detect security misconfigurations before cloud provisioning.`,
    useCases: [
      {
        title: "Automated IaC Security Scanning",
        description: "Identify open S3 buckets, permissive security groups, and root container privileges in CI pipelines.",
        badge: "IaC Security"
      },
      {
        title: "Continuous Compliance Policy Auditing",
        description: "Verify cloud infrastructure manifests against CIS, HIPAA, PCI-DSS, and SOC2 compliance baselines.",
        badge: "Compliance"
      },
      {
        title: "Supply Chain & Workflow Auditing",
        description: "Scan GitHub Actions CI/CD workflows and container build files for supply chain vulnerabilities.",
        badge: "Supply Chain"
      },
      {
        title: "Inline PR Security Annotations",
        description: "Provide actionable remediation guidance and automated code fixes directly in pull request diffs.",
        badge: "DevSecOps"
      }
    ]
  },
  "recon-ng": {
    longDescription: `**Recon-ng** is an open-source web reconnaissance and Open Source Intelligence (OSINT) gathering agent developed by Tim Tomes.

Structured with modular plugins and SQLite database storage, Recon-ng automates target domain footprinting, subdomain discovery, email harvesting, host enumeration, and public credential exposure audits during penetration testing and attack surface management.`,
    useCases: [
      {
        title: "External Attack Surface Discovery",
        description: "Discover unmapped corporate subdomains, exposed cloud hosts, and orphaned digital assets.",
        badge: "Attack Surface"
      },
      {
        title: "Credential Exposure Auditing",
        description: "Identify employee email addresses and credentials exposed in historical data breach repositories.",
        badge: "OSINT"
      },
      {
        title: "Automated Penetration Testing Recon",
        description: "Gather comprehensive threat intelligence prior to executing authorized penetration tests.",
        badge: "Penetration Testing"
      },
      {
        title: "Structured Threat Intelligence DB",
        description: "Organize discovered hosts, IP addresses, and contacts into a linked relational database.",
        badge: "Intelligence DB"
      }
    ]
  },
  "snort-agent": {
    longDescription: `**Snort AI Agent** is an automated network intrusion detection and prevention agent that performs real-time packet inspection, traffic logging, and behavioral anomaly analysis across enterprise network perimeters.

Developed by Cisco Talos, Snort detects unauthorized port scans, exploit attempts, malware beaconing, and protocol anomalies, correlating alerts and dispatching real-time notifications to enterprise SIEM platforms.`,
    useCases: [
      {
        title: "Real-Time Network Intrusion Detection",
        description: "Inspect enterprise network packets in real-time to detect unauthorized intrusion and exploitation attempts.",
        badge: "NIDS"
      },
      {
        title: "Malware Command & Control (C2) Detection",
        description: "Intercept suspicious outbound network beaconing and anomalous protocol behaviors.",
        badge: "Threat Defense"
      },
      {
        title: "Automated Threat Alert Correlation",
        description: "Correlate packet inspection events into structured security incident briefs for SOC teams.",
        badge: "SOC Analytics"
      },
      {
        title: "Custom Network Security Rule Authoring",
        description: "Deploy tailored packet filtering and protocol inspection rules across perimeter firewalls.",
        badge: "Firewall Rules"
      }
    ]
  },
  "cal-ai": {
    longDescription: `**Cal.ai** is an open-source conversational scheduling assistant created by Cal.com that books, reschedules, and manages meetings autonomously.

Operating as an executive calendar copilot, Cal.ai parses natural language emails, verifies multi-calendar availability (Google Calendar, Outlook, Apple), proposes optimal meeting slots, handles time zone conversions, and books calendar invites automatically.`,
    useCases: [
      {
        title: "Conversational Email Meeting Booking",
        description: "Forward scheduling threads to Cal.ai to negotiate meeting times and book appointments automatically.",
        badge: "Executive Copilot"
      },
      {
        title: "Inbound Lead Demo Scheduling",
        description: "Qualify inbound sales leads on web forms and book demo slots directly onto sales reps' calendars.",
        badge: "Lead Scheduling"
      },
      {
        title: "Global Remote Team Time Coordination",
        description: "Find overlapping free meeting times across multi-time-zone distributed engineering teams.",
        badge: "Time Zones"
      },
      {
        title: "Autonomous Meeting Rescheduling",
        description: "Handle meeting cancellations and rescheduling requests conversantly without human intervention.",
        badge: "Calendar Ops"
      }
    ]
  },
  "mem": {
    longDescription: `**Mem AI** is an AI-first workspace and self-organizing personal knowledge assistant that connects your notes, links, and documents without requiring manual folder structures or tags.

Its conversational agent, Mem X, surfaces relevant historical notes in real time, synthesizes meeting summaries, drafts content from accumulated knowledge, and finds connections across years of personal archives.`,
    useCases: [
      {
        title: "Self-Organizing Knowledge Capture",
        description: "Capture thoughts and notes freely while AI automatically links related topics and concepts.",
        badge: "Self-Organizing"
      },
      {
        title: "Conversational Personal Archive Q&A",
        description: "Ask questions across your entire note history using conceptual natural language queries.",
        badge: "Second Brain"
      },
      {
        title: "Automated Meeting Note Synthesis",
        description: "Transform bullet points and transcripts into executive summaries and structured action items.",
        badge: "Meeting Notes"
      },
      {
        title: "AI-Powered Content Drafting",
        description: "Draft proposals, essays, and reports drawing upon accumulated personal notes and research.",
        badge: "Drafting"
      }
    ]
  },
  "notion-ai": {
    longDescription: `**Notion AI** is an integrated workspace agent that embeds conversational intelligence, automated writing, and cross-workspace search directly into Notion's connected workspace ecosystem.

Notion AI performs universal search and Q&A across Notion pages, Google Docs, and Slack, autofills relational databases with automated summaries and translations, and assists in drafting specifications, sprint briefs, and technical documentation.`,
    useCases: [
      {
        title: "Universal Cross-Workspace Search & Q&A",
        description: "Ask questions across company wikis, project pages, Google Docs, and Slack channels in real time.",
        badge: "Enterprise Search"
      },
      {
        title: "Automated Relational Database Autofill",
        description: "Automatically generate project summaries, action item tags, and translations across database rows.",
        badge: "Database Autofill"
      },
      {
        title: "In-Editor Technical Document Authoring",
        description: "Draft product requirements documents, engineering specs, and meeting notes in seconds.",
        badge: "Doc Authoring"
      },
      {
        title: "Multi-User Collaborative Intelligence",
        description: "Collaboratively refine text, adjust tone, and summarize discussions directly in team workspaces.",
        badge: "Collaboration"
      }
    ]
  },
  "audiocraft": {
    longDescription: `**AudioCraft** is an open-source PyTorch deep learning library and generative agent suite created by Meta AI Research for audio, sound effect, and music generation.

AudioCraft unifies **MusicGen** (text-to-music), **AudioGen** (text-to-sound effects), and **EnCodec** (neural audio compression), enabling developers and artists to generate high-fidelity background music, film foley, and sound effects from natural language prompts.`,
    useCases: [
      {
        title: "Text-to-Music Track Generation",
        description: "Generate royalty-free musical compositions conditioned on text prompts, tempos, and melodic structures.",
        badge: "MusicGen"
      },
      {
        title: "High-Fidelity Sound Effect Design",
        description: "Synthesize realistic sound effects (foley, ambient noise, cinematic transitions) for games and films.",
        badge: "AudioGen"
      },
      {
        title: "Neural Audio Compression & Encoding",
        description: "Compress and reconstruct high-resolution audio with state-of-the-art neural EnCodec models.",
        badge: "EnCodec"
      },
      {
        title: "Generative Audio Research & Fine-Tuning",
        description: "Train and fine-tune custom generative audio architectures on proprietary music and sound datasets.",
        badge: "Audio ML"
      }
    ]
  },
  "foocus": {
    longDescription: `**Fooocus** is an open-source offline image generation software created by lllyasviel that combines Midjourney-like simplicity with the power and customizability of Stable Diffusion SDXL.

Fooocus automates prompt expansions, aesthetic style presets, sampling parameters, and VRAM memory management, allowing users to generate photorealistic art, inpaint regions, and outpaint canvas boundaries on consumer hardware with zero manual tuning.`,
    useCases: [
      {
        title: "One-Click Photorealistic Image Generation",
        description: "Generate high-resolution SDXL artwork with automatic prompt expansion and aesthetic styling presets.",
        badge: "SDXL"
      },
      {
        title: "Precision Inpainting & Canvas Outpainting",
        description: "Seamlessly replace objects, modify facial expressions, and extend image borders locally.",
        badge: "Inpainting"
      },
      {
        title: "Offline Local GPU Art Studio",
        description: "Run an end-to-end generative art studio offline on consumer GPUs with as little as 4GB VRAM.",
        badge: "Offline AI"
      },
      {
        title: "Concept Art & Illustration Prototyping",
        description: "Quickly iterate on character designs and environmental concepts using curated visual styles.",
        badge: "Concept Art"
      }
    ]
  },
  "browser-use": {
    longDescription: `**Browser-Use** is an open-source web browsing automation agent that makes websites accessible to language models through headless browsers.

Combining Playwright with vision models and DOM tree parsing, Browser-Use allows LLMs to interact with complex websites just like a human user—clicking buttons, filling forms, scrolling, switching tabs, and solving interactive workflows across e-commerce portals, government websites, and enterprise web apps.

With token-efficient DOM distillation and multi-model support (Claude 3.7, GPT-4o, DeepSeek), Browser-Use delivers autonomous web navigation with complete visual observability.`,
    useCases: [
      {
        title: "Autonomous Web Task Automation",
        description: "Complete multi-step online flight bookings, e-commerce checkouts, and web form submissions.",
        badge: "Web Automation"
      },
      {
        title: "Complex Multi-Step Web Scraping",
        description: "Extract unstructured data from interactive, dynamic single-page applications and dashboards.",
        badge: "Dynamic Scraping"
      },
      {
        title: "Automated End-to-End QA Testing",
        description: "Simulate real user journeys across web applications to validate frontend flows and report bugs.",
        badge: "E2E QA"
      },
      {
        title: "Visual Form & Workflow Completion",
        description: "Navigate multi-page administrative portals and submit complex business filings automatically.",
        badge: "Enterprise RPA"
      }
    ]
  },
  "cody": {
    longDescription: `**Sourcegraph Cody** is an enterprise AI coding assistant that uses deep code graph intelligence and semantic embeddings to understand multi-repo codebases.

Cody connects directly to Sourcegraph's code graph, allowing it to navigate massive distributed microservice repositories, understand cross-repo symbol dependencies, and generate accurate context-aware code suggestions, refactors, and unit tests.

With enterprise security guarantees (zero data retention, private model deployment), Cody accelerates software engineering across VS Code, JetBrains, NeoVim, and web IDEs.`,
    useCases: [
      {
        title: "Multi-Repository Codebase Q&A",
        description: "Ask architectural and implementation questions spanning dozens of enterprise microservice repositories.",
        badge: "Code Graph"
      },
      {
        title: "Automated Unit Test Scaffolding",
        description: "Generate comprehensive unit tests and regression assertions tailored to existing testing frameworks.",
        badge: "Test Generation"
      },
      {
        title: "Legacy Code Explanation & Migration",
        description: "Explain complex legacy codebases and migrate deprecated internal APIs across repositories.",
        badge: "Modernization"
      },
      {
        title: "Enterprise Context-Aware Autocomplete",
        description: "Receive fast, multi-line code completions informed by whole-company code patterns and conventions.",
        badge: "IDE Copilot"
      }
    ]
  },
  "nuclei-ai": {
    longDescription: `**Nuclei AI** is an open-source, ultra-fast vulnerability scanning agent developed by ProjectDiscovery.

Powered by over **8,000+ Community Security Templates**, Nuclei automates the discovery of zero-days, CVEs, misconfigurations, and credential exposures across web applications and network infrastructure.

Written in high-performance Go, Nuclei supports multi-protocol scanning (HTTP, DNS, TCP, SSL, Headless Browser) and integrates directly into DevSecOps CI/CD pipelines to prevent security regressions.`,
    useCases: [
      {
        title: "Automated Web Application Security Audits",
        description: "Scan web targets for OWASP Top 10 vulnerabilities, misconfigurations, and known CVEs in minutes.",
        badge: "Vulnerability Scanner"
      },
      {
        title: "Continuous CI/CD Security Gating",
        description: "Run automated vulnerability regression tests in CI pipelines before deploying code to production.",
        badge: "DevSecOps"
      },
      {
        title: "Bug Bounty Threat Reconnaissance",
        description: "Automate large-scale external attack surface reconnaissance and exposed endpoint detection.",
        badge: "Attack Surface"
      },
      {
        title: "Custom Security Template Authoring",
        description: "Write and execute reproducible YAML security check templates for newly disclosed zero-day vulnerabilities.",
        badge: "YAML Templates"
      }
    ]
  },
  "deep-research": {
    longDescription: `**Open Deep Research** is an open-source autonomous deep research agent that emulates reasoning-driven multi-step investigation across the web.

When provided with a complex research topic, Open Deep Research plans search strategies, navigates dozens of source web pages, reads PDFs, recursively discovers new investigation angles, and compiles exhaustive, 5,000+ word markdown research reports with comprehensive academic citations.

Completely open-source, Open Deep Research works with open reasoning models (DeepSeek R1, Llama 3.3, Qwen) to democratize frontier research agent capabilities with zero subscription fees.`,
    useCases: [
      {
        title: "Exhaustive Market Research Briefs",
        description: "Produce comprehensive market analyses and competitor comparisons with real-time web citations.",
        badge: "Market Research"
      },
      {
        title: "Academic Literature Synthesis",
        description: "Synthesize state-of-the-art developments across complex technical and scientific disciplines.",
        badge: "Academic Review"
      },
      {
        title: "Investment & Due Diligence Dossiers",
        description: "Aggregate background, financial filings, and executive news trails on target companies and sectors.",
        badge: "Due Diligence"
      },
      {
        title: "Automated Technical Whitepaper Drafting",
        description: "Conduct deep multi-source investigations and compile structured 10-page technical whitepapers.",
        badge: "Whitepapers"
      }
    ]
  },
  "claude-code": {
    longDescription: `**Claude Code** is an agentic command-line interface developed by Anthropic that operates directly within your terminal to plan, code, test, and manage Git workflows across codebases.

Powered by **Claude 3.7 Sonnet** with extended reasoning, Claude Code maintains whole-repository architecture awareness, executes multi-file diffs safely, resolves compiler errors, and opens Git pull requests autonomously.`,
    useCases: [
      {
        title: "Autonomous Feature Development",
        description: "Build full multi-file features from high-level prompts directly inside your terminal shell.",
        badge: "CLI Agent"
      },
      {
        title: "Automated Test-Driven Bug Fixing",
        description: "Inspect failing test traces and iteratively patch source code until all test suites pass.",
        badge: "TDD"
      },
      {
        title: "Whole-Codebase Architectural Refactoring",
        description: "Safely rename interfaces and modernize deprecated API calls across hundreds of files.",
        badge: "Refactoring"
      },
      {
        title: "Git Workflow & PR Management",
        description: "Create branches, generate atomic commit messages, and submit pull requests autonomously.",
        badge: "Git Flow"
      }
    ]
  },
  "windsurf": {
    longDescription: `**Windsurf** is the first agentic IDE created by Codeium, built around collaborative Flows and the **Cascade** autonomous intelligence engine.

Cascade combines deep real-time codebase perception, multi-file in-editor editing, and terminal command execution to allow developers to build software collaboratively with AI agents without losing developer flow.`,
    useCases: [
      {
        title: "Agentic Full-Stack Development",
        description: "Build complex UI components and backend routes with real-time feedback in Cascade.",
        badge: "Flows"
      },
      {
        title: "Collaborative Pair Programming",
        description: "Maintain developer flow while offloading debugging, boilerplate, and shell tasks to Cascade.",
        badge: "IDE Copilot"
      },
      {
        title: "Context-Aware Codebase Exploration",
        description: "Audit unfamiliar legacy repositories through interactive conversational audits.",
        badge: "Code Q&A"
      },
      {
        title: "Supercomplete Multi-Line Prediction",
        description: "Accept contextually predicted multi-line code chunks based on current cursor trajectories.",
        badge: "Autocomplete"
      }
    ]
  },
  "cursor": {
    longDescription: `**Cursor** is an AI-first code editor developed by Anysphere featuring **Composer**—an autonomous multi-file generation agent that writes entire features across your workspace.

Built with shadow workspaces and instant codebase indexing, Cursor enables developers to execute terminal commands, run linters, and refactor applications with Claude 3.7 Sonnet and OpenAI o3.`,
    useCases: [
      {
        title: "Rapid Multi-File Feature Synthesis",
        description: "Build complete backend APIs, database schemas, and frontend interfaces at once in Composer.",
        badge: "Composer"
      },
      {
        title: "Whole-Project Architectural Refactoring",
        description: "Update interfaces and type signatures across dozens of connected files simultaneously.",
        badge: "Refactoring"
      },
      {
        title: "Instant Terminal Error Resolution",
        description: "Click terminal error logs to automatically diagnose root causes and patch affected files.",
        badge: "Error Fix"
      },
      {
        title: "Custom Repository Rule Adherence",
        description: "Enforce project conventions and architectural rules using custom .cursorrules configurations.",
        badge: "Governance"
      }
    ]
  },
  "devin": {
    longDescription: `**Devin** is the pioneering autonomous AI software engineer developed by Cognition.

Operating inside a secure cloud sandbox equipped with its own terminal, code editor, and web browser, Devin plans, executes, debugs, tests, and deploys complex software engineering tasks autonomously.`,
    useCases: [
      {
        title: "Autonomous Issue-to-PR Workflows",
        description: "Hand off complex GitHub issues for Devin to clone, fix, test, and open verified pull requests.",
        badge: "Autonomous SWE"
      },
      {
        title: "Dependency Migration & Upgrades",
        description: "Modernize legacy libraries and resolve breaking changes across multi-repo microservices.",
        badge: "Migration"
      },
      {
        title: "Third-Party API Integration",
        description: "Read documentation online, build API client wrappers, and write unit test suites autonomously.",
        badge: "Integration"
      },
      {
        title: "Continuous Regression Debugging",
        description: "Isolate flakey integration tests and synthesize reliable reproduction scripts in the cloud sandbox.",
        badge: "Debugging"
      }
    ]
  },
  "plandex": {
    longDescription: `**Plandex** is an open-source terminal-based AI coding engine written in Go designed for complex, multi-file software engineering tasks.

Plandex introduces sandboxed plan branches that accumulate changes before applying them to working files, allowing developers to review side-by-side diffs and time-travel across execution checkpoints.`,
    useCases: [
      {
        title: "Complex Multi-File Planning",
        description: "Plan and execute architecture changes touching dozens of files cleanly with AST context loading.",
        badge: "Plan Branches"
      },
      {
        title: "Sandboxed Trial Experiments",
        description: "Prototype feature alternatives in sandboxed branches without dirtying your Git working tree.",
        badge: "Sandboxing"
      },
      {
        title: "Interactive Terminal Pair Programming",
        description: "Direct AI modifications iteratively using natural language terminal commands.",
        badge: "Terminal TUI"
      },
      {
        title: "Checkpoint Time-Travel",
        description: "Rewind and fork coding plan states when exploring different architectural solutions.",
        badge: "Time Travel"
      }
    ]
  },
  "autocode-rover": {
    longDescription: `**AutoCodeRover** is an open-source autonomous program improvement and SWE-bench resolving agent created by researchers at the National University of Singapore.

Combining AST-level program representations with iterative test execution, AutoCodeRover searches code structures systematically, localizes faults, and generates verified bug fixes.`,
    useCases: [
      {
        title: "AST-Driven Fault Localization",
        description: "Pinpoint buggy methods and sub-structures using spectrum-based reasoning and syntax trees.",
        badge: "Fault Localization"
      },
      {
        title: "SWE-bench Autonomous Problem Solving",
        description: "Resolve real-world GitHub issues autonomously with low token consumption.",
        badge: "SWE-bench"
      },
      {
        title: "Automated Regression Healing",
        description: "Patch regressions introduced during dependency upgrades through iterative test validation.",
        badge: "Self-Healing"
      },
      {
        title: "Syntax-Aware Patch Synthesis",
        description: "Generate minimal unified diff patches that preserve existing code formatting and types.",
        badge: "AST Patching"
      }
    ]
  },
  "melty": {
    longDescription: `**Melty** is the first open-source AI code editor that understands developer intent from terminal to git commit.

It tracks workflow telemetry across terminal commands, compiler errors, and browser previews to generate meaningful atomic commits, explain code changes, and refactor features with deep context.`,
    useCases: [
      {
        title: "Continuous Intent Tracking",
        description: "Code alongside an assistant that maintains context of recent compiler traces and terminal runs.",
        badge: "Intent Tracking"
      },
      {
        title: "Intelligent Git Commit Generation",
        description: "Generate atomic git commits explaining the architectural rationale behind recent edits.",
        badge: "Git Commits"
      },
      {
        title: "Contextual Code Refactoring",
        description: "Modify existing files with full awareness of recent edits across the active workspace.",
        badge: "Refactoring"
      },
      {
        title: "Open-Source VS Code Fork",
        description: "Enjoy complete telemetry transparency with a fully open-source editor foundation.",
        badge: "Open Source"
      }
    ]
  },
  "void": {
    longDescription: `**Void** is an open-source, privacy-first Cursor alternative built as a fork of VS Code.

Void gives developers full freedom to connect any AI model—whether hosted locally via Ollama and vLLM or through self-managed API keys—with zero middleman servers or proprietary telemetry.`,
    useCases: [
      {
        title: "Air-Gapped Private Development",
        description: "Build software with local LLMs without transmitting source code to third-party cloud servers.",
        badge: "Self-Hosted"
      },
      {
        title: "Direct API Key Model Connection",
        description: "Connect directly to Anthropic, OpenAI, DeepSeek, and OpenRouter without recurring subscriptions.",
        badge: "Direct Keys"
      },
      {
        title: "Multi-File In-Editor Composer",
        description: "Generate multi-file code modifications with side-by-side unified diff previews.",
        badge: "Composer"
      },
      {
        title: "VS Code Ecosystem Compatibility",
        description: "Retain your existing VS Code themes, keybindings, and extension marketplace.",
        badge: "VS Code Fork"
      }
    ]
  },
  "kodu": {
    longDescription: `**Kodu** is an autonomous AI coding assistant extension for VS Code designed for full-stack web developers.

Kodu breaks down feature specifications into actionable steps, creates backend and frontend files in parallel, runs local build commands, and debugs errors interactively.`,
    useCases: [
      {
        title: "Full-Stack Feature Scaffolding",
        description: "Build features spanning React interfaces and Express/Prisma APIs from a single prompt.",
        badge: "Full-Stack"
      },
      {
        title: "Automated Error Log Resolution",
        description: "Paste compiler error logs to allow Kodu to patch affected files autonomously in VS Code.",
        badge: "Debugging"
      },
      {
        title: "UI Component Generation",
        description: "Generate responsive Tailwind CSS components with accessible semantic HTML.",
        badge: "Frontend"
      },
      {
        title: "Visual Plan Step Review",
        description: "Inspect and approve planned file modifications before changes are applied to disk.",
        badge: "Visual Plan"
      }
    ]
  },
  "crush": {
    longDescription: `**Crush** is an ultra-fast, minimalist terminal AI coding agent written in Rust.

Designed for keyboard-centric developers, Crush analyzes repository structures with Tree-Sitter, applies syntax-accurate patches, and validates changes directly inside tmux and terminal sessions with zero bloat.`,
    useCases: [
      {
        title: "Fast Terminal Code Refactoring",
        description: "Apply quick multi-file refactors directly inside terminal sessions without leaving your shell.",
        badge: "Rust TUI"
      },
      {
        title: "Automated Script Synthesis",
        description: "Generate and test administrative shell, Python, and Go automation scripts on the fly.",
        badge: "Scripting"
      },
      {
        title: "Minimalist Pair Programming",
        description: "Pair program with a lightweight CLI tool with sub-second startup and zero telemetry.",
        badge: "Lightweight"
      },
      {
        title: "Tree-Sitter Syntax Patching",
        description: "Generate AST-validated syntax patches across dozens of programming languages.",
        badge: "Tree-Sitter"
      }
    ]
  },
  "refact-ai": {
    longDescription: `**Refact.ai** is an open-source, self-hosted AI coding assistant, completion engine, and model fine-tuning server.

It combines low-latency code completions, multi-file in-editor chat, and automated model fine-tuning on internal corporate repositories to ensure complete privacy.`,
    useCases: [
      {
        title: "Private On-Premises Code Completion",
        description: "Deploy private coding models inside secure corporate firewalls with GPU acceleration.",
        badge: "Self-Hosted"
      },
      {
        title: "Custom Codebase Fine-Tuning",
        description: "Train coding models on proprietary internal frameworks and design standards automatically.",
        badge: "Fine-Tuning"
      },
      {
        title: "Multi-IDE Enterprise Deployment",
        description: "Equip engineering teams across JetBrains and VS Code with uniform AI assistance.",
        badge: "Multi-IDE"
      },
      {
        title: "Automated Codebase Analysis",
        description: "Analyze cyclomatic complexity, write unit tests, and resolve security vulnerabilities in IDE.",
        badge: "Security"
      }
    ]
  },
  "codex-cli": {
    longDescription: `**Codex CLI** is a lightweight terminal assistant that empowers developers to generate, explain, and execute shell commands, scripts, and Git pipelines using natural language directly within standard Unix shells.`,
    useCases: [
      {
        title: "Complex Shell Command Synthesis",
        description: "Generate tricky find, awk, sed, and ffmpeg commands from natural language descriptions.",
        badge: "CLI"
      },
      {
        title: "Git Flow Command Automation",
        description: "Construct complex git rebase, cherry-pick, and stash commands effortlessly.",
        badge: "Git"
      },
      {
        title: "Shell Safety & Flag Analysis",
        description: "Explain parameters and safety implications of shell commands before executing them.",
        badge: "Safety"
      },
      {
        title: "Multi-Shell Support",
        description: "Operate seamlessly across bash, zsh, and fish shells with custom aliases.",
        badge: "Shell"
      }
    ]
  },
  "amp": {
    longDescription: `**Amp** is an autonomous coding agent developed by Sourcegraph built directly on its enterprise code graph.

Amp takes high-level software improvement goals, plans dependencies, navigates multi-repo architectures, and executes validated pull requests autonomously with enterprise security compliance.`,
    useCases: [
      {
        title: "Multi-Repo Modernization",
        description: "Upgrade API endpoints and migrate dependencies across dozens of microservice repositories.",
        badge: "Multi-Repo"
      },
      {
        title: "Automated Security Patching",
        description: "Resolve CVEs and security vulnerabilities with automated regression test validation.",
        badge: "Security"
      },
      {
        title: "Enterprise Boilerplate Generation",
        description: "Scaffold new microservices following organizational templates and lint standards.",
        badge: "Architecture"
      },
      {
        title: "Enterprise Code Graph Navigation",
        description: "Leverage global symbol indices to trace cross-repository call hierarchies accurately.",
        badge: "Code Graph"
      }
    ]
  },
  "stagehand": {
    longDescription: `**Stagehand** is an open-source AI web automation framework created by Browserbase built directly on top of Playwright.

Stagehand provides high-level primitives (act, extract, observe) that enable language models to navigate websites, click elements, fill forms, and extract structured data with high reliability and self-healing resilience.`,
    useCases: [
      {
        title: "Self-Healing Web Scraping",
        description: "Extract product catalogs and data tables that adapt automatically when site layouts change.",
        badge: "Scraping"
      },
      {
        title: "Automated Workflow Execution",
        description: "Fill multi-step insurance and government web forms from structured JSON payloads.",
        badge: "Web Forms"
      },
      {
        title: "Natural Language E2E Testing",
        description: "Write automated web application test suites using plain English action assertions.",
        badge: "E2E Testing"
      },
      {
        title: "Cloud & Local Browser Execution",
        description: "Run automations on local Playwright instances or scale across Browserbase cloud infrastructure.",
        badge: "Playwright"
      }
    ]
  },
  "lavague": {
    longDescription: `**LaVague** is an open-source framework designed to build autonomous Web Agents using Large Action Models (LAMs).

It translates natural language objectives into executable browser instructions, combining computer vision models with DOM parsers to navigate single-page apps, perform authentication, and complete multi-step tasks.`,
    useCases: [
      {
        title: "Autonomous Web Navigation",
        description: "Complete multi-step web transactions from plain text user instructions.",
        badge: "LAM"
      },
      {
        title: "Enterprise Web RPA",
        description: "Automate repetitive browser operations across internal SaaS platforms and dashboards.",
        badge: "Enterprise RPA"
      },
      {
        title: "Continuous UI Testing",
        description: "Test dynamic web applications without writing brittle XPath selectors.",
        badge: "UI Testing"
      },
      {
        title: "Open Vision Model Support",
        description: "Run web agents locally using open-weights multimodal vision architectures.",
        badge: "Open Models"
      }
    ]
  },
  "skyvern": {
    longDescription: `**Skyvern** is an open-source web automation agent that automates complex browser-based workflows using computer vision and LLMs.

Instead of relying on brittle XPath or CSS selectors, Skyvern looks at web pages visually, plans interactions, handles CAPTCHAs and 2FA, and completes multi-step forms and checkouts autonomously.`,
    useCases: [
      {
        title: "Multi-Step Form Automation",
        description: "Automate insurance quote submissions and government portal filings without selector fragility.",
        badge: "Vision RPA"
      },
      {
        title: "E-Commerce Purchasing & Procurement",
        description: "Automate inventory purchasing and invoice downloading across supplier portals.",
        badge: "Procurement"
      },
      {
        title: "Unstructured Data Extraction",
        description: "Extract data from JavaScript-heavy single-page applications without selector maintenance.",
        badge: "Extraction"
      },
      {
        title: "Visual Audit & Video Logs",
        description: "Inspect step-by-step execution videos and visual audit trails for enterprise compliance.",
        badge: "Audit Logs"
      }
    ]
  },
  "webvoyager": {
    longDescription: `**WebVoyager** is an open-source multimodal web-browsing agent that interacts directly with web pages using visual screenshots and Set-of-Mark (SoM) prompting.

By operating on visual perception rather than relying exclusively on HTML DOM trees, WebVoyager can accurately interact with complex UI layouts, maps, date pickers, and canvas widgets.`,
    useCases: [
      {
        title: "Interactive Travel & Flight Booking",
        description: "Search flights, select seats on graphical seat maps, and compare prices across airline portals.",
        badge: "Multimodal"
      },
      {
        title: "Canvas & Map Widget Manipulation",
        description: "Interact with canvas-based charts, interactive maps, and graphical web editors.",
        badge: "Visual UI"
      },
      {
        title: "Visual Frontend QA Auditing",
        description: "Verify that frontend user journeys render and function properly across browsers.",
        badge: "Visual QA"
      },
      {
        title: "Academic Web Benchmark Evaluation",
        description: "Benchmark end-to-end multimodal agent performance across standard web navigation datasets.",
        badge: "Benchmarks"
      }
    ]
  },
  "ufo": {
    longDescription: `**UFO** is an open-source UI automation agent created by Microsoft Research designed to operate seamlessly across Windows OS desktop applications.

Employing a **Dual-Agent Architecture** (HostAgent for global application coordination, and AppAgent for in-app GUI manipulation), UFO automates tasks across Word, Excel, PowerPoint, Outlook, and web browsers.`,
    useCases: [
      {
        title: "Office Suite Workflow Automation",
        description: "Automate data processing across Excel spreadsheets and PowerPoint presentations.",
        badge: "Office Automation"
      },
      {
        title: "Legacy Desktop Windows RPA",
        description: "Perform administrative chores across legacy Windows desktop software lacking modern APIs.",
        badge: "Desktop RPA"
      },
      {
        title: "Cross-Application Data Transfer",
        description: "Extract records from browser portals and enter them directly into local desktop accounting software.",
        badge: "Dual-Agent"
      },
      {
        title: "Human-in-the-Loop Intervention",
        description: "Provide interactive confirmation checkpoints before executing sensitive desktop operations.",
        badge: "Safety"
      }
    ]
  },
  "agent-e": {
    longDescription: `**Agent-E** is an open-source autonomous web-browsing agent developed by Emergence AI with a hierarchical planning architecture.

Agent-E separates strategic goal planning from tactical DOM execution, allowing it to complete complex multi-step e-commerce, travel, and research workflows with high reliability.`,
    useCases: [
      {
        title: "Autonomous E-Commerce Purchasing",
        description: "Search, compare, and add target products to shopping carts across multiple web stores.",
        badge: "E-Commerce"
      },
      {
        title: "Flight & Hotel Reservation Workflows",
        description: "Filter dates, select amenities, and complete reservation forms autonomously.",
        badge: "Reservations"
      },
      {
        title: "Web Portal Data Entry",
        description: "Transfer structured customer records into web CRM portals automatically.",
        badge: "Data Entry"
      },
      {
        title: "Chrome Extension Runner",
        description: "Run web agents directly inside your active browser session with visual observation.",
        badge: "Extension"
      }
    ]
  },
  "openclaw": {
    longDescription: `**OpenClaw** is a breakout open-source local-first personal AI assistant framework.

Acting as a privacy-centric gateway, OpenClaw connects language models directly to over 50 applications (Slack, WhatsApp, iMessage, Notion, Linear, Calendar, local filesystem) allowing users to automate daily digital workflows while keeping personal data on their local hardware.`,
    useCases: [
      {
        title: "Proactive Daily Life Management",
        description: "Receive morning briefings summarizing calendar events, unread messages, and priorities.",
        badge: "Personal Assistant"
      },
      {
        title: "Cross-App Communication Automation",
        description: "Draft replies, set reminders, and create linear tasks from Slack and WhatsApp messages.",
        badge: "50+ Apps"
      },
      {
        title: "Private Personal Knowledge Search",
        description: "Search across local messages, files, and notes with local semantic vector indexing.",
        badge: "Local-First"
      },
      {
        title: "Local Model Privacy",
        description: "Run personal automations entirely offline using local models via Ollama.",
        badge: "Privacy"
      }
    ]
  },
  "ag2": {
    longDescription: `**AG2** (formerly AutoGen v0.4) is the next-generation open-source multi-agent conversation framework.

Re-architected with an asynchronous, event-driven core, AG2 enables developers to build complex distributed multi-agent systems with robust messaging protocols, stateful actor management, and enterprise OpenTelemetry observability.`,
    useCases: [
      {
        title: "Event-Driven Multi-Agent Swarms",
        description: "Orchestrate asynchronous actor-based multi-agent committees with isolated memory states.",
        badge: "Event-Driven"
      },
      {
        title: "Dynamic Team Topologies",
        description: "Assemble GroupChat, RoundRobin, Swarm, and Hierarchical agent teams dynamically.",
        badge: "Topologies"
      },
      {
        title: "Enterprise Sandboxed Execution",
        description: "Run generated code in isolated Docker and WebAssembly sandboxes with human approvals.",
        badge: "Sandboxing"
      },
      {
        title: "OpenTelemetry Execution Replay",
        description: "Trace and debug inter-agent message exchanges and tool calls with full telemetry.",
        badge: "Observability"
      }
    ]
  },
  "magentic-one": {
    longDescription: `**Magentic-One** is an open-source generalist multi-agent system developed by Microsoft Research.

Coordinated by a central Orchestrator agent, Magentic-One commands a team of specialized agents (WebSurfer, FileSurfer, Coder, Executor) to solve complex real-world computing, research, and programming objectives.`,
    useCases: [
      {
        title: "Generalist Web & Code Automation",
        description: "Conduct web research, download documents, write analysis scripts, and execute code in sandboxes.",
        badge: "Generalist"
      },
      {
        title: "Multimodal Web Navigation",
        description: "Browse complex password-protected websites and extract structured information visually.",
        badge: "WebSurfer"
      },
      {
        title: "Software Engineering Reproduction",
        description: "Reproduce reported software bugs and verify fixes inside Docker execution environments.",
        badge: "SWE Reproduction"
      },
      {
        title: "Dynamic Multi-Agent Re-Planning",
        description: "Adapt execution plans autonomously when sub-agent tool executions encounter failures.",
        badge: "Re-Planning"
      }
    ]
  },
  "pydantic-ai": {
    longDescription: `**Pydantic AI** is a Python agent framework created by the creators of Pydantic.

Built specifically for production engineering teams, Pydantic AI applies the rigorous data validation, type safety, and dependency injection of Pydantic to agent creation, tool definitions, and structured LLM outputs.`,
    useCases: [
      {
        title: "Type-Safe Production Agent APIs",
        description: "Build FastAPI backend endpoints with strictly validated agent outputs and structured data.",
        badge: "Type-Safe"
      },
      {
        title: "Dependency Injection Tooling",
        description: "Inject database pools, HTTP clients, and authenticated sessions cleanly into agent tools.",
        badge: "Dependency Injection"
      },
      {
        title: "Pydantic Logfire Tracing",
        description: "Monitor agent decisions, token latencies, and tool calls with native Logfire observability.",
        badge: "Logfire"
      },
      {
        title: "Multi-Model Production Routing",
        description: "Swap between OpenAI, Anthropic, Gemini, Groq, and local Ollama endpoints with zero code changes.",
        badge: "Multi-LLM"
      }
    ]
  },
  "mastra": {
    longDescription: `**Mastra** is an open-source, TypeScript-first agentic framework for web and full-stack developers.

It provides modular primitives for defining agents, deterministic multi-step workflows, vector RAG pipelines, and integrated tool calling—all with a local development server, visual inspector, and native eval observability.`,
    useCases: [
      {
        title: "TypeScript Full-Stack AI Development",
        description: "Build production Next.js and Node.js applications with integrated agents and Zod schemas.",
        badge: "TypeScript"
      },
      {
        title: "Deterministic Workflow Graphs",
        description: "Orchestrate complex business logic with conditional branching, loops, and suspense in DAGs.",
        badge: "DAG Workflows"
      },
      {
        title: "Local Playground & Visual Tracing",
        description: "Inspect live agent execution graphs, tokens, and tool calls on a local development server.",
        badge: "Dev Server"
      },
      {
        title: "Hybrid Vector RAG Pipelines",
        description: "Ingest enterprise knowledge bases and query vector indices with built-in chunking loaders.",
        badge: "Hybrid RAG"
      }
    ]
  },
  "agentlite": {
    longDescription: `**AgentLite** is an open-source Python library developed by Salesforce AI Research designed to simplify the construction of task-oriented multi-agent systems.

It eliminates heavy abstraction bloat, providing clean abstractions for Manager-Worker hierarchies, group discussions, and tool binding.`,
    useCases: [
      {
        title: "Task-Oriented Team Orchestration",
        description: "Assemble custom agent teams with strict division of responsibilities and minimal code overhead.",
        badge: "Lightweight"
      },
      {
        title: "Manager-Worker Task Delegation",
        description: "Delegate high-level objectives from a manager agent down to specialized worker agents.",
        badge: "Hierarchy"
      },
      {
        title: "Academic Agent Benchmarking",
        description: "Rapidly prototype agent communication protocols and debate setups for research studies.",
        badge: "Research"
      },
      {
        title: "Micro-Agent Deployment",
        description: "Deploy lightweight agent microservices with sub-second initialization times.",
        badge: "Microservices"
      }
    ]
  },
  "agentscope": {
    longDescription: `**AgentScope** is an open-source multi-agent platform developed by Alibaba Damo Academy.

Designed for high concurrency, fault tolerance, and developer ergonomics, AgentScope provides an actor-based programming model, visual studio, and message hub for building multi-agent games, social simulations, and enterprise collaborative bots.`,
    useCases: [
      {
        title: "Large-Scale Social & Economic Simulation",
        description: "Simulate thousands of interacting agents in economic markets and virtual sandboxes.",
        badge: "Simulation"
      },
      {
        title: "Multi-Agent Roleplaying Games",
        description: "Deploy multiplayer AI gaming environments (Werewolf, Gomoku) with autonomous NPCs.",
        badge: "Gaming"
      },
      {
        title: "Actor-Based High Concurrency",
        description: "Process massive multi-agent message passing pipelines concurrently with fault tolerance.",
        badge: "Actor Model"
      },
      {
        title: "Visual Conversation Replay Studio",
        description: "Inspect multi-agent interaction histories and state transitions in an interactive GUI.",
        badge: "Visual Studio"
      }
    ]
  },
  "autoagents": {
    longDescription: `**AutoAgents** is an open-source multi-agent framework that automatically generates and coordinates specialized agent roles based on a user's task description.

Instead of requiring developers to manually define each agent persona, AutoAgents dynamically drafts team rosters, plans collaboration steps, and executes tasks collaboratively.`,
    useCases: [
      {
        title: "Zero-Config Dynamic Team Assembly",
        description: "Describe a project goal and let AutoAgents automatically draft and coordinate expert agent roles.",
        badge: "Role Synthesis"
      },
      {
        title: "Collaborative Plan Refinement",
        description: "Deliberate and refine execution strategies across synthesized architect and reviewer agents.",
        badge: "Deliberation"
      },
      {
        title: "Automated Tool Assignment",
        description: "Assign relevant computational tools to generated agent roles based on specialization.",
        badge: "Dynamic Tools"
      },
      {
        title: "Multi-Perspective Content Generation",
        description: "Draft, critique, and edit comprehensive technical reports with dynamic editorial teams.",
        badge: "Content Synthesis"
      }
    ]
  },
  "chateval": {
    longDescription: `**ChatEval** is an open-source multi-agent evaluation framework developed by researchers at Fudan University, NYU, and OpenBMB.

Instead of relying on a single LLM-as-a-judge, ChatEval deploys a diverse panel of agent referees that debate and deliberate to produce fair, multi-faceted evaluations with high human alignment.`,
    useCases: [
      {
        title: "Objective LLM Benchmark Evaluation",
        description: "Score model outputs through multi-agent debate, mitigating position and verbosity biases.",
        badge: "LLM Eval"
      },
      {
        title: "Multi-Perspective Content Scoring",
        description: "Audit marketing copy, legal documents, and translations using specialized referee panels.",
        badge: "Content Audit"
      },
      {
        title: "AI Safety & Alignment Deliberation",
        description: "Critique edge-case safety prompts and model responses through multi-agent debate.",
        badge: "Safety Eval"
      },
      {
        title: "Transparent Scoring Transcripts",
        description: "Review detailed debate transcripts showing individual referee rationales and voting records.",
        badge: "Debate Logs"
      }
    ]
  },
  "coala": {
    longDescription: `**CoALA** (Cognitive Architectures for Language Agents) is a foundational conceptual and software framework created by researchers from Princeton, Stanford, and DeepMind.

Drawing on cognitive science (ACT-R, Soar), CoALA systematizes language agents into modular components: Working Memory, Episodic/Semantic Long-Term Memory, Action Spaces, and Decision Cycles.`,
    useCases: [
      {
        title: "Cognitive Language Agent Architecture",
        description: "Structure agents with formal working memory, episodic archives, and procedural knowledge.",
        badge: "Cognitive Science"
      },
      {
        title: "Multi-Tier Memory Management",
        description: "Manage semantic vector search alongside episodic experience retrieval across sessions.",
        badge: "Memory Tiers"
      },
      {
        title: "Formal Decision Cycle Execution",
        description: "Implement proposal, evaluation, selection, and execution cycles for robust planning.",
        badge: "Decision Cycles"
      },
      {
        title: "Academic Reasoning Benchmarks",
        description: "Evaluate cognitive architecture designs across complex interactive reasoning benchmarks.",
        badge: "Research"
      }
    ]
  },
  "agentx": {
    longDescription: `**AgentX** is an open-source full-stack platform for designing, deploying, and managing multi-agent teams.

It offers real-time streaming collaboration, custom tool registries, visual conversation graphs, and enterprise role-based access control.`,
    useCases: [
      {
        title: "Cross-Functional Team Copilots",
        description: "Deploy specialized marketing, engineering, and sales agent teams in unified workspaces.",
        badge: "Team Copilots"
      },
      {
        title: "Real-Time WebSocket Streaming",
        description: "Stream multi-agent deliberation and tool execution outputs to web interfaces with zero lag.",
        badge: "WebSockets"
      },
      {
        title: "Enterprise OpenAPI Tool Integration",
        description: "Expose internal REST microservices and Python scripts as callable agent tools.",
        badge: "Tool Registry"
      },
      {
        title: "Role-Based Access Control (RBAC)",
        description: "Manage team permissions and isolated project workspaces with enterprise security.",
        badge: "Enterprise RBAC"
      }
    ]
  },
  "openagents": {
    longDescription: `**OpenAgents** is an open-source platform developed by researchers from HKU and XLang AI that unifies three core agent modalities: Data Agents, Plugins Agents, and Web Agents.`,
    useCases: [
      {
        title: "Interactive Data Analysis & Plotting",
        description: "Upload tabular datasets and execute Python data manipulation code conversationally.",
        badge: "Data Agent"
      },
      {
        title: "200+ Plugin Tool Calling",
        description: "Chain third-party APIs and real-world tools into unified automated pipelines.",
        badge: "Plugins Agent"
      },
      {
        title: "Autonomous Web Browsing",
        description: "Browse the live web, follow links, and synthesize cross-site findings autonomously.",
        badge: "Web Agent"
      },
      {
        title: "Language Agent Benchmarking",
        description: "Benchmark language agents across standardized real-world tool use environments.",
        badge: "Benchmarking"
      }
    ]
  },
  "taskingai": {
    longDescription: `**TaskingAI** is an open-source, enterprise-grade platform for native AI agent application development.

It unifies Model, Assistant, Retrieval, and Action pillars, allowing engineering teams to build, deploy, and scale multi-tenant agent systems with zero infrastructure friction.`,
    useCases: [
      {
        title: "Enterprise Agent Microservices",
        description: "Build scalable backend agent endpoints serving specialized internal enterprise workflows.",
        badge: "Enterprise Platform"
      },
      {
        title: "Multi-Tenant Vector RAG",
        description: "Manage isolated document retrieval collections with automated embedding and chunking.",
        badge: "Multi-Tenant RAG"
      },
      {
        title: "OpenAPI Tool Aggregation",
        description: "Convert internal enterprise REST microservices into callable AI actions seamlessly.",
        badge: "Action APIs"
      },
      {
        title: "Self-Hosted Docker Deployment",
        description: "Deploy the complete TaskingAI platform on private cloud infrastructure with full data ownership.",
        badge: "Self-Hosted"
      }
    ]
  },
  "swarmzero": {
    longDescription: `**SwarmZero** is an open-source framework for building decentralized swarms of autonomous AI agents with persistent episodic memory and shared tool registries.`,
    useCases: [
      {
        title: "Autonomous Swarm Coordination",
        description: "Deploy networks of specialized collaborative agents operating across distributed nodes.",
        badge: "Swarm Protocol"
      },
      {
        title: "Financial & Market Intelligence",
        description: "Coordinate news scrapers, financial models, and sentiment analyzers in a shared swarm.",
        badge: "Finance"
      },
      {
        title: "Distributed Memory Sharing",
        description: "Share long-term semantic embeddings and interaction histories across multi-agent nodes.",
        badge: "Shared Memory"
      },
      {
        title: "Agent Monetization Protocols",
        description: "Implement tokenized agent interactions and micro-payment settlement workflows.",
        badge: "Decentralized"
      }
    ]
  },
  "strix": {
    longDescription: `**Strix** is a trending open-source autonomous penetration testing agent designed to assist security researchers, red teams, and bug bounty hunters.

It plans exploitation vectors, commands standard security tools (nmap, ffuf, sqlmap, gobuster), analyzes target responses, and writes structured vulnerability reports with reproduction steps.`,
    useCases: [
      {
        title: "Autonomous Red Team Reconnaissance",
        description: "Automate initial attack surface discovery, port scanning, and vulnerability probing.",
        badge: "Autonomous Pentest"
      },
      {
        title: "Bug Bounty Vulnerability Discovery",
        description: "Discover OWASP Top 10 vulnerabilities and exposed administrative interfaces automatically.",
        badge: "Bug Bounty"
      },
      {
        title: "Proof-of-Concept Exploit Verification",
        description: "Generate and validate safe reproduction scripts to verify reported vulnerability findings.",
        badge: "PoC Validation"
      },
      {
        title: "Executive Markdown Report Generation",
        description: "Compile comprehensive security audit reports with CVSS severity scoring and remediation advice.",
        badge: "Reporting"
      }
    ]
  },
  "promptfoo": {
    longDescription: `**Promptfoo** is an open-source CLI and evaluation engine used by over 50,000 developers for LLM application security testing and automated red teaming.

It automatically generates adversarial probes (jailbreaks, prompt injections, PII leakage, SSRF) to audit AI applications, agent tools, and RAG pipelines in CI/CD.`,
    useCases: [
      {
        title: "Continuous CI/CD AI Red Teaming",
        description: "Automatically probe LLM endpoints for jailbreaks and prompt injections before merging pull requests.",
        badge: "CI/CD Red Teaming"
      },
      {
        title: "RAG & Indirect Prompt Injection Testing",
        description: "Test document retrieval pipelines against malicious payload injections embedded in untrusted texts.",
        badge: "RAG Security"
      },
      {
        title: "Visual Security Matrix Dashboards",
        description: "Compare vulnerability resistance and hallucination rates across multiple frontier foundation models.",
        badge: "Security Evals"
      },
      {
        title: "Automated Build Gating",
        description: "Fail CI test suites when security regressions or toxic response thresholds are breached.",
        badge: "Build Gates"
      }
    ]
  },
  "mindgard": {
    longDescription: `**Mindgard** is an enterprise AI cybersecurity platform created by world-leading cybersecurity researchers that automates security testing and continuous red teaming across foundation models and agent networks.`,
    useCases: [
      {
        title: "Enterprise AI Risk Auditing",
        description: "Benchmark third-party and internal LLMs against sophisticated zero-day adversarial attacks.",
        badge: "Threat Intelligence"
      },
      {
        title: "Agent Action Barrier Verification",
        description: "Verify that agents cannot be coerced into executing unauthorized tool calls or data deletions.",
        badge: "Agent Barrier"
      },
      {
        title: "OWASP LLM Top 10 Compliance",
        description: "Generate formal security compliance reports aligned with international regulatory frameworks.",
        badge: "Compliance"
      },
      {
        title: "Remediation & Defense Guidance",
        description: "Receive actionable filter rules and system prompt hardenings for identified vulnerabilities.",
        badge: "Remediation"
      }
    ]
  },
  "fiddler-guard": {
    longDescription: `**Fiddler AI Guard** is an enterprise security and observability guardrail agent that evaluates LLM prompts and responses in real time.

It intercepts harmful prompts, detects hallucinations and factual inaccuracies, blocks PII exposure, and enforces corporate safety policies before responses reach end users.`,
    useCases: [
      {
        title: "Sub-50ms Inline Safety Guardrails",
        description: "Intercept adversarial prompts and toxic responses with ultra-low latency inline evaluation.",
        badge: "Low Latency"
      },
      {
        title: "Real-Time Hallucination Detection",
        description: "Score response faithfulness against retrieved context documents and block ungrounded assertions.",
        badge: "Hallucinations"
      },
      {
        title: "Data Loss Prevention (DLP) Redaction",
        description: "Redact social security numbers, credit cards, and API secrets from prompts and responses.",
        badge: "PII DLP"
      },
      {
        title: "Enterprise Safety Drift Observability",
        description: "Monitor safety compliance trends and policy violations across production agent endpoints.",
        badge: "Observability"
      }
    ]
  },
  "llm-guard": {
    longDescription: `**LLM-Guard** is an open-source security toolkit developed by Protect AI designed to fortify LLM applications.

It provides over 30 modular input and output scanners to detect prompt injections, anonymize PII, block toxic language, check token ban lists, and sanitize generated code before runtime execution.`,
    useCases: [
      {
        title: "Modular Real-Time Input Sanitization",
        description: "Filter prompt injections, strip API keys, and sanitize user prompts before LLM inference.",
        badge: "Input Scanners"
      },
      {
        title: "Generated Code Safety Auditing",
        description: "Inspect agent-generated Python, JavaScript, and shell code for dangerous system invocations.",
        badge: "Code Safety"
      },
      {
        title: "PII Anonymization & De-Anonymization",
        description: "Replace personal names, phone numbers, and emails with synthetic placeholder tokens.",
        badge: "Anonymization"
      },
      {
        title: "High-Speed ONNX Local Inference",
        description: "Run security scanners locally on CPUs with sub-millisecond ONNX Runtime latency.",
        badge: "ONNX"
      }
    ]
  },
  "rebuff": {
    longDescription: `**Rebuff** is an open-source prompt injection detection framework that implements a multi-layered defense-in-depth architecture.

It combines heuristic filters, vector database similarity search of known attacks, dedicated LLM analyzers, and cryptographic canary tokens to catch adversarial prompt injections.`,
    useCases: [
      {
        title: "4-Layer Defense-in-Depth Shield",
        description: "Detect prompt injection attempts using heuristics, vector search, LLM analysis, and canaries.",
        badge: "4-Layer Shield"
      },
      {
        title: "Cryptographic Canary Token Leakage Detection",
        description: "Inject invisible canary tokens into prompts to detect when system instructions are exfiltrated.",
        badge: "Canary Tokens"
      },
      {
        title: "Shared Attack Vector Database",
        description: "Benefit from community-cached signatures of known jailbreaks and injection templates.",
        badge: "Vector DB"
      },
      {
        title: "Python & TypeScript SDK Integration",
        description: "Protect web applications and LangChain agent tools with lightweight client libraries.",
        badge: "SDKs"
      }
    ]
  },
  "nemo-guardrails": {
    longDescription: `**NeMo Guardrails** is an open-source toolkit developed by NVIDIA that allows developers to add programmable guardrails to conversational LLM systems.

Powered by Colang (a domain-specific modeling language), NeMo Guardrails defines safety boundaries, topical flows, execution constraints, and factual verification policies with deterministic reliability.`,
    useCases: [
      {
        title: "Programmable Colang Dialogue Flows",
        description: "Define deterministic conversational paths and guardrails in readable, declarative Colang syntax.",
        badge: "Colang"
      },
      {
        title: "Strict Topical Boundary Enforcement",
        description: "Ensure customer service bots stay strictly within defined product domains and brand guidelines.",
        badge: "Topical Rails"
      },
      {
        title: "Fact-Checking & Hallucination Rails",
        description: "Verify that generated statements are directly supported by ground-truth reference texts.",
        badge: "Fact-Checking"
      },
      {
        title: "Security & Execution Constraints",
        description: "Prevent malicious jailbreaks and enforce strict parameters on agent tool executions.",
        badge: "Security Rails"
      }
    ]
  },
  "mindsearch": {
    longDescription: `**MindSearch** is an open-source multi-agent search engine framework created by Shanghai AI Laboratory.

It mimics human cognitive research workflows by decomposing complex, open-ended research questions into a Directed Acyclic Graph (DAG) of sub-questions, deploying parallel WebSearch agents, and synthesizing massive multi-source evidence into structured reports.`,
    useCases: [
      {
        title: "Deep Web Investigations",
        description: "Decompose complex multi-hop research questions into search graphs and synthesize structured dossiers.",
        badge: "Search Graph"
      },
      {
        title: "Market & Competitor Intelligence",
        description: "Scrape and cross-verify industry news, quarterly earnings, and competitor product features.",
        badge: "Market Research"
      },
      {
        title: "Academic Fact Synthesis",
        description: "Attribute claims across multiple peer-reviewed papers with precise citation backlinks.",
        badge: "Fact-Checking"
      },
      {
        title: "Dynamic Query Expansion",
        description: "Iteratively generate follow-up search queries based on preliminary findings.",
        badge: "Query Expansion"
      }
    ]
  },
  "scispace": {
    longDescription: `**SciSpace** is an AI research workspace built to accelerate academic literature discovery and comprehension.

Indexing over 280 million research papers, SciSpace allows researchers to chat directly with complex PDFs, highlight equations and charts for plain-language breakdowns, and discover seminal papers through interactive citation networks.`,
    useCases: [
      {
        title: "Rapid Literature Matrix Extraction",
        description: "Generate structured comparison tables extracting methodologies, sample sizes, and findings across 50+ papers.",
        badge: "Literature Review"
      },
      {
        title: "Interactive PDF Formula Breakdown",
        description: "Highlight dense mathematical equations and algorithm steps for plain-English explanations.",
        badge: "PDF Copilot"
      },
      {
        title: "Hypothesis & Research Gap Discovery",
        description: "Uncover conflicting study results, unaddressed limitations, and emerging research niches.",
        badge: "Discovery"
      },
      {
        title: "Multi-Language Paper Translation",
        description: "Translate complex scientific literature into dozens of languages with domain terminology fidelity.",
        badge: "Translation"
      }
    ]
  },
  "scholarcy": {
    longDescription: `**Scholarcy** is an automated academic summarization engine that converts dense academic papers, reports, and textbook chapters into modular, interactive Summary Flashcards.

It automatically extracts key concepts, contributions, dataset references, and figure tables, enabling researchers to screen literature 10x faster.`,
    useCases: [
      {
        title: "Fast Literature Screening",
        description: "Screen dozens of candidate papers in minutes using structured, modular summary flashcards.",
        badge: "Flashcards"
      },
      {
        title: "Systematic Review Extraction",
        description: "Extract study populations, effect metrics, and methodology constraints automatically.",
        badge: "Systematic Reviews"
      },
      {
        title: "Table & Data Matrix Parsing",
        description: "Download extracted figures and statistical tables as structured Excel spreadsheets.",
        badge: "Table Extraction"
      },
      {
        title: "Reference Manager Export",
        description: "Export structured markdown summaries directly into Notion, Obsidian, and Zotero.",
        badge: "Zotero Sync"
      }
    ]
  },
  "tavily-agent": {
    longDescription: `**Tavily Agent** is a dedicated search and extraction engine designed from the ground up for LLM agents and autonomous research applications.

Rather than returning ad-heavy search links, Tavily extracts clean, factual markdown context, handles news filtering, and organizes cross-source answers specifically tailored for agent reasoning loops.`,
    useCases: [
      {
        title: "Autonomous Agent Web Grounding",
        description: "Provide AI agents with accurate, real-time facts and citations during execution loops.",
        badge: "Web Grounding"
      },
      {
        title: "Ad-Free Markdown Extraction",
        description: "Ingest clean, scraped markdown text from dozens of target web pages without boilerplate DOM noise.",
        badge: "Clean Markdown"
      },
      {
        title: "Temporal News & Date Filtering",
        description: "Filter web searches by custom date ranges and domain whitelists for precise factual accuracy.",
        badge: "News Filtering"
      },
      {
        title: "RAG Pipeline Query Synthesis",
        description: "Power production RAG systems with pre-synthesized multi-source answer summaries.",
        badge: "RAG Engine"
      }
    ]
  },
  "perplexity-agent": {
    longDescription: `**Perplexity Pro Agent** is a conversational discovery and research assistant that replaces traditional search engines with synthesized, fully cited answers.

Utilizing multi-step query generation, real-time web crawlers, academic index filtering, and code interpreter sandboxes, Perplexity investigates complex topics in depth.`,
    useCases: [
      {
        title: "Real-Time Fact Investigation",
        description: "Query breaking news, technical specifications, and market data with live verified web sources.",
        badge: "Live Search"
      },
      {
        title: "Academic Focus Investigation",
        description: "Filter research queries exclusively across peer-reviewed literature and arXiv preprints.",
        badge: "Academic Focus"
      },
      {
        title: "Computational Sandbox Verification",
        description: "Run live Python scripts to perform statistical calculations and render data charts.",
        badge: "Code Sandbox"
      },
      {
        title: "Superscript Citation Verification",
        description: "Trace every assertion back to its original source URL with verifiable inline citations.",
        badge: "Citations"
      }
    ]
  },
  "deepseek-r1-agent": {
    longDescription: `**DeepSeek-R1 Research Agent** is an open research agent architecture leveraging the frontier DeepSeek-R1 671B open reasoning model.

Using long-chain internal reasoning (Chain-of-Thought), this agent forms hypotheses, verifies mathematical assertions, searches external web indices, and compiles exhaustive analytical reports with zero proprietary lock-in.`,
    useCases: [
      {
        title: "Open Deep Technical Research",
        description: "Compile comprehensive 15-page analytical whitepapers with zero API cost using open weights.",
        badge: "Open Weights"
      },
      {
        title: "Mathematical Theorem Verification",
        description: "Formulate logical proofs and stress-test derivations in local Python sandbox environments.",
        badge: "Math Reasoning"
      },
      {
        title: "Long-Chain Hypothesis Stress-Testing",
        description: "Analyze complex scientific problems with extended multi-step internal reasoning rollouts.",
        badge: "Chain-of-Thought"
      },
      {
        title: "Self-Hosted Private Research",
        description: "Run exhaustive deep research workflows completely offline on private GPU clusters.",
        badge: "Self-Hosted"
      }
    ]
  },
  "genegpt": {
    longDescription: `**GeneGPT** is an open-source biomedical agent developed by researchers at the National Institutes of Health (NIH / NCBI).

By augmenting Large Language Models with specialized NCBI Entrez API tool-calling (BLAST, Gene, PubMed, ClinVar), GeneGPT resolves complex genetic nomenclature, chromosomal locations, and functional annotations accurately.`,
    useCases: [
      {
        title: "Genomic Variant Annotation",
        description: "Look up clinical significance and phenotype correlations for genetic variants without hallucination.",
        badge: "Genomics"
      },
      {
        title: "Biomedical Literature Cross-Referencing",
        description: "Connect specific gene symbols with recent PubMed clinical trial and preprint publications.",
        badge: "PubMed"
      },
      {
        title: "NCBI Web API Tool Orchestration",
        description: "Automate sequence alignment and coordinate lookups across NCBI Entrez database portals.",
        badge: "NCBI APIs"
      },
      {
        title: "Bioinformatics Pipeline Integration",
        description: "Integrate validated genomic entity extraction into automated bioinformatics pipelines.",
        badge: "Bioinformatics"
      }
    ]
  },
  "connected-papers": {
    longDescription: `**Connected Papers** is a visual literature mapping tool that builds interactive co-citation and bibliographic coupling graphs of academic fields.

Using citation overlap metrics, Connected Papers organizes papers by thematic similarity rather than just direct citations, revealing seminal prior works and breakthrough derivative papers.`,
    useCases: [
      {
        title: "Rapid Domain Onboarding",
        description: "Understand the foundational academic lineage of a new research field in minutes.",
        badge: "Domain Mapping"
      },
      {
        title: "Seminal Prior Works Discovery",
        description: "Surface the most cited foundational papers that shaped the field's paradigm.",
        badge: "Prior Works"
      },
      {
        title: "Derivative Papers & Survey Tracking",
        description: "Discover recent derivative works, benchmark studies, and comprehensive literature surveys.",
        badge: "Derivative Works"
      },
      {
        title: "Visual Citation Graphs",
        description: "Explore interactive node graphs clustering papers by mathematical similarity.",
        badge: "Graph Visualization"
      }
    ]
  },
  "litmaps": {
    longDescription: `**Litmaps** is an academic discovery and citation mapping platform that visualizes literature networks across chronological timelines.

Researchers can map seed papers against historical antecedents, see citation trajectories, and configure automated monitoring alerts that notify them whenever new related papers are published.`,
    useCases: [
      {
        title: "Chronological Citation Evolution",
        description: "Observe how foundational scientific theories evolved and diversified over chronological timelines.",
        badge: "Timelines"
      },
      {
        title: "Automated Publication Alerts",
        description: "Receive instant notifications when newly published preprints or papers cite your seed studies.",
        badge: "Citation Alerts"
      },
      {
        title: "Collaborative Lab Reading Maps",
        description: "Share interactive literature maps and reading bibliographies across research lab teams.",
        badge: "Lab Sharing"
      },
      {
        title: "Reference Manager Integration",
        description: "Sync discovered paper clusters directly with Zotero, Mendeley, and EndNote libraries.",
        badge: "Zotero Sync"
      }
    ]
  },
  "researchrabbit": {
    longDescription: `**ResearchRabbit** is a visual literature discovery platform widely known as the 'Spotify for Papers'.

Starting from a small collection of seed papers, ResearchRabbit algorithmically recommends seminal historical works, derivative developments, and co-author networks, transforming literature reviews into an intuitive visual journey.`,
    useCases: [
      {
        title: "Spotify-Style Paper Recommendations",
        description: "Expand 3 seed papers into a curated, relevant reading list of 100 publications automatically.",
        badge: "Smart Recs"
      },
      {
        title: "Author & Institution Collaboration Mapping",
        description: "Visualize co-authorship networks and discover leading research groups in emerging topics.",
        badge: "Author Graphs"
      },
      {
        title: "Two-Way Zotero Synchronization",
        description: "Synchronize saved paper collections seamlessly with your desktop Zotero library.",
        badge: "Zotero Sync"
      },
      {
        title: "Automated Research Digest Emails",
        description: "Get personalized weekly digest emails highlighting newly published papers matching your interests.",
        badge: "Digests"
      }
    ]
  },
  "julius-ai": {
    longDescription: `**Julius AI** is a leading AI data analyst that enables users to upload CSV, Excel, SQLite, and Google Sheets datasets and perform advanced statistical analysis, machine learning forecasting, and interactive chart plotting using plain English.

Julius writes and executes Python code in a secure sandbox, returning instant answers and visualizations.`,
    useCases: [
      {
        title: "Exploratory Tabular Data Analysis",
        description: "Upload raw sales and product usage CSVs to uncover trends, correlations, and anomalies.",
        badge: "Auto EDA"
      },
      {
        title: "Predictive Machine Learning Forecasting",
        description: "Train regression, classification, and time-series forecasting models conversationally.",
        badge: "Forecasting"
      },
      {
        title: "Publication-Grade Chart Plotting",
        description: "Generate beautiful, interactive Plotly and Seaborn visualizations for executive decks.",
        badge: "Visualization"
      },
      {
        title: "Python Code Transparency",
        description: "Inspect, copy, and export the exact Python data transformation code generated for each analysis.",
        badge: "Python Code"
      }
    ]
  },
  "defog": {
    longDescription: `**Defog** is an open-source enterprise Text-to-SQL engine powered by the SQLCoder model family.

Defog translates complex conversational business queries into dialect-accurate SQL for Snowflake, PostgreSQL, MySQL, BigQuery, and Databricks, maintaining high schema privacy by keeping data entirely within the enterprise perimeter.`,
    useCases: [
      {
        title: "Self-Serve Business Intelligence",
        description: "Empower non-technical stakeholders to query production data warehouses in plain English.",
        badge: "Text-to-SQL"
      },
      {
        title: "Embedded Product Analytics",
        description: "Integrate conversational analytics search bars directly inside customer-facing SaaS applications.",
        badge: "Embedded BI"
      },
      {
        title: "Multi-Dialect SQL Generation",
        description: "Generate complex queries with CTEs, window functions, and multi-table joins for Snowflake and BigQuery.",
        badge: "Multi-Dialect"
      },
      {
        title: "Zero Data Egress Privacy",
        description: "Deploy SQLCoder models on-premises ensuring underlying database data never leaves your infrastructure.",
        badge: "On-Premises"
      }
    ]
  },
  "data-copilot": {
    longDescription: `**Data-Copilot** is an open-source data agent developed by researchers at Zhejiang University.

Rather than relying on rigid predefined query functions, Data-Copilot autonomously synthesizes customized Python and visualization tools in real time to satisfy complex multi-dimensional user inquiries across disparate datasets.`,
    useCases: [
      {
        title: "Autonomous Tool Synthesis",
        description: "Synthesize customized Python data processing tools on demand to answer complex analytical questions.",
        badge: "Dynamic Tools"
      },
      {
        title: "Financial & Market Trend Modeling",
        description: "Auto-generate financial volatility indicators and interactive candlestick charts.",
        badge: "Finance"
      },
      {
        title: "Heterogeneous Dataset Merging",
        description: "Combine demographic, sales, and regional tables into unified analytical reports.",
        badge: "Data Fusion"
      },
      {
        title: "Multi-Table Data Benchmarking",
        description: "Benchmark autonomous tool-generation capabilities across complex multi-table datasets.",
        badge: "Research"
      }
    ]
  },
  "sheetai": {
    longDescription: `**SheetAI** is an AI-powered spreadsheet copilot that brings Large Language Model functions directly into Google Sheets and Microsoft Excel.

By introducing custom spreadsheet functions (like =SHEETAI(), =SHEETAI_BRAIN(), and =SHEETAI_LIST()), SheetAI enables users to clean messy data, generate complex Excel formulas, and enrich rows in bulk.`,
    useCases: [
      {
        title: "Bulk Data Cleaning & Normalization",
        description: "Standardize inconsistent country names, phone numbers, and job titles across thousands of rows.",
        badge: "Data Cleaning"
      },
      {
        title: "Automated Excel Formula Generation",
        description: "Generate nested INDEX/MATCH, XLOOKUP, and REGEXEXTRACT formulas from plain English descriptions.",
        badge: "Formulas"
      },
      {
        title: "Customer Feedback Categorization",
        description: "Classify thousands of survey response rows by sentiment, urgency, and topic automatically.",
        badge: "Enrichment"
      },
      {
        title: "Google Sheets & Excel Add-In",
        description: "Execute AI functions natively inside spreadsheets with custom formula cell bindings.",
        badge: "Spreadsheets"
      }
    ]
  },
  "dba-gpt": {
    longDescription: `**DBA-GPT** is an open-source autonomous database administration agent that monitors relational databases (PostgreSQL, MySQL, MariaDB).

By analyzing pg_stat_statements, slow query logs, and execution plans (EXPLAIN ANALYZE), DBA-GPT detects performance bottlenecks, generates optimal indexing recommendations, and triages locks and resource contention.`,
    useCases: [
      {
        title: "Autonomous Slow Query Tuning",
        description: "Diagnose query execution bottlenecks and generate optimal B-Tree, GIN, and partial index statements.",
        badge: "Query Tuning"
      },
      {
        title: "Resource & Lock Contention Triage",
        description: "Detect lock contention, deadlocks, and connection pool exhaustion before outages occur.",
        badge: "Lock Triage"
      },
      {
        title: "Database Parameter Tuning",
        description: "Optimize shared buffers, work_mem, and checkpoint intervals based on actual workload telemetry.",
        badge: "Config Tuning"
      },
      {
        title: "Safe Schema Migration Review",
        description: "Audit proposed DDL scripts for table-locking hazards and performance regressions.",
        badge: "DDL Safety"
      }
    ]
  },
  "text2sql": {
    longDescription: `**Text2SQL.ai** is a multi-dialect query generation agent that converts natural language requests into complex SQL statements, Regular Expressions, and Excel formulas.

Supporting PostgreSQL, MySQL, Oracle, MS SQL Server, Snowflake, BigQuery, and ClickHouse, it eliminates syntax struggles for data analysts and developers.`,
    useCases: [
      {
        title: "Fast Multi-Dialect SQL Drafting",
        description: "Write complex window functions, CTEs, and group by queries across 10+ SQL dialects.",
        badge: "Multi-SQL"
      },
      {
        title: "Legacy SQL Explanation",
        description: "Demystify complex stored procedures and multi-join queries with plain English explanations.",
        badge: "Explain SQL"
      },
      {
        title: "Regex Pattern Generation",
        description: "Build tricky email, URL, and currency validation regular expressions from natural language prompts.",
        badge: "Regex"
      },
      {
        title: "Excel & Sheets Formulas",
        description: "Generate complex spreadsheet calculation formulas without searching documentation.",
        badge: "Excel"
      }
    ]
  },
  "polymer": {
    longDescription: `**Polymer** is an automated Business Intelligence agent that converts unstructured spreadsheets (Excel, Google Sheets, Airtable) into interactive, searchable dashboards and data apps in seconds.

Utilizing an in-memory WebAssembly OLAP engine, Polymer automatically detects column data types, suggests relevant KPI cards, and builds interactive pivot visualizations without requiring SQL.`,
    useCases: [
      {
        title: "1-Click Automatic Dashboard Generation",
        description: "Transform uploaded CSV, Excel, and Airtable files into branded interactive client dashboards in seconds.",
        badge: "Instant BI"
      },
      {
        title: "WebAssembly High-Speed OLAP Filtering",
        description: "Filter and pivot across millions of spreadsheet cells instantly with zero load latency.",
        badge: "Wasm OLAP"
      },
      {
        title: "AI-Suggested KPI Insights",
        description: "Highlight revenue trends, churn risks, and performance outliers automatically.",
        badge: "KPI Insights"
      },
      {
        title: "Embeddable Data Apps",
        description: "Embed interactive searchable data portals directly into client dashboards and web portals.",
        badge: "Embeddable"
      }
    ]
  },
  "insightbase": {
    longDescription: `**InsightBase** is a conversational database copilot that connects directly to your SQL databases (PostgreSQL, MySQL, SQL Server, Snowflake).

Non-technical stakeholders can ask natural language questions in Slack or web dashboards, and InsightBase generates verified SQL queries, executes them securely, and returns formatted data tables and interactive charts.`,
    useCases: [
      {
        title: "Slack Conversational Analytics",
        description: "Ask ad-hoc business questions and receive interactive charts directly inside Slack channels.",
        badge: "Slack Bot"
      },
      {
        title: "Semantic Metric Learning",
        description: "Train the agent on company-specific business acronyms and custom revenue calculation formulas.",
        badge: "Semantic Layer"
      },
      {
        title: "Safe Read-Only Querying",
        description: "Enforce strict read-only database connections and role-based data access permissions.",
        badge: "Read-Only"
      },
      {
        title: "Self-Service Customer Lookups",
        description: "Enable customer success teams to check subscriber usage trends without engineering assistance.",
        badge: "Self-Service"
      }
    ]
  },
  "chatdata": {
    longDescription: `**ChatData** is an intelligent data analysis agent that enables users to have interactive conversations with structured data files (CSV, Excel, JSON, SQLite).

Powered by embedded DuckDB and ECharts, ChatData automatically cleans data, calculates complex aggregations, and generates beautiful interactive charts in seconds.`,
    useCases: [
      {
        title: "Fast Local Tabular Exploration",
        description: "Analyze large CSV and Parquet files in memory with embedded DuckDB speed.",
        badge: "DuckDB"
      },
      {
        title: "Instant Interactive Chart Plotting",
        description: "Plot bar, line, scatter, heatmap, and funnel charts from plain language requests.",
        badge: "ECharts"
      },
      {
        title: "Code-Free Pivot Calculations",
        description: "Aggregate multi-column groupings and calculate statistical summaries conversationally.",
        badge: "Pivot Tables"
      },
      {
        title: "Cleaned Data Export",
        description: "Download filtered, transformed, and normalized datasets as clean CSV and Excel files.",
        badge: "Export"
      }
    ]
  },
  "seek-ai": {
    longDescription: `**Seek AI** is an enterprise-grade generative AI platform for data teams.

Connecting directly to cloud data warehouses (Snowflake, BigQuery, Databricks, Redshift), Seek AI builds a customized semantic knowledge layer that captures internal company business jargon, complex join logic, and metric definitions to ensure 99%+ accurate SQL generation.`,
    useCases: [
      {
        title: "Enterprise Self-Service BI",
        description: "Enable hundreds of non-technical business users to ask complex ad-hoc data questions safely.",
        badge: "Enterprise BI"
      },
      {
        title: "Semantic Knowledge Engine",
        description: "Capture company-specific business jargon, complex join logic, and custom KPI definitions.",
        badge: "Knowledge Layer"
      },
      {
        title: "Data Engineering Ticket Deflection",
        description: "Reduce ad-hoc query requests submitted to central data engineering teams by up to 80%.",
        badge: "Ticket Deflection"
      },
      {
        title: "SOC 2 Type II Governed Access",
        description: "Enforce column-level data access governance and enterprise single sign-on security.",
        badge: "Governance"
      }
    ]
  },
  "rootly-ai": {
    longDescription: `**Rootly AI** is an automated incident management and SRE copilot integrated directly into Slack and Microsoft Teams.

When production incidents trigger, Rootly AI automatically provisions incident channels, pages the right on-call engineers, summarizes telemetry alerts from Datadog/CloudWatch, builds live incident timelines, and drafts comprehensive postmortem RCAs.`,
    useCases: [
      {
        title: "Outage War Room Orchestration",
        description: "Assemble on-call engineers, assign incident commander roles, and broadcast status updates.",
        badge: "Incident Command"
      },
      {
        title: "Automated Incident Timelines",
        description: "Capture critical terminal commands, graph snapshots, and decisions automatically during active outages.",
        badge: "Timelines"
      },
      {
        title: "1-Click Generative RCA Postmortems",
        description: "Draft blameless retrospective documents with root cause timelines and action items in minutes.",
        badge: "Postmortems"
      },
      {
        title: "Action Item Jira & Linear Sync",
        description: "Sync corrective action items identified in postmortems directly to sprint tracking backlogs.",
        badge: "Action Items"
      }
    ]
  },
  "sre-gpt": {
    longDescription: `**SRE-GPT** is an open-source Site Reliability Engineering copilot designed to accelerate mean time to resolution (MTTR).

By ingesting Prometheus metrics, OpenTelemetry distributed traces, and Loki log streams, SRE-GPT correlates anomalous spikes with recent git deployments, identifies the underlying service bottleneck, and suggests remediation runbooks.`,
    useCases: [
      {
        title: "Autonomous Production Alert Diagnosis",
        description: "Pinpoint the microservice and database query causing upstream HTTP 502/504 cascades.",
        badge: "Root Cause"
      },
      {
        title: "Log Anomaly Pattern Clustering",
        description: "Isolate novel error stack traces from normal application log streams automatically.",
        badge: "Log Clustering"
      },
      {
        title: "Deployment Diff Cross-Referencing",
        description: "Link latency degradation to specific commits and dependency bumps deployed in the last hour.",
        badge: "Deploy Diffs"
      },
      {
        title: "Automated Runbook Command Synthesis",
        description: "Generate safe diagnostic scripts and health check shell commands during active alerts.",
        badge: "Runbooks"
      }
    ]
  },
  "k8s-copilot": {
    longDescription: `**Kubernetes Copilot** (k8s-copilot) is an open-source command-line assistant written in Go that empowers DevOps engineers and cluster operators.

Powered by LLMs and direct Kubernetes API integrations, it diagnoses CrashLoopBackOff pods, audits manifest security postures, generates Helm charts, and recommends resource limit tuning.`,
    useCases: [
      {
        title: "Triage CrashLoopBackOff Pods",
        description: "Diagnose container restart loops, OOMKilled events, and missing ConfigMaps in seconds.",
        badge: "Pod Diagnostics"
      },
      {
        title: "Manifest & Helm Chart Generation",
        description: "Generate production-ready Kubernetes Deployments, Services, and Ingresses from text descriptions.",
        badge: "Helm Generation"
      },
      {
        title: "Cluster Security Posture Auditing",
        description: "Audit manifests for privilege escalation, missing network policies, and insecure capabilities.",
        badge: "Security Audit"
      },
      {
        title: "HPA & Resource Capacity Optimization",
        description: "Recommend CPU and memory request/limit tuning based on historical utilization telemetry.",
        badge: "Capacity"
      }
    ]
  },
  "cortex-ai": {
    longDescription: `**Cortex AI** is an autonomous cloud governance and FinOps optimization agent.

It continuously scans multi-cloud infrastructures (AWS, GCP, Azure), flags untagged and orphaned resources (unattached EBS volumes, idle load balancers), enforces security baselines, and generates pull requests to safely remediate cloud waste.`,
    useCases: [
      {
        title: "Automated Cloud Waste Remediation",
        description: "Reclaim thousands in monthly spend by identifying and terminating orphaned disks and idle test databases.",
        badge: "FinOps"
      },
      {
        title: "Mandatory Tagging Enforcement",
        description: "Ensure all deployed cloud resources have valid environment, owner, and cost-center tags.",
        badge: "Tagging"
      },
      {
        title: "Infrastructure Drift PR Generation",
        description: "Generate Terraform and Pulumi pull requests to align live cloud resources with IaC declarations.",
        badge: "IaC Sync"
      },
      {
        title: "Continuous CIS Benchmark Auditing",
        description: "Monitor adherence to CIS benchmarks, SOC 2, and ISO 27001 cloud security controls.",
        badge: "Compliance"
      }
    ]
  },
  "cloudcraft-ai": {
    longDescription: `**Cloudcraft AI** (by Datadog) is an intelligent cloud architecture modeling tool that generates interactive 3D AWS diagrams and real-time cost estimations from plain language architecture descriptions.

It reverse-engineers live AWS environments into isometric diagrams and exports validated Terraform code.`,
    useCases: [
      {
        title: "Interactive 3D Architecture Modeling",
        description: "Turn architectural specifications into beautiful 3D isometric system design diagrams.",
        badge: "3D Diagrams"
      },
      {
        title: "Live AWS Cost Forecasting",
        description: "Calculate monthly AWS infrastructure costs dynamically as you add or resize components.",
        badge: "Cost Modeling"
      },
      {
        title: "Live Cloud Reverse Engineering",
        description: "Scan existing AWS VPCs and auto-generate live architecture diagrams synchronized with reality.",
        badge: "VPC Reverse-Eng"
      },
      {
        title: "Terraform Infrastructure Export",
        description: "Export visual 3D system diagrams as validated Terraform infrastructure-as-code modules.",
        badge: "Terraform Export"
      }
    ]
  },
  "granola": {
    longDescription: `**Granola** is an AI notepad designed for professionals who like taking their own notes during meetings.

Instead of replacing the human with an automated bot joining the call, Granola sits natively on your Mac, transcribes meeting audio in the background, and seamlessly merges your handwritten bullet points with the full audio transcript to produce tailored meeting summaries.`,
    useCases: [
      {
        title: "Human-in-the-Loop Meeting Notes",
        description: "Merge personal bullet notes with audio transcripts to retain your individual voice and priorities.",
        badge: "Human-in-the-Loop"
      },
      {
        title: "Bot-Free Native Audio Capture",
        description: "Capture meetings locally on macOS with zero recording bots joining or disrupting calls.",
        badge: "Native Mac"
      },
      {
        title: "Tailored Summary Templates",
        description: "Apply structured templates for Sales Discovery, 1-on-1s, User Interviews, and Technical Specs.",
        badge: "Templates"
      },
      {
        title: "1-Click Slack & Notion Export",
        description: "Format and share finalized meeting action items directly into team Slack channels and Notion.",
        badge: "Integrations"
      }
    ]
  },
  "fathom-ai": {
    longDescription: `**Fathom AI** is a top-rated AI meeting assistant for video conference platforms (Zoom, Google Meet, Microsoft Teams).

It automatically records meetings, transcribes conversations with speaker identification, generates structured bullet-point summaries, and synchronizes meeting notes and follow-ups directly to HubSpot, Salesforce, and Notion.`,
    useCases: [
      {
        title: "Automated CRM Note Syncing",
        description: "Eliminate manual data entry by logging meeting summaries and action items directly to Salesforce and HubSpot.",
        badge: "CRM Sync"
      },
      {
        title: "1-Click Video Highlight Snippets",
        description: "Bookmark key customer quotes during live calls and share 30-second video clips with team members.",
        badge: "Highlights"
      },
      {
        title: "Multi-Language Call Transcription",
        description: "Transcribe and summarize customer conversations across 28+ international languages with high accuracy.",
        badge: "Multi-Language"
      },
      {
        title: "Team Meeting Semantic Search",
        description: "Search across hundreds of recorded team calls to find specific customer objections and feature requests.",
        badge: "Search"
      }
    ]
  },
  "limitless": {
    longDescription: `**Limitless** is a personalized AI memory assistant that pairs desktop screen/audio capture with a lightweight wearable pendant.

Designed to overcome human memory constraints, Limitless securely transcribes in-person and digital conversations, structures daily context, and allows you to instantly ask questions about past meetings, discussions, and browsing history.`,
    useCases: [
      {
        title: "Pendant In-Person Conversation Capture",
        description: "Transcribe in-person meetings, conferences, and hallway syncs via the lightweight wearable pendant.",
        badge: "Wearable"
      },
      {
        title: "Meeting Preparation Briefings",
        description: "Review past commitments and discussion history automatically before walking into client meetings.",
        badge: "Prep Briefings"
      },
      {
        title: "Confidential Compute Privacy",
        description: "Store personal conversational data with end-to-end encryption in secure hardware enclaves.",
        badge: "Confidential AI"
      },
      {
        title: "Daily Work Action Extraction",
        description: "Aggregate action items, promises, and tasks mentioned across all daily interactions into a single list.",
        badge: "Action Items"
      }
    ]
  },
  "saner-ai": {
    longDescription: `**Saner.ai** is an AI-powered personal productivity workspace designed for entrepreneurs, knowledge workers, and individuals with ADHD.

Rather than forcing users into rigid hierarchical folders, Saner.ai provides a frictionless canvas where messy thoughts can be captured instantly, connected automatically by semantic AI, and scheduled onto an intuitive daily planner.`,
    useCases: [
      {
        title: "ADHD-Friendly Frictionless Capture",
        description: "Capture disorganized thoughts instantly on desktop or mobile without worrying about folders.",
        badge: "ADHD Focus"
      },
      {
        title: "AI Daily Task Planning",
        description: "Convert chaotic brain-dumps into structured, prioritized daily agendas automatically.",
        badge: "Daily Planner"
      },
      {
        title: "Associative Semantic Recall",
        description: "Discover connections between past notes and current projects through semantic similarity.",
        badge: "Associative Recall"
      },
      {
        title: "Split-Screen Distraction-Free Workspace",
        description: "Keep reference notes and conversational AI assistant open side-by-side without context switching.",
        badge: "Minimalist UI"
      }
    ]
  },
  "otter-ai": {
    longDescription: `**Otter.ai** is an established speech intelligence and meeting copilot platform.

OtterPilot automatically joins scheduled Zoom, Google Meet, and Microsoft Teams meetings to transcribe conversations in real time, take screenshot captures of presentation slides, and generate condensed 30-second summary outlines with action items.`,
    useCases: [
      {
        title: "Live Speech-to-Text Transcription",
        description: "Generate real-time speaker-labeled transcripts during executive syncs and team standups.",
        badge: "Live Transcription"
      },
      {
        title: "Automated Slide Capture Sync",
        description: "Capture presentation slides automatically and insert images alongside corresponding transcript timestamps.",
        badge: "Slide Capture"
      },
      {
        title: "Post-Meeting 30-Second Outlines",
        description: "Distribute structured summary bullet points and assigned action items to meeting attendees.",
        badge: "Summary Outlines"
      },
      {
        title: "Otter Chat Workspace Q&A",
        description: "Ask questions conversationally to search across months of recorded team discussions.",
        badge: "Otter Chat"
      }
    ]
  },
  "flux": {
    longDescription: `**FLUX.1** is a state-of-the-art open-weights text-to-image foundation model family developed by Black Forest Labs (the original creators of Stable Diffusion).

Built with a 12-billion parameter rectified flow transformer architecture, FLUX.1 sets a new benchmark in prompt adherence, photorealism, complex typography rendering, and human anatomy fidelity.`,
    useCases: [
      {
        title: "Commercial Typography & Graphic Design",
        description: "Synthesize high-resolution marketing graphics with perfectly spelled text and logo layouts.",
        badge: "Typography"
      },
      {
        title: "Photorealistic Anatomy & Scene Synthesis",
        description: "Generate complex human portraits with accurate hands, lighting, and environmental reflections.",
        badge: "Photorealism"
      },
      {
        title: "Flow Matching Diffusion Pipeline",
        description: "Deploy 12B parameter rectified flow transformers with high sampling efficiency.",
        badge: "Flow Matching"
      },
      {
        title: "Custom LoRA Fine-Tuning",
        description: "Train specialized character, architectural, and artistic fine-tunes on top of FLUX.1 [dev].",
        badge: "LoRA Training"
      }
    ]
  },
  "suno": {
    longDescription: `**Suno AI** is a generative music platform that produces radio-quality songs—complete with realistic vocal performances, dynamic lyrical phrasing, and rich multi-instrumental arrangements—from simple text prompts.

Supporting any genre from pop and synthwave to classical and metal, Suno enables creators to produce original audio compositions in seconds.`,
    useCases: [
      {
        title: "Full-Length Multi-Genre Music Synthesis",
        description: "Generate complete 3-minute songs with vocals, harmonies, and dynamic instrumental arrangements.",
        badge: "Full Song"
      },
      {
        title: "Nuanced Singing Vocals in 50+ Languages",
        description: "Synthesize expressive singing vocal tracks matching specified styles and emotional deliveries.",
        badge: "Vocals"
      },
      {
        title: "Audio Stem Separation",
        description: "Separate generated tracks into isolated vocal and instrumental stems for DAW mixing.",
        badge: "Stem Split"
      },
      {
        title: "Video Game & Film Soundtracks",
        description: "Compose custom background scores, intros, and credits music from thematic descriptions.",
        badge: "Soundtracks"
      }
    ]
  },
  "udio": {
    longDescription: `**Udio** is a state-of-the-art AI music creation platform developed by former Google DeepMind researchers.

Known for high audio fidelity, nuanced vocal clarity, and granular audio editing tools, Udio allows musicians and creators to compose multi-section songs, extend intros/outros, remix audio stems, and fine-tune lyrical timing.`,
    useCases: [
      {
        title: "High-Fidelity 48kHz Stereo Audio",
        description: "Produce pristine, professional studio-quality audio tracks across complex musical genres.",
        badge: "High-Fidelity"
      },
      {
        title: "Section-by-Section Song Composition",
        description: "Build songs iteratively by chaining custom intros, verses, chorus drops, and solos.",
        badge: "Songwriting"
      },
      {
        title: "Granular Audio Inpainting & Remixing",
        description: "Select specific audio regions to regenerate mispronounced lyrics or swap guitar riffs.",
        badge: "Inpainting"
      },
      {
        title: "DAW Stem Export",
        description: "Export high-resolution vocal, drum, bass, and synth stems for post-production in professional DAWs.",
        badge: "DAW Stems"
      }
    ]
  },
  "elevenlabs-agent": {
    longDescription: `**ElevenLabs Conversational Agent** is a developer platform that enables the creation of real-time, ultra-low latency voice AI agents.

Combining ElevenLabs' expressive speech synthesis, real-time speech recognition, and custom LLM reasoning pipelines, it powers interactive voice characters, customer support callers, and gaming NPCs capable of natural turn-taking.`,
    useCases: [
      {
        title: "Sub-400ms Real-Time Voice Conversations",
        description: "Deliver human-level conversational turn-taking with ultra-low latency WebSockets streaming.",
        badge: "Low Latency"
      },
      {
        title: "Expressive Emotional Speech Synthesis",
        description: "Inflect voice tone, laughter, whisper, and emphasis to match conversational context.",
        badge: "Emotional TTS"
      },
      {
        title: "Interactive Gaming Characters & NPCs",
        description: "Power dynamic video game characters capable of voice dialogue, lore recall, and reactions.",
        badge: "Gaming NPCs"
      },
      {
        title: "Conversational Language Tutors",
        description: "Build interactive language practice partners with pronunciation feedback and accent correction.",
        badge: "Language Tutors"
      }
    ]
  },
  "svd": {
    longDescription: `**Stable Video Diffusion** (SVD) is an open-weights latent video generation model created by Stability AI.

By training temporal attention layers on top of high-resolution 2D diffusion models, SVD synthesizes smooth 25-frame video animations from a single source image, respecting realistic camera motion, 3D physics, and lighting consistency.`,
    useCases: [
      {
        title: "High-Resolution Image-to-Video Animation",
        description: "Animate static photography, portraits, and landscapes into smooth cinematic video clips.",
        badge: "Image-to-Video"
      },
      {
        title: "Camera Motion Bucket Control",
        description: "Regulate camera pan, tilt, and zoom intensity to match dramatic storyboarding requirements.",
        badge: "Camera Control"
      },
      {
        title: "VFX & Concept Art Pre-Visualization",
        description: "Generate 3D camera fly-throughs for film and video game pitch animatics.",
        badge: "Concept Art"
      },
      {
        title: "Local GPU ComfyUI Video Pipelines",
        description: "Run private video diffusion pipelines on local NVIDIA GPUs with ComfyUI node workflows.",
        badge: "Open Weights"
      }
    ]
  },
  "vapi": {
    longDescription: `**Vapi** is a developer-first Voice AI platform that orchestrates end-to-end telephone and web voice agents.

By solving the complex networking, audio packetization, and latency synchronization between ASR (Deepgram), LLMs (Groq/Claude/OpenAI), and TTS (Cartesia/ElevenLabs), Vapi delivers sub-500ms voice interactions over PSTN telephony and WebRTC.`,
    useCases: [
      {
        title: "Inbound Call Center Telephony Triage",
        description: "Answer incoming support phone calls, verify customer identity, and resolve tier-1 inquiries.",
        badge: "Telephony"
      },
      {
        title: "Sub-500ms Conversational Latency",
        description: "Orchestrate ultra-fast ASR, LLM, and TTS pipelines for natural vocal turn-taking over phones.",
        badge: "Sub-500ms"
      },
      {
        title: "Live Serverless Webhook Tool Calling",
        description: "Fetch live database records and book appointments via webhooks during active phone calls.",
        badge: "Tool Calling"
      },
      {
        title: "Outbound Service Reminders",
        description: "Automate outbound doctor, dental, and delivery appointment confirmations and reschedules.",
        badge: "Outbound Calls"
      }
    ]
  },
  "bland-ai": {
    longDescription: `**Bland.ai** is an enterprise phone automation platform that enables businesses to deploy autonomous AI agents capable of sending and receiving millions of simultaneous phone calls.

With realistic latency, human-like verbal cadence, dynamic transfers, and deep CRM integrations, Bland handles customer service, lead qualification, and appointment booking at scale.`,
    useCases: [
      {
        title: "Millions of Concurrent Telephone Calls",
        description: "Scale high-volume outbound and inbound voice operations without call center staffing limits.",
        badge: "High Scale"
      },
      {
        title: "Instant Inbound Lead Qualification",
        description: "Call website leads within seconds to qualify purchasing intent and book sales demos.",
        badge: "Lead Qual"
      },
      {
        title: "Branching Conversational Pathways",
        description: "Design deterministic decision trees guiding how the agent navigates complex customer inquiries.",
        badge: "Pathways"
      },
      {
        title: "Live Call Transfer & CRM Logging",
        description: "Transfer qualified callers to human reps and automatically log call recordings to Salesforce.",
        badge: "CRM Sync"
      }
    ]
  },
  "retell-ai": {
    longDescription: `**Retell AI** is a voice API platform engineered for ultra-low latency voice agents over telephony and web applications.

It allows developers to bring their own custom LLM backend via WebSocket streaming, offering fine-grained control over turn-taking, backchanneling ('uh-huh', 'got it'), ambient noise suppression, and automated phone number provisioning.`,
    useCases: [
      {
        title: "Bring Your Own LLM (BYO-LLM) Architecture",
        description: "Stream custom reasoning backends and fine-tuned models directly into voice call pipelines.",
        badge: "BYO-LLM"
      },
      {
        title: "Natural Backchanneling & Interruptions",
        description: "Provide human-like conversation fillers (uh-huh, got it) and handle mid-sentence user interruptions.",
        badge: "Turn-Taking"
      },
      {
        title: "Healthcare Patient Scheduling",
        description: "Collect patient intake information, verify insurance eligibility, and schedule clinic appointments.",
        badge: "Healthcare"
      },
      {
        title: "Hospitality & Restaurant Bookings",
        description: "Take table reservations and answer menu questions during high-volume dining hours.",
        badge: "Hospitality"
      }
    ]
  },
  "fin-ai": {
    longDescription: `**Fin AI Agent** is Intercom's customer service resolution agent designed specifically to handle complex support inquiries without human intervention.

Powered by frontier LLMs and strict grounding on your public and private knowledge base articles, Fin delivers 50%+ resolution rates across complex customer questions with zero hallucinations.`,
    useCases: [
      {
        title: "50%+ Automated Support Resolution",
        description: "Resolve tier-1 and tier-2 customer support inquiries automatically with verified knowledge.",
        badge: "Resolution Agent"
      },
      {
        title: "Zero-Hallucination Knowledge Grounding",
        description: "Admit knowledge boundaries gracefully rather than guessing or hallucinating inaccurate policies.",
        badge: "Strict Grounding"
      },
      {
        title: "Transactional Customer Account Actions",
        description: "Process refunds, verify shipping statuses, and update account settings via API actions.",
        badge: "Actions"
      },
      {
        title: "Seamless Human Support Handoff",
        description: "Pass unresolved tickets to human support reps with structured conversation summaries.",
        badge: "Human Handoff"
      }
    ]
  },
  "ada": {
    longDescription: `**Ada Support** is an enterprise customer service automation platform that powers autonomous resolution agents across messaging, email, and voice channels.

Connected to enterprise systems (Zendesk, Salesforce, Shopify), Ada reasons through complex multi-turn inquiries, executes authenticated account changes, and resolves up to 80% of customer service inquiries automatically.`,
    useCases: [
      {
        title: "Omnichannel Enterprise Resolution",
        description: "Provide unified 24/7 customer service across web chat, SMS, WhatsApp, email, and voice telephony.",
        badge: "Omnichannel"
      },
      {
        title: "Enterprise System Action Execution",
        description: "Connect to Zendesk, Salesforce, and custom APIs to cancel subscriptions and process claims.",
        badge: "Enterprise RPA"
      },
      {
        title: "Global Multilingual Support in 50+ Languages",
        description: "Translate and answer customer questions with native cultural nuances and terminology.",
        badge: "Multilingual"
      },
      {
        title: "SOC 2 & HIPAA Enterprise Compliance",
        description: "Meet stringent enterprise security, data privacy, and regulatory audit standards.",
        badge: "Compliance"
      }
    ]
  },
  "firecrawl-agent": {
    longDescription: `**Firecrawl Agent** is an open-source web crawler and scraper designed specifically for AI applications and LLM context pipelines.

Given any URL, Firecrawl navigates subpages, executes dynamic client-side JavaScript, solves bot protections, strips ads and navigation DOM headers, and outputs clean, structured markdown.`,
    useCases: [
      {
        title: "RAG Documentation Crawling",
        description: "Crawl entire documentation portals and convert subpages into clean, token-efficient markdown for RAG.",
        badge: "RAG Ingestion"
      },
      {
        title: "Structured Schema Data Extraction",
        description: "Extract structured product catalogs and pricing tables conforming to custom JSON schemas.",
        badge: "JSON Extraction"
      },
      {
        title: "Dynamic JavaScript Bypass",
        description: "Scrape single-page applications (React/Vue) by rendering full client-side DOM states.",
        badge: "JS Rendering"
      },
      {
        title: "Self-Hosted Crawler Deployment",
        description: "Run private, self-hosted web scraping clusters on internal infrastructure via Docker.",
        badge: "Self-Hosted"
      }
    ]
  },
  "mind2web": {
    longDescription: `**Mind2Web** is an open-source research dataset and agentic framework created by researchers at The Ohio State University.

Addressing the challenge of building generalist web agents, Mind2Web standardizes complex multi-domain website interactions (e-commerce, social media, government portals) to train and evaluate vision-language agents on diverse real-world tasks.`,
    useCases: [
      {
        title: "Generalist Web Agent Pre-Training",
        description: "Train multimodal agents on diverse real-world web navigation trajectories and action sequences.",
        badge: "Pre-Training"
      },
      {
        title: "Cross-Domain Web RPA Benchmarking",
        description: "Evaluate vision-language agents across e-commerce, travel, and enterprise software portals.",
        badge: "Benchmarking"
      },
      {
        title: "DOM & Screenshot Element Grounding",
        description: "Map natural language commands to precise click, type, and select actions on live web pages.",
        badge: "Grounding"
      },
      {
        title: "Autonomous Web Usability Auditing",
        description: "Identify confusing UI layouts and accessibility barriers that hinder automated navigation.",
        badge: "Usability"
      }
    ]
  },
  "omniparser": {
    longDescription: `**OmniParser** is an open-source screen parsing agent created by Microsoft Research.

Designed to bridge the perception gap for GUI agents, OmniParser analyzes arbitrary UI screenshots (web browsers, mobile apps, desktop software) to detect interactable icons, buttons, and text fields, producing structured bounding boxes and functional descriptions that vision models can accurately click.`,
    useCases: [
      {
        title: "GUI Agent Vision Perception Layer",
        description: "Feed structured bounding boxes and icon semantics into vision-language models for accurate clicking.",
        badge: "Vision GUI"
      },
      {
        title: "Set-of-Mark Element Labeling",
        description: "Overlay numeric bounding boxes onto screenshots to allow LLMs to specify click targets by ID.",
        badge: "Set-of-Mark"
      },
      {
        title: "Legacy Desktop Software RPA",
        description: "Operate legacy desktop applications that lack native accessibility tree APIs through pure vision.",
        badge: "Desktop RPA"
      },
      {
        title: "Cross-Platform UI Detection",
        description: "Parse UI elements across Windows, macOS, Android, iOS, and complex web applications consistently.",
        badge: "Cross-Platform"
      }
    ]
  },
  "appagent": {
    longDescription: `**AppAgent** is an open-source multimodal agent framework created by Tencent AI Lab designed to operate smartphone applications autonomously.

By interacting with Android devices via standard Android Debug Bridge (ADB) touch gestures (tap, swipe, long-press, drag), AppAgent explores smartphone apps autonomously, builds visual knowledge graphs, and executes complex tasks across 50+ mobile apps.`,
    useCases: [
      {
        title: "Autonomous Mobile App Exploration",
        description: "Explore smartphone apps automatically to discover UI navigation paths and build visual element maps.",
        badge: "Exploration"
      },
      {
        title: "Native Android Touch Automation",
        description: "Execute multi-step tasks using native tap, swipe, long-press, and drag gestures via ADB.",
        badge: "ADB Touch"
      },
      {
        title: "Automated Mobile E2E Testing",
        description: "Verify mobile application releases by running autonomous end-to-end task validations.",
        badge: "Mobile QA"
      },
      {
        title: "Natural Language Mobile Voice Tasks",
        description: "Translate high-level spoken instructions into physical smartphone app actions.",
        badge: "Voice-to-Touch"
      }
    ]
  },
  "agentql": {
    longDescription: `**AgentQL** is a semantic web automation framework and query language created to eliminate the fragility of traditional CSS/XPath selectors.

By querying web pages with semantic natural-language definitions, AgentQL automatically resolves matching DOM elements even when underlying HTML structures, class names, and responsive layouts change.`,
    useCases: [
      {
        title: "Resilient Web Data Extraction",
        description: "Scrape dynamic e-commerce catalogs and pricing tables with scripts that never break on redesigns.",
        badge: "Resilient Scraping"
      },
      {
        title: "Semantic Playwright Automation",
        description: "Wrap Playwright test scripts with semantic element locators that describe human intent.",
        badge: "Semantic Playwright"
      },
      {
        title: "Self-Healing Form Navigation",
        description: "Locate and submit form inputs across varying enterprise portals without hardcoded selectors.",
        badge: "Self-Healing"
      },
      {
        title: "Interactive Chrome DevTools Querying",
        description: "Test semantic selectors live in Chrome DevTools using the official AgentQL browser extension.",
        badge: "DevTools Extension"
      }
    ]
  },
  "steel-ai": {
    longDescription: `**Steel AI** is an open-source cloud browser infrastructure platform engineered specifically for autonomous AI agents.

Providing ephemeral and persistent remote browser sessions via WebSocket/CDP protocols, Steel handles fingerprint masking, cookie persistence, CAPTCHA solving, and session replay recording so developers can scale fleets of web agents reliably.`,
    useCases: [
      {
        title: "Scalable Cloud Browser Infrastructure",
        description: "Spin up hundreds of isolated cloud browser sandboxes in parallel for autonomous agent fleets.",
        badge: "Cloud Browsers"
      },
      {
        title: "Anti-Detect Fingerprint Masking",
        description: "Bypass anti-bot systems with randomized canvas fingerprints, user agents, and rotating proxies.",
        badge: "Anti-Detect"
      },
      {
        title: "Persistent Authenticated Sessions",
        description: "Maintain authenticated cookies and local storage across recurring agent workflow runs.",
        badge: "Persistent Sessions"
      },
      {
        title: "Session Video Replays & Logs",
        description: "Record full video playback and DOM snapshots of agent executions for debugging and compliance.",
        badge: "Session Replay"
      }
    ]
  },
  "multion": {
    longDescription: `**MultiOn** is an autonomous web agent platform and developer API that translates high-level user commands into multi-step actions across the live internet.

Whether ordering food on DoorDash, booking flights on Expedia, or posting job listings on LinkedIn, MultiOn navigates dynamic web interfaces, handles logins and payment screens, and confirms completion.`,
    useCases: [
      {
        title: "Autonomous E-Commerce Purchasing",
        description: "Search, compare prices, select items, and proceed to checkout across online marketplaces.",
        badge: "Purchasing"
      },
      {
        title: "Flight & Travel Reservation Booking",
        description: "Navigate airline booking portals, select preferred flight times and seats, and reserve itineraries.",
        badge: "Travel Booking"
      },
      {
        title: "Multi-Step Form & Job Posting",
        description: "Fill out intricate multi-page application forms across diverse recruitment and partner portals.",
        badge: "Form Automation"
      },
      {
        title: "Agentic Action APIs",
        description: "Integrate autonomous browser actions into custom software products via Python and Node.js SDKs.",
        badge: "Action API"
      }
    ]
  },
  "gitray": {
    longDescription: `**GitRay** is an open-source GitHub App and code review bot that analyzes pull requests for security vulnerabilities, logic bugs, performance regressions, and architectural inconsistencies.

It leaves inline GitHub review comments with one-click committable diff suggestions.`,
    useCases: [
      {
        title: "Automated Pull Request Reviews",
        description: "Analyze every PR automatically and leave inline comments explaining potential logic flaws.",
        badge: "PR Review"
      },
      {
        title: "1-Click Committable Code Diffs",
        description: "Provide exact syntax suggestions that authors can apply directly from GitHub review interfaces.",
        badge: "Committable Diffs"
      },
      {
        title: "Security & Secret Leak Detection",
        description: "Flag hardcoded tokens, SQL injection risks, and insecure dependency patterns in PR diffs.",
        badge: "Security Audit"
      },
      {
        title: "Custom Repository Rule Enforcement",
        description: "Enforce company-specific architectural patterns and style conventions on incoming PRs.",
        badge: "Rule Engine"
      }
    ]
  },
  "codegeex": {
    longDescription: `**CodeGeeX** is an open-source multilingual code generation model and coding assistant developed by Tsinghua University and Zhipu AI.

Supporting over 100 programming languages, CodeGeeX specializes in cross-language code translation, in-editor code completions, automated docstring synthesis, and bug fixing across VS Code and JetBrains IDEs.`,
    useCases: [
      {
        title: "Multilingual Code Generation",
        description: "Synthesize idiomatic code across 100+ languages including Python, C++, Java, Go, Rust, and SQL.",
        badge: "100+ Languages"
      },
      {
        title: "Cross-Language Code Translation",
        description: "Translate legacy codebases from Java or C++ into modern Rust or Go while preserving logic.",
        badge: "Code Translation"
      },
      {
        title: "On-Premises Private Code Completion",
        description: "Host open-weights model weights locally on private enterprise servers for strict IP protection.",
        badge: "On-Premises"
      },
      {
        title: "IDE Completion & Inline Chat",
        description: "Accelerate development inside VS Code and JetBrains IDEs with intelligent line completions.",
        badge: "IDE Extension"
      }
    ]
  },
  "cyberstrike": {
    longDescription: `**CyberStrike AI** is an autonomous adversary emulation platform designed for enterprise red teams and SOC blue teams.

Mapped to the MITRE ATT&CK framework, CyberStrike autonomously models realistic Advanced Persistent Threat (APT) attack chains—from initial access and privilege escalation to lateral movement and data staging—to validate enterprise detection engineering.`,
    useCases: [
      {
        title: "MITRE ATT&CK Adversary Emulation",
        description: "Simulate multi-stage APT attack chains autonomously across staging environments.",
        badge: "MITRE ATT&CK"
      },
      {
        title: "SOC Detection Gap Analysis",
        description: "Validate whether enterprise SIEM and EDR rules detect lateral movement and credential dumping.",
        badge: "Detection QA"
      },
      {
        title: "Continuous Red Team Exercises",
        description: "Run scheduled adversary emulation campaigns to maintain continuous defense readiness.",
        badge: "Red Teaming"
      },
      {
        title: "Executive Threat Readiness Metrics",
        description: "Generate kill-chain defense coverage scorecards for CISOs and security leadership.",
        badge: "Reporting"
      }
    ]
  },
  "runreveal-ai": {
    longDescription: `**RunReveal AI** is an open-source security data and log intelligence platform built on top of ClickHouse.

It ingests high-volume cloud security telemetry (AWS CloudTrail, GitHub Audit, Okta, Google Workspace), provides autonomous SQL query assistance for threat hunters, and detects credential abuse and suspicious API access in real time.`,
    useCases: [
      {
        title: "ClickHouse Security Telemetry Analysis",
        description: "Store and query terabytes of CloudTrail, Okta, and GitHub logs with ultra-fast ClickHouse SQL.",
        badge: "ClickHouse"
      },
      {
        title: "Compromised Credential Investigation",
        description: "Trace all API operations performed by suspicious IAM roles or stolen session tokens.",
        badge: "Threat Hunting"
      },
      {
        title: "Autonomous Query Synthesis",
        description: "Convert natural language security questions into optimized ClickHouse analytical queries.",
        badge: "SQL Copilot"
      },
      {
        title: "Real-Time Cloud Threat Detections",
        description: "Trigger real-time alerts on MFA fatigue attacks, mass repository downloads, and privilege changes.",
        badge: "Detections"
      }
    ]
  },
  "policheck": {
    longDescription: `**PoliCheck** is an open-source cloud IAM security agent that analyzes complex AWS, GCP, and Azure policy hierarchies.

By inspecting actual CloudTrail API usage alongside active IAM policies, PoliCheck identifies unused wildcard permissions, detects privilege escalation paths, and automatically writes minimal, least-privilege IAM policies.`,
    useCases: [
      {
        title: "Automated Least-Privilege IAM Synthesis",
        description: "Generate minimal IAM policies based on actual observed CloudTrail API invocations.",
        badge: "Least Privilege"
      },
      {
        title: "Privilege Escalation Path Detection",
        description: "Uncover hidden role assumption paths that could allow non-admin users to elevate to administrators.",
        badge: "Escalation Paths"
      },
      {
        title: "Wildcard Permission Elimination",
        description: "Replace dangerous administrative wildcards with surgical action permission arrays.",
        badge: "Wildcard Cleanup"
      },
      {
        title: "CI/CD IAM Policy Gating",
        description: "Verify Terraform IAM changes in pull requests against OPA Rego compliance baselines.",
        badge: "CI/CD Gating"
      }
    ]
  },
  "driftctl-ai": {
    longDescription: `**Driftctl AI** is an open-source CLI and automation agent that tracks, measures, and remediates drift between your Infrastructure-as-Code (Terraform, OpenTofu) codebase and your actual live cloud environment.

It warns when manual console clicks create unmanaged cloud resources and synthesizes HCL code to bring resources back under GitOps control.`,
    useCases: [
      {
        title: "Live Cloud Infrastructure Drift Detection",
        description: "Scan multi-cloud environments to identify resources modified outside of Terraform.",
        badge: "Drift Detection"
      },
      {
        title: "Automated Terraform HCL Synthesis",
        description: "Generate Terraform resource declarations and import blocks for unmanaged cloud assets.",
        badge: "HCL Synthesis"
      },
      {
        title: "GitOps Infrastructure Compliance",
        description: "Maintain 100% version-controlled coverage of production AWS, GCP, and Azure environments.",
        badge: "GitOps"
      },
      {
        title: "Scheduled CI/CD Drift Alerts",
        description: "Run automated nightly drift scans and notify platform engineering teams via Slack.",
        badge: "CI/CD Alerts"
      }
    ]
  },
  "mindmac": {
    longDescription: `**MindMac** is a native macOS client engineered for professionals who demand maximum privacy, keyboard shortcuts, and speed when interacting with AI models.

Supporting local LLMs (via Ollama, LM Studio, and LocalAI) as well as direct API connections to Anthropic, OpenAI, and DeepSeek, MindMac keeps all chat histories, API keys, and workspace prompts strictly on your local disk.`,
    useCases: [
      {
        title: "Private On-Device Local LLM Chat",
        description: "Connect to Ollama and LM Studio for completely offline, zero-telemetry conversational AI.",
        badge: "Local AI"
      },
      {
        title: "Multi-Model Direct API Workflows",
        description: "Compare answers from Claude 3.7, GPT-4o, and DeepSeek R1 using your own direct API keys.",
        badge: "Direct Keys"
      },
      {
        title: "Native SwiftUI macOS Experience",
        description: "Enjoy instant hotkey invocation, global prompts, and fluid animations on Apple Silicon.",
        badge: "Native Mac"
      },
      {
        title: "Interactive Code & Markdown Artifacts",
        description: "Render HTML, SVG, and code snippets live in a dedicated side-by-side artifact previewer.",
        badge: "Artifacts"
      }
    ]
  },
  "typingmind": {
    longDescription: `**TypingMind** is a powerful web and desktop AI workspace that unifies multiple foundation models under a single, highly customizable interface.

Supporting custom AI agent personas, real-time web browsing, MCP/custom plugins, artifact code rendering, and team workspaces, TypingMind delivers an enterprise alternative to standard chat UIs.`,
    useCases: [
      {
        title: "Custom AI Agent Personas",
        description: "Create specialized agents with distinct system instructions, knowledge attachments, and tools.",
        badge: "Custom Agents"
      },
      {
        title: "Interactive Artifacts Code Sandbox",
        description: "Preview React components, HTML pages, and SVG diagrams live in a side-by-side preview panel.",
        badge: "Artifacts"
      },
      {
        title: "Multi-Provider Model Hub",
        description: "Access Claude, OpenAI, Gemini, DeepSeek, and local Ollama models in one subscription-free UI.",
        badge: "Multi-Provider"
      },
      {
        title: "Enterprise Team Workspaces",
        description: "Deploy private company workspaces with centralized billing and custom internal model endpoints.",
        badge: "Enterprise Hub"
      }
    ]
  },
  "dream-machine": {
    longDescription: `**Luma Dream Machine** is a high-speed video foundation model built by Luma AI.

Capable of generating 5-second cinematic video sequences with realistic camera physics, consistent character identities, and dynamic fluid motions, Dream Machine empowers creators, filmmakers, and game studios to produce motion content at scale.`,
    useCases: [
      {
        title: "Cinematic Film Pre-Visualization",
        description: "Generate 5-second video sequences with realistic camera angles, lighting, and scene motion.",
        badge: "Cinematic"
      },
      {
        title: "Product Still-to-Video Commercials",
        description: "Transform static product photography into dynamic 3D commercial showcase videos.",
        badge: "Image-to-Video"
      },
      {
        title: "Keyframe Video Scene Extensions",
        description: "Extend video scenes sequentially while preserving character identity and lighting consistency.",
        badge: "Scene Extension"
      },
      {
        title: "Game Concept Motion Pitching",
        description: "Animate environmental concept art to demonstrate visual atmosphere and gameplay dynamics.",
        badge: "Concept Motion"
      }
    ]
  },
  "zendesk-ai": {
    longDescription: `**Zendesk AI Agent** is the native generative intelligence system built into the Zendesk customer service platform.

Trained on billions of real-world customer service interactions, Zendesk AI automatically classifies ticket intents, sentiment, and language, resolves routine customer inquiries with grounded Guide knowledge, and assists human agents with intelligent reply suggestions.`,
    useCases: [
      {
        title: "Frontline Ticket Intent Classification",
        description: "Automatically detect customer intent, urgency, and sentiment to triage tickets accurately.",
        badge: "Intent Triage"
      },
      {
        title: "Autonomous Knowledge Base Resolution",
        description: "Answer repetitive customer inquiries automatically using verified Zendesk Guide articles.",
        badge: "Resolution Bot"
      },
      {
        title: "Agent Copilot Reply Suggestions",
        description: "Summarize lengthy ticket conversations and draft empathetic reply macros for support staff.",
        badge: "Agent Copilot"
      },
      {
        title: "Intelligent Skills-Based Ticket Routing",
        description: "Route complex billing or technical issues directly to qualified tier-2 and tier-3 teams.",
        badge: "Skills Routing"
      }
    ]
  },
  "agents-flex": {
    longDescription: `**Agents-Flex** is an open-source Java framework designed to bring modular LLM and multi-agent development to enterprise Java and Spring ecosystems.

Supporting seamless tool calling, prompt chaining, vector storage integration, and inter-agent communication, Agents-Flex allows enterprise Java developers to construct complex agent societies natively.`,
    useCases: [
      {
        title: "Enterprise Java Multi-Agent Systems",
        description: "Build collaborative agent teams natively within Spring Boot microservice architectures.",
        badge: "Spring Boot"
      },
      {
        title: "Unified Java LLM Abstraction Layer",
        description: "Switch seamlessly between OpenAI, Anthropic, Qwen, and Ollama backends in Java code.",
        badge: "LLM Abstraction"
      },
      {
        title: "Dynamic Java Tool Execution",
        description: "Bind standard Java methods and REST APIs as callable tools for autonomous agent execution.",
        badge: "Java Tools"
      },
      {
        title: "Enterprise Vector Store Adapters",
        description: "Connect agent reasoning graphs to Milvus, PgVector, and Chroma vector databases in Java.",
        badge: "Vector Adapters"
      }
    ]
  },
  "metagpt-studio": {
    longDescription: `**MetaGPT Studio** is the interactive visual environment and observability suite built for MetaGPT multi-agent ecosystems.

It allows software engineers and researchers to assemble virtual development teams (Product Managers, Architects, Engineers, QA), define Standard Operating Procedures (SOPs), and observe real-time inter-agent messaging and code synthesis in an intuitive GUI.`,
    useCases: [
      {
        title: "Visual Multi-Agent Team Orchestration",
        description: "Assemble virtual engineering teams and watch agents collaborate in an interactive GUI.",
        badge: "Visual Studio"
      },
      {
        title: "Standard Operating Procedure (SOP) Tuning",
        description: "Optimize intermediate document schemas and role handoffs to minimize coordination errors.",
        badge: "SOP Tuning"
      },
      {
        title: "Live PRD & Architecture Rendering",
        description: "Inspect generated product requirements documents, class diagrams, and code artifacts in real time.",
        badge: "Live Artifacts"
      },
      {
        title: "Multi-Agent Simulation Replay",
        description: "Record and replay agent conversations and consensus votes to debug communication bottlenecks.",
        badge: "Sim Replay"
      }
    ]
  },
  "agentverse-teams": {
    longDescription: `**AgentVerse Teams** is an open-source platform developed by Tsinghua University and OpenBMB for simulating and deploying collaborative autonomous agent societies.

Featuring dynamic role allocation, structured debate protocols, and environment feedback loops, AgentVerse enables groups of specialized agents to solve multifaceted tasks that exceed single-agent capabilities.`,
    useCases: [
      {
        title: "Dynamic Multi-Agent Role Allocation",
        description: "Assemble task-specific agent teams dynamically based on the complexity of incoming goals.",
        badge: "Dynamic Roles"
      },
      {
        title: "Multi-Round Structured Agent Debate",
        description: "Guide agent consensus through structured debate rounds to minimize reasoning hallucinations.",
        badge: "Structured Debate"
      },
      {
        title: "Collaborative Consulting & Research",
        description: "Simulate consulting panels where agents analyze market trends and evaluate proposals collaboratively.",
        badge: "Consulting Teams"
      },
      {
        title: "Multi-Agent Society Game Simulation",
        description: "Deploy interactive agent societies inside virtual worlds with autonomous trading and communication.",
        badge: "Society Sim"
      }
    ]
  }
};
