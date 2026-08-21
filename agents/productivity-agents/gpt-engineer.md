---
name: GPT-Engineer
slug: gpt-engineer
category: Productivity
description: Specify what you want to build and the AI asks clarifying questions before building the entire codebase.
creator: Anton Osika
frameworks:
  - Recursive Codebase Builder
technologies:
  - Python
  - CLI
  - Git
  - OpenAI / Anthropic
tags:
  - productivity
  - coding
  - scaffolding
  - full-stack
status: active
openSource: true
website: https://gptengineer.app
github: https://github.com/gpt-engineer-org/gpt-engineer
documentation: https://gpt-engineer.readthedocs.io
featured: true
---

# GPT-Engineer

> Specify what you want to build and the AI asks clarifying questions before building the entire codebase.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Anton Osika |
| **Primary Language** | Python |
| **Framework** | Recursive Codebase Builder |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `gpt-engineer` |

## Executive Overview & Architecture

**GPT-Engineer** is an open-source platform created by Anton Osika with over 52,000 GitHub stars that translates natural language prompts into complete, production-ready software codebases. Designed to automate 0-to-1 software creation, GPT-Engineer interviews the developer to clarify technical requirements, drafts an architecture blueprint, and generates all necessary project files, configurations, and dependencies.

## Core Architectural Pillars

- **Interactive Requirement Clarification** (`Clarification`): Interviews the developer during project initialization to resolve ambiguities in tech stack and user flows.
- **Full-Stack Project Generation Engine** (`Generation`): Generates coordinated backend, frontend, database, and configuration files in a single execution.
- **Continuous Learning & Benchmark Suite** (`Benchmarking`): Includes standardized benchmarking suites to evaluate code generation fidelity on real apps.
- **Web Platform & CLI Dual Interface** (`Dual Platform`): Available both as a command-line developer tool and as a cloud web platform (gptengineer.app).

## 5-Stage Execution Lifecycle

1. **Prompt Submission (`main_prompt`)** [`Prompt`]: Developer writes initial application vision in `prompt` file.
2. **Requirement Clarification** [`Clarification`]: GPT-Engineer asks clarifying questions to finalize architecture details.
3. **Architecture & File List Planning** [`Planning`]: Generates file structure and defines component responsibilities.
4. **Code Writing** [`Coding`]: Generates complete source code for every file in the target project.
5. **Project Delivery & Run Instructions** [`Delivery`]: Outputs complete codebase and instructions on how to start the app.

## Key Capabilities

- **0-to-1 Full Software Scaffolding** (`Scaffolding`): Generate working web applications, APIs, and tools from single-sentence prompts.
- **Interactive Requirement Interview** (`Interview`): Clarifies edge cases, styling preferences, and authentication requirements before coding.
- **Git-Native Codebase Delivery** (`Git`): Exports complete, buildable repositories ready for `npm install` or `pip install`.
- **Multi-Model Support** (`Models`): Connects with OpenAI GPT-4o, Claude 3.7 Sonnet, and local models.
- **Pre-Built Web App Templates** (`Templates`): Scaffold modern React, Next.js, FastAPI, and Vite architectures automatically.
- **Open Source (MIT)** (`Open Source`): Over 52,000 GitHub stars with active global developer adoption.

## Integration & Deployment Topology

GPT-Engineer installs via pip (`pip install gpt-engineer`) and runs with `gpte <project_dir>`. The cloud web platform is available at `gptengineer.app`.

## Production Use Cases

- **Rapid Web App MVP Building** (`MVP`): Build working SaaS prototypes and web apps from concept to code in minutes.
- **Internal Tool Prototyping** (`Internal Tools`): Generate custom employee admin dashboards and data visualization tools.
- **Educational Code Generation** (`Learning`): Learn how full-stack applications are structured with modern frameworks.
- **Hackathon Project Acceleration** (`Hackathons`): Bootstrap working software foundations rapidly during hackathons.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://gptengineer.app](https://gptengineer.app) |
| 📦 GitHub | [https://github.com/gpt-engineer-org/gpt-engineer](https://github.com/gpt-engineer-org/gpt-engineer) |
| 📚 Documentation | [https://gpt-engineer.readthedocs.io](https://gpt-engineer.readthedocs.io) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
