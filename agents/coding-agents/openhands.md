---
name: OpenHands
slug: openhands
category: Coding
description: Autonomous AI software developer that can write code, run commands, and browse the web.
creator: All-Hands AI
frameworks:
  - EventStream Architecture
technologies:
  - Python
  - Docker
  - LLMs
  - Bash
  - Playwright
tags:
  - coding
  - software-engineering
  - autonomous
  - docker
  - swe-bench
status: active
openSource: true
website: https://all-hands.dev
github: https://github.com/All-Hands-AI/OpenHands
documentation: https://docs.all-hands.dev
featured: true
---

# OpenHands

> Autonomous AI software developer that can write code, run commands, and browse the web.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | All-Hands AI |
| **Primary Language** | Python |
| **Framework** | EventStream Architecture |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `openhands` |

## Executive Overview & Architecture

**OpenHands** (formerly known as OpenDevin) is a community-driven, open-source autonomous software development agent developed by All-Hands-AI. Designed as a transparent, extensible, and self-hostable alternative to proprietary AI engineers like Devin, OpenHands operates inside sandboxed Docker runtimes to plan, code, test, and resolve complex software engineering tasks.

OpenHands utilizes an **Event Stream Architecture** coupled with modular micro-agents. The core system coordinates between specialized sub-agents: a Planner agent that manages high-level task roadmaps, a Coder agent that navigates and edits files, an Execution agent that interacts with bash shells, and a Browser agent that uses Chromium to inspect web interfaces. All agent interactions, tool calls, and state mutations are recorded as an append-only event stream.

Safety and isolation are fundamental to OpenHands. The system executes all shell commands, compiler operations, and package installations inside secure Docker containers, preventing dangerous mutations to the developer's host machine.

OpenHands has demonstrated top-tier performance on the competitive SWE-bench benchmark. With its modern web UI, command-line interface, GitHub Action integration, and active open-source community, OpenHands provides developers and enterprises with a customizable platform for autonomous software engineering.

## Core Architectural Pillars

- **Event-Stream State Architecture** (`Event Stream`): All observations, actions, tool executions, and model responses are modeled as an immutable, real-time event stream for complete observability and session rollback.
- **Sandboxed Docker Execution Runtime** (`Docker Sandbox`): Executes all shell commands, dependencies, and code modifications within isolated Docker containers to guarantee security and system isolation.
- **Modular Micro-Agent Orchestration** (`Micro-Agents`): Delegates complex development tasks across specialized micro-agents for high-level planning, file manipulation, terminal execution, and browser interaction.
- **Model-Agnostic LiteLLM Integration** (`Multi-Model`): Integrates with 100+ LLM providers via LiteLLM, including Claude 3.7 Sonnet, GPT-4o, DeepSeek, and private local models via Ollama/vLLM.

## 5-Stage Execution Lifecycle

1. **Session Initialization & Docker Provisioning** [`Provisioning`]: Spins up a project-specific Docker sandbox and mounts the repository workspace.
2. **Goal Analysis & Step Breakdown** [`Planning`]: Planner agent decomposes the prompt into discrete milestones and identifies target files.
3. **Interactive Code Editing & Shell Execution** [`Execution`]: Coder and Execution agents edit source files, install packages, and run test suites in the container.
4. **Automated Feedback & Self-Correction** [`Correction`]: Parses compiler errors and test outputs, automatically refining code until tests pass.
5. **PR Generation & Summary Report** [`Delivery`]: Creates a git commit, prepares a pull request diff, and provides an auditable summary to the user.

## Key Capabilities

- **Autonomous Software Engineering** (`Autonomy`): Independently investigates issue descriptions, writes code, executes test suites, and opens pull requests.
- **Modern Interactive Web Workspace** (`Web GUI`): Features a rich web UI with integrated terminal emulator, Monaco code editor, file tree, and browser viewer.
- **Headless GitHub Action Integration** (`GitHub Actions`): Deploy OpenHands directly in GitHub workflows to automatically resolve issues and review PRs on schedule.
- **Browser-Based Visual UI Testing** (`Browser Automation`): Launches an embedded Chromium instance to visually verify frontend applications and read console logs.
- **Comprehensive SWE-bench Evaluation** (`Benchmarking`): Built-in benchmarking harnesses to evaluate custom models and prompts on standardized engineering tasks.
- **100% Open-Source & Self-Hostable** (`Open Source`): MIT-licensed platform deployable locally or in private enterprise clouds without vendor lock-in.

## Integration & Deployment Topology

OpenHands runs as a lightweight Docker container launched via `docker run -it -p 3000:3000 ghcr.io/all-hands-ai/openhands:latest`. It is accessible through any web browser at `http://localhost:3000`.

It integrates natively with GitHub via GitHub Apps or Personal Access Tokens, allowing it to automate issue resolution across repositories. OpenHands supports custom enterprise LLM proxies, AWS Bedrock, Azure OpenAI, and local inference engines via Ollama.

## Production Use Cases

- **Autonomous GitHub Issue Resolution** (`Issue Solving`): Point OpenHands at open GitHub issues to diagnose bugs, create reproduction tests, and generate draft PRs.
- **Automated Dependency Maintenance** (`Maintenance`): Run OpenHands as a scheduled worker to upgrade dependencies and fix breaking library changes.
- **Full-Stack Web App Prototyping** (`Prototyping`): Instruct OpenHands to generate complete web apps from scratch, complete with databases and UI components.
- **Self-Hosted Enterprise Agentic Coding** (`Enterprise`): Deploy private coding agent clusters inside internal enterprise networks with zero external data transmission.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://all-hands.dev](https://all-hands.dev) |
| 📦 GitHub | [https://github.com/All-Hands-AI/OpenHands](https://github.com/All-Hands-AI/OpenHands) |
| 📚 Documentation | [https://docs.all-hands.dev](https://docs.all-hands.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
