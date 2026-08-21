---
name: AgentLite
slug: agentlite
category: Multi Agent Systems
description: A lightweight, task-oriented Python library by Salesforce for assembling custom multi-agent teams.
creator: Salesforce Research
frameworks:
  - Task-Oriented Multi-Agent Library
technologies:
  - Python
  - Pydantic
  - Multi-LLM
tags:
  - multi-agent
  - salesforce
  - lightweight
  - python
  - research
status: active
openSource: true
website: https://github.com/SalesforceAIResearch/AgentLite
github: https://github.com/SalesforceAIResearch/AgentLite
documentation: https://github.com/SalesforceAIResearch/AgentLite#readme
featured: false
---

# AgentLite

> A lightweight, task-oriented Python library by Salesforce for assembling custom multi-agent teams.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi Agent Systems |
| **Creator / Org** | Salesforce Research |
| **Primary Language** | Python |
| **Framework** | Task-Oriented Multi-Agent Library |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `agentlite` |

## Executive Overview & Architecture

**AgentLite** is an open-source, lightweight Python library for building multi-agent systems, developed by Salesforce AI Research. AgentLite simplifies multi-agent orchestration by breaking tasks into clean hierarchical manager-worker patterns with minimal abstractions and clear execution traces.

## Core Architectural Pillars

- **Manager-Worker Task Hierarchy** (`Hierarchy`): Manager agents decompose complex tasks into sub-tasks and dispatch them to specialized worker agents.
- **Lightweight Task Decomposition** (`Decomposition`): Deconstructs complex goals into structured sub-task queues with dependency tracking.
- **Action & Observation Tracing** (`Tracing`): Maintains transparent execution logs of all agent actions, tool calls, and observations.
- **Open Source (Apache 2.0)** (`Open Source`): Developed and maintained by Salesforce AI Research.

## 5-Stage Execution Lifecycle

1. **Task Ingestion** [`Input`]: User submits high-level objective to Manager agent.
2. **Task Decomposition** [`Planning`]: Manager decomposes objective into ordered sub-tasks.
3. **Worker Dispatch** [`Dispatch`]: Manager dispatches sub-tasks to specialized worker agents.
4. **Tool Execution** [`Execution`]: Workers execute tools and return observations to Manager.
5. **Manager Synthesis** [`Delivery`]: Manager evaluates completeness and returns final answer.

## Key Capabilities

- **Lightweight Multi-Agent Core** (`Simplicity`): Minimalist Python architecture that is easy to read, extend, and debug.
- **Hierarchical Task Delegation** (`Delegation`): Manager agents supervise specialized workers and aggregate results.
- **Custom Tool Integration** (`Tools`): Easily author Python tools with simple class definitions.
- **Multi-Model Support** (`Models`): Connects with OpenAI, Anthropic, and open-source models via Hugging Face.
- **Clear Execution Logs** (`Observability`): Step-by-step console logs showing reasoning and action traces.
- **Research Standard** (`Research`): Used by AI researchers to evaluate multi-agent problem-solving architectures.

## Integration & Deployment Topology

AgentLite installs via pip (`pip install agentlite`). It connects with OpenAI and Hugging Face models.

## Production Use Cases

- **Hierarchical Task Execution** (`Analytics`): Solve multi-step research and analytical tasks with manager-worker teams.
- **Academic Multi-Agent Research** (`Research`): Study task decomposition strategies and agent communication efficiency.
- **Automated Data Extraction** (`Data`): Coordinate multiple worker agents to extract data from various web sources.
- **Lightweight Automation Scripts** (`Automation`): Build quick multi-agent automation scripts with minimal boilerplate.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/SalesforceAIResearch/AgentLite](https://github.com/SalesforceAIResearch/AgentLite) |
| 📦 GitHub | [https://github.com/SalesforceAIResearch/AgentLite](https://github.com/SalesforceAIResearch/AgentLite) |
| 📚 Documentation | [https://github.com/SalesforceAIResearch/AgentLite#readme](https://github.com/SalesforceAIResearch/AgentLite#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
