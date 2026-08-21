---
name: MetaGPT
slug: metagpt
category: Multi-Agent Systems
description: Multi-agent framework that simulates a software company with different roles.
creator: DeepWisdom
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
tags:
  - multi-agent
  - software-development
  - role-playing
  - orchestration
status: active
openSource: true
website: https://www.deepwisdom.ai
github: https://github.com/geekan/MetaGPT
documentation: https://docs.deepwisdom.ai
featured: true
---

# MetaGPT

> Multi-agent framework that simulates a software company with different roles.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | DeepWisdom |
| **Primary Language** | Python |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `metagpt` |

## Executive Overview & Architecture

**MetaGPT** is a multi-agent framework that encodes human **Standard Operating Procedures (SOPs)** into multi-agent systems. Taking the philosophy that 'Code = SOP(Team)', MetaGPT assigns language models to simulated corporate roles—such as **Product Manager**, **Architect**, **Project Manager**, **Engineer**, and **QA Engineer**—to autonomously produce complete software projects from a one-line requirement.

MetaGPT's core innovation is its structured **Communication Schema**. Instead of free-form, unconstrained chat between agents (which frequently leads to circular logic and hallucinations), MetaGPT requires agents to communicate via standardized documents: PRDs (Product Requirement Documents), System Architecture Designs, Task Breakdowns, and Unified Diffs.

MetaGPT generates complete codebases with documentation, data schemas, API designs, and unit tests.

## Core Architectural Pillars

- **Standard Operating Procedure (SOP) Engine** (`SOP Engine`): Encodes structured corporate workflows into agent roles, ensuring systematic execution from PRD to testing.
- **Structured Document Schema Bus** (`Artifact Bus`): Agents communicate through formal artifacts (PRD, Architecture UML, Task Matrix) rather than noisy chat turns.
- **Role-Based Specialization** (`Roles`): Simulates Product Managers (PRD), Architects (System Design), Project Managers (Task DAG), Engineers (Code), and QA.
- **Deterministic Code Assembly** (`Assembly`): Assembles multi-file software projects with proper directory trees, dependencies, and test suites.

## 5-Stage Execution Lifecycle

1. **Requirement Ingestion (Alice - Product Manager)** [`PRD`]: Alice analyzes the prompt, conducts competitive analysis, and generates a formal PRD.
2. **System Architecture Design (Bob - Architect)** [`Architecture`]: Bob designs data structures, API interfaces, and system architecture UML diagrams.
3. **Task Decomposition (Eve - Project Manager)** [`Project Management`]: Eve breaks the design into a Directed Acyclic Graph of development tasks.
4. **Code Implementation (Alex - Engineer)** [`Engineering`]: Alex implements the code for each file according to the technical specification.
5. **QA Testing & Verification (David - QA Engineer)** [`QA`]: David writes unit tests, executes test suites, and verifies that the software runs cleanly.

## Key Capabilities

- **0-to-1 Full Software Generation** (`Full Software`): Enter a one-line prompt (e.g. 'build a 2048 game in Python') to receive a complete, working repository.
- **Automated PRD & Architecture UML** (`Architecture`): Generates comprehensive product requirement docs and system architecture diagrams.
- **Multi-File Coordinated Coding** (`Coding`): Engineers write code across multiple files adhering to the architect's class designs.
- **Automated Code Review & QA Testing** (`QA`): QA agents run test suites, catch edge cases, and request bug fixes from engineers.
- **Multi-Language Support** (`Multi-Language`): Generates software in Python, JavaScript, TypeScript, Go, C++, and Rust.
- **Open Source (MIT)** (`Open Source`): Over 45,000 GitHub stars with active academic and commercial adoption.

## Integration & Deployment Topology

MetaGPT installs via pip (`pip install metagpt`) and executes via CLI (`metagpt "create a snake game"`). It connects with OpenAI, Anthropic, and local LLMs.

## Production Use Cases

- **Autonomous Mini-App Development** (`App Dev`): Generate fully functional web applications, games, and CLI tools from single-sentence requirements.
- **Automated PRD & System Design Authoring** (`Specification`): Generate comprehensive technical specification documents for new software initiatives.
- **Codebase Prototyping & Architecture Exploration** (`Prototyping`): Explore alternative software architecture patterns rapidly before manual implementation.
- **Automated Quality Assurance Pipelines** (`Testing`): Generate comprehensive unit test suites for existing code modules.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.deepwisdom.ai](https://www.deepwisdom.ai) |
| 📦 GitHub | [https://github.com/geekan/MetaGPT](https://github.com/geekan/MetaGPT) |
| 📚 Documentation | [https://docs.deepwisdom.ai](https://docs.deepwisdom.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
