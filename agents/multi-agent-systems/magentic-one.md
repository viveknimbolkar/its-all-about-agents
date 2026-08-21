---
name: Magentic-One
slug: magentic-one
category: Multi Agent Systems
description: Microsoft's generalist multi-agent system for solving complex multi-step web and file-based tasks.
creator: Microsoft Research
frameworks:
  - Generalist Multi-Agent System
technologies:
  - Python
  - AutoGen v0.4
  - Playwright
  - Docker
tags:
  - multi-agent
  - microsoft
  - generalist
  - web-agent
  - coding
status: active
openSource: true
website: https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one
github: https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one
documentation: https://microsoft.github.io/autogen/0.2/docs/use-cases/magentic-one/
featured: true
---

# Magentic-One

> Microsoft's generalist multi-agent system for solving complex multi-step web and file-based tasks.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi Agent Systems |
| **Creator / Org** | Microsoft Research |
| **Primary Language** | Python |
| **Framework** | Generalist Multi-Agent System |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `magentic-one` |

## Executive Overview & Architecture

**Magentic-One** is a high-performance generalist multi-agent system developed by Microsoft Research designed to solve complex, open-ended web and file-based tasks. Built on Microsoft AutoGen, Magentic-One features an **Orchestrator** agent that leads a team of specialized sub-agents: **WebSurfer** (browser automation), **FileSurfer** (local file exploration), **Coder** (Python code synthesis), and **ComputerTerminal** (shell execution).

## Core Architectural Pillars

- **Orchestrator-Led Hierarchical Architecture** (`Orchestrator`): A central Orchestrator agent creates task plans, dynamically delegates sub-tasks, and monitors progress.
- **WebSurfer Multimodal Browser Agent** (`WebSurfer`): Autonomous browser agent that navigates live websites, clicks elements, and extracts web data.
- **FileSurfer & Document Explorer** (`FileSurfer`): Specialized agent for inspecting local files, PDFs, spreadsheets, and repository structures.
- **Coder & ComputerTerminal Execution Loop** (`Terminal`): Coder writes Python scripts while ComputerTerminal executes them safely in sandboxed environments.

## 5-Stage Execution Lifecycle

1. **Task Ingestion by Orchestrator** [`Planning`]: Orchestrator analyzes user objective and builds a multi-step task ledger.
2. **Web & File Investigation** [`Investigation`]: Orchestrator tasks WebSurfer to browse the web or FileSurfer to read documents.
3. **Code Synthesis & Execution** [`Execution`]: Orchestrator tasks Coder to write code and ComputerTerminal to execute it.
4. **Progress Monitoring & Replanning** [`Validation`]: Orchestrator checks outputs against task ledger; updates plan if errors arise.
5. **Consolidated Answer Delivery** [`Delivery`]: Orchestrator synthesizes all findings into a comprehensive final answer.

## Key Capabilities

- **Generalist Web & Desktop Task Solving** (`Generalist`): Solves complex, multi-modal tasks spanning live web navigation, coding, and file analysis.
- **Dynamic Task Replanning** (`Replanning`): Orchestrator detects roadblocks and automatically updates its plan to achieve task resolution.
- **Multimodal Visual Perception** (`Vision`): WebSurfer uses vision models to navigate dynamic web pages and visual UI elements.
- **Multi-Model Flexibility** (`Models`): Connects with OpenAI GPT-4o, Claude 3.7 Sonnet, and open-source models.
- **Benchmark Top Performer** (`Benchmarking`): Achieved leading scores on GAIA, AssistantBench, and WebVoyager benchmarks.
- **Open Source (MIT)** (`Open Source`): Developed and maintained by Microsoft Research's AI Systems team.

## Integration & Deployment Topology

Magentic-One installs via pip (`pip install autogen-agentchat autogen-ext`). It connects with OpenAI, Azure, and Anthropic APIs.

## Production Use Cases

- **Complex Multi-Step Web Research** (`Research`): Search multiple websites, compare data, download documents, and synthesize reports.
- **Automated Data Science & Plotting** (`Data Science`): Download datasets from the web, clean data in Python, and plot visualization charts.
- **Automated Web Workflows & Form Filling** (`Web Automation`): Navigate multi-page web applications, fill out forms, and extract confirmation data.
- **Academic & Enterprise Benchmarking** (`Benchmarking`): Benchmark generalist multi-agent capabilities against the GAIA benchmark.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one](https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one) |
| 📦 GitHub | [https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one](https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one) |
| 📚 Documentation | [https://microsoft.github.io/autogen/0.2/docs/use-cases/magentic-one/](https://microsoft.github.io/autogen/0.2/docs/use-cases/magentic-one/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
