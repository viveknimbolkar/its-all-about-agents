---
name: AgentGPT
slug: agentgpt
category: Productivity
description: Browser-based platform for creating and deploying autonomous AI agents.
creator: Reworkd
frameworks:
  - LangChain
technologies:
  - TypeScript
  - Next.js
  - Python
  - OpenAI
tags:
  - productivity
  - autonomous
  - web-based
  - no-code
status: active
openSource: true
website: https://agentgpt.reworkd.ai
github: https://github.com/reworkd/AgentGPT
documentation: https://docs.reworkd.ai
featured: false
---

# AgentGPT

> Browser-based platform for creating and deploying autonomous AI agents.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Reworkd |
| **Primary Language** | TypeScript |
| **Framework** | LangChain |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `agentgpt` |

## Executive Overview & Architecture

**AgentGPT** is an open-source autonomous AI agent platform developed by Reworkd that allows users to configure and deploy autonomous agents directly in their web browser. Built on Next.js, TypeScript, and Prisma, AgentGPT democratizes autonomous agents by providing an intuitive web interface where users can watch agents plan, execute, and accomplish tasks in real time.

## Core Architectural Pillars

- **Browser-Native Execution Engine** (`Browser Native`): Runs autonomous agent loops directly in the browser via Next.js API routes and WebSockets.
- **Task Decomposition & Queue Manager** (`Task Queue`): Deconstructs high-level goals into ordered task queues with dynamic task creation.
- **LangChain & Vector Integration** (`Integrations`): Integrates with Pinecone, Chroma, and LangChain for memory retrieval and web searching.
- **Open Source (GPL-3.0)** (`Open Source`): Over 33,000 GitHub stars with active open-source contributor community.

## 5-Stage Execution Lifecycle

1. **Agent Goal Setup** [`Goal`]: User enters Agent Name and Goal in web interface.
2. **Initial Task Generation** [`Planning`]: Agent creates an initial list of sub-tasks to achieve the goal.
3. **Task Execution** [`Execution`]: Pulls the top task from queue and executes reasoning/search tools.
4. **Dynamic Task Refinement** [`Refinement`]: Evaluates results and adds new sub-tasks to queue if necessary.
5. **Completion & Delivery** [`Delivery`]: Finalizes all tasks and presents structured output in the UI.

## Key Capabilities

- **Zero-Setup Web Interface** (`Web UI`): Deploy autonomous agents in your browser without local Python installation.
- **Dynamic Task Creation & Execution** (`Task Queue`): Agents create new tasks dynamically based on intermediate tool outputs.
- **Real-Time Visual Thought Streaming** (`Observability`): Watch agent thoughts, actions, and observations stream live on screen.
- **One-Click Export & Sharing** (`Sharing`): Export execution logs and share agent outputs via URL or PDF.
- **Self-Hostable Docker Deployment** (`Self-Hosted`): Deploy on private servers with Docker Compose and PostgreSQL.
- **Multi-Model Support** (`Models`): Supports OpenAI GPT-4o, Anthropic Claude, and custom API proxies.

## Integration & Deployment Topology

AgentGPT is accessible at `agentgpt.reworkd.ai` or self-hosted via Docker (`docker compose up -d`). It connects with OpenAI and Anthropic API keys.

## Production Use Cases

- **Rapid Research & Topic Summarization** (`Research`): Enter research topic to get automated multi-angle synthesis without manual searching.
- **Content Outline & Drafting** (`Marketing`): Generate comprehensive marketing strategies, blog outlines, and email campaigns.
- **Competitive Intelligence** (`Business`): Analyze product features and market positioning across competitor websites.
- **Educational Agent Demos** (`Education`): Demonstrate autonomous agent concepts to students and non-technical teams.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://agentgpt.reworkd.ai](https://agentgpt.reworkd.ai) |
| 📦 GitHub | [https://github.com/reworkd/AgentGPT](https://github.com/reworkd/AgentGPT) |
| 📚 Documentation | [https://docs.reworkd.ai](https://docs.reworkd.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
