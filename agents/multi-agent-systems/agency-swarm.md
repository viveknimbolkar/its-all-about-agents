---
name: Agency Swarm
slug: agency-swarm
category: Multi-Agent Systems
description: Open-source multi-agent framework built on OpenAI Assistants API with collaborative agency graphs.
creator: Arsenii Shatokhin
frameworks:
  - Agency Hierarchy Framework
technologies:
  - Python
  - OpenAI Assistants API
  - Pydantic
  - Tool Calling
tags:
  - multi-agent
  - agency
  - hierarchy
  - assistants-api
status: active
openSource: true
website: https://github.com/VRSEN/agency-swarm
github: https://github.com/VRSEN/agency-swarm
documentation: https://vrsen.github.io/agency-swarm/
featured: false
---

# Agency Swarm

> Open-source multi-agent framework built on OpenAI Assistants API with collaborative agency graphs.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | Arsenii Shatokhin |
| **Primary Language** | Python |
| **Framework** | Agency Hierarchy Framework |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `agency-swarm` |

## Executive Overview & Architecture

**Agency Swarm** is an open-source multi-agent orchestration framework built on top of the OpenAI Assistants API. Designed to create organized, collaborative 'agencies' of AI agents, Agency Swarm introduces the **Genesis Agency** (an agent that creates other agents), structured communication flows, and automated tool creation.

## Core Architectural Pillars

- **OpenAI Assistants API Backbone** (`OpenAI Core`): Leverages OpenAI's persistent threads, file search, and code interpreter as the core infrastructure.
- **Genesis Agency Builder** (`Genesis`): A specialized agent that interviews the user and autonomously generates complete custom agencies with custom tools.
- **Defined Communication Charts** (`Org Chart`): Strictly defined communication pathways between CEO agents, managers, and specialized workers.
- **Pydantic-Based Tool Creation** (`Tools`): Author custom tools in clean Python using Pydantic models with automated schema generation.

## 5-Stage Execution Lifecycle

1. **Agency Definition** [`Definition`]: Define CEO agent, worker agents, and allowed communication flows.
2. **User Task Submission** [`Submission`]: User submits task to CEO agent via thread.
3. **CEO Delegation** [`Delegation`]: CEO agent delegates sub-tasks to specialized worker agents according to org chart.
4. **Tool Execution & Analysis** [`Execution`]: Workers execute Pydantic tools and analyze files.
5. **CEO Synthesis & Report** [`Delivery`]: CEO consolidates worker reports and presents final answer to user.

## Key Capabilities

- **Autonomous Agency Creation** (`Genesis`): Use Genesis agent to design, code, and deploy custom multi-agent agencies automatically.
- **Structured Organizational Charts** (`Structure`): Define exact communication permissions between agents to prevent noisy broadcasting.
- **OpenAI File Search & Code Interpreter** (`OpenAI Tools`): Natively access vector file search and sandboxed Python code execution.
- **Persistent Conversation Threads** (`Threads`): Maintains persistent session state and history using OpenAI thread storage.
- **CLI & Web Dashboard** (`Tooling`): Interactive terminal and web interfaces for testing and running agencies.
- **Open Source (MIT)** (`Open Source`): Over 5,000 GitHub stars with active agency development community.

## Integration & Deployment Topology

Agency Swarm installs via pip (`pip install agency-swarm`). It connects with OpenAI API keys.

## Production Use Cases

- **Marketing & Growth Agencies** (`Marketing`): Deploy automated agencies for content creation, SEO keyword research, and social media posting.
- **Customer Support Teams** (`Support`): Orchestrate triage, technical support, and billing dispute agents with structured delegation.
- **Automated Software Development** (`Coding`): Coordinate product manager, developer, and tester agents using OpenAI Assistants.
- **Business Operations Automation** (`Operations`): Automate complex multi-departmental business processes.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/VRSEN/agency-swarm](https://github.com/VRSEN/agency-swarm) |
| 📦 GitHub | [https://github.com/VRSEN/agency-swarm](https://github.com/VRSEN/agency-swarm) |
| 📚 Documentation | [https://vrsen.github.io/agency-swarm/](https://vrsen.github.io/agency-swarm/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
