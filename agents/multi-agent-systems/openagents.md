---
name: OpenAgents
slug: openagents
category: Multi Agent Systems
description: An open platform for language agents in the wild, integrating Data Agents, Plugins Agents, and Web Agents.
creator: XLang AI & HKU
frameworks:
  - Open Language Agent Platform
technologies:
  - Python
  - React
  - Jupyter
  - Web APIs
tags:
  - multi-agent
  - openagents
  - data-agent
  - web-agent
  - research
status: active
openSource: true
website: https://openagents.org
github: https://github.com/xlang-ai/OpenAgents
documentation: https://docs.openagents.org
featured: false
---

# OpenAgents

> An open platform for language agents in the wild, integrating Data Agents, Plugins Agents, and Web Agents.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi Agent Systems |
| **Creator / Org** | XLang AI & HKU |
| **Primary Language** | Python |
| **Framework** | Open Language Agent Platform |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `openagents` |

## Executive Overview & Architecture

**OpenAgents** is an open-source platform for language agents in the wild, developed by researchers from HKU and academic institutions. OpenAgents provides a unified web interface hosting three specialized agent types: **Data Agent** (Python data analytics and plotting), **Plugin Agent** (200+ OpenAPI tool integrations), and **Web Agent** (autonomous browser navigation).

## Core Architectural Pillars

- **Three-Agent Specialized Architecture** (`Three-Agent`): Modular platform hosting Data Agent (analytics), Plugin Agent (tools), and Web Agent (browsing).
- **Sandboxed Python & Bash Execution** (`Sandbox`): Data Agent executes code in secure, isolated Docker containers with live chart rendering.
- **OpenAPI Plugin Gateway** (`Plugins`): Plugin Agent connects dynamically to 200+ OpenAPI tools (Google, Wolfram, Slack).
- **Web GUI & Chat Interface** (`Web GUI`): Full-featured web chat interface for chatting with and switching between specialized agents.

## 5-Stage Execution Lifecycle

1. **Agent Selection** [`Selection`]: User selects Data Agent, Plugin Agent, or Web Agent in the web UI.
2. **Prompt & File Ingestion** [`Input`]: User submits query and optional file attachments (CSV, PDF, image).
3. **Tool & Code Execution** [`Execution`]: Agent executes Python code in Docker, calls plugins, or browses the web.
4. **Chart / Data Rendering** [`Rendering`]: Renders interactive charts, tables, and formatted data in the UI.
5. **Answer Delivery** [`Delivery`]: Delivers comprehensive answer with downloadable output files.

## Key Capabilities

- **Data Analysis & Chart Plotting** (`Data Analysis`): Upload CSV/Excel files; Data Agent writes Python code to analyze data and plot charts.
- **200+ Tool Integrations** (`Plugins`): Plugin Agent connects to web APIs, news search, weather, and financial data.
- **Autonomous Web Browsing** (`Web Browsing`): Web Agent browses websites, searches information, and answers questions.
- **Interactive Web UI** (`UI`): Modern React chat interface with file upload and interactive chart rendering.
- **Self-Hostable Deployment** (`Self-Hosted`): Deploy locally with Docker Compose with complete privacy.
- **Open Source (Apache 2.0)** (`Open Source`): Over 4,500 GitHub stars and widely cited in academic agent literature.

## Integration & Deployment Topology

OpenAgents deploys via Docker Compose (`docker compose up`). It connects with OpenAI, Anthropic, and local model backends.

## Production Use Cases

- **Automated Data Analytics & Plotting** (`Data`): Upload raw spreadsheets to get instant statistical summaries and publication-ready charts.
- **API Tool Orchestration** (`Tools`): Query multiple external web services and synthesize answers in a single prompt.
- **Autonomous Web Research** (`Research`): Search the live web and synthesize findings into formatted briefings.
- **Self-Hosted ChatGPT Alternative** (`Enterprise`): Deploy a private, multi-agent AI assistant for corporate teams.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://openagents.org](https://openagents.org) |
| 📦 GitHub | [https://github.com/xlang-ai/OpenAgents](https://github.com/xlang-ai/OpenAgents) |
| 📚 Documentation | [https://docs.openagents.org](https://docs.openagents.org) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
