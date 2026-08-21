---
name: AutoGen
slug: autogen
category: Multi-Agent Systems
description: Microsoft's framework for building multi-agent conversational AI systems.
creator: Microsoft Research
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
  - Azure
tags:
  - multi-agent
  - conversational
  - microsoft
  - orchestration
status: active
openSource: true
website: https://microsoft.github.io/autogen
github: https://github.com/microsoft/autogen
documentation: https://microsoft.github.io/autogen/docs
featured: false
---

# AutoGen

> Microsoft's framework for building multi-agent conversational AI systems.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | Microsoft Research |
| **Primary Language** | Python |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `autogen` |

## Executive Overview & Architecture

**AutoGen** (developed by Microsoft Research and now evolved into AG2) is a pioneering open-source framework for building multi-agent conversational systems. AutoGen enables developers to create autonomous AI agents that can converse with one another, execute code in isolated sandboxes, and integrate human feedback to solve complex engineering and research tasks.

AutoGen's core breakthrough is **Conversable Agents**. In AutoGen, agents are modeled as conversational participants that send and receive messages. By configuring agents with distinct capabilities (such as an AssistantAgent equipped with LLM reasoning, a UserProxyAgent that executes code and incorporates human input, and a GroupChatManager), AutoGen can solve tasks ranging from automated software development to mathematical problem solving.

AutoGen features sandboxed code execution (Docker, local subprocess, Jupyter), flexible group chat managers with speaker selection policies, and integration with Microsoft AutoGen Studio for visual workflow prototyping.

## Core Architectural Pillars

- **Conversable Agent Architecture** (`Conversable Core`): Uniform conversational message-passing paradigm where all agent interactions, tool calls, and state transitions occur through structured chat turns.
- **Sandboxed Code Execution Engine** (`Sandbox`): Executes agent-generated Python and shell code inside secure Docker containers or Jupyter environments with live feedback.
- **Dynamic Group Chat Orchestration** (`Group Chat`): GroupChatManager dynamically selects the next agent speaker using round-robin, LLM-driven voting, or custom transition graphs.
- **Human-in-the-Loop Proxies** (`Human Proxy`): UserProxyAgent allows developers to intervene, execute code locally, or provide real-time guidance during multi-agent dialogues.

## 5-Stage Execution Lifecycle

1. **Agent & GroupChat Setup** [`Setup`]: Initialize AssistantAgent, UserProxyAgent, and configure GroupChat parameters.
2. **Task Initiation via UserProxy** [`Initiation`]: UserProxy initiates conversation with high-level objective.
3. **Collaborative Problem Solving** [`Dialogue`]: Assistant agents write code and suggest solutions in conversational turns.
4. **Code Execution & Self-Correction** [`Execution`]: UserProxy executes code in Docker; if errors occur, agents review traceback and self-correct.
5. **Task Termination ('TERMINATE')** [`Delivery`]: Agents reach consensus on task completion and output final verified artifact.

## Key Capabilities

- **Autonomous Multi-Agent Dialogue** (`Conversational`): Agents engage in multi-turn conversations to plan, write code, debug errors, and verify solutions.
- **Sandboxed Code Execution** (`Execution`): Safely runs generated code in Docker or Jupyter and feeds execution stdout/stderr back into the chat.
- **Flexible Speaker Selection Policies** (`Orchestration`): Configure how agents take turns (auto, manual, random, graph-constrained).
- **RAG & Vector Database Agents** (`RAG`): Retrieve context from documents and databases directly within conversational agent loops.
- **Multi-Model Support** (`Multi-Model`): Connect different agents in the same chat to different models (Claude 3.7, GPT-4o, Ollama).
- **Open Source (Creative Commons / MIT)** (`Open Source`): Over 35,000 GitHub stars with massive academic and enterprise adoption.

## Integration & Deployment Topology

AutoGen installs via pip (`pip install pyautogen`). It connects with OpenAI, Azure OpenAI, Anthropic, and local LLMs. AutoGen Studio provides a no-code web UI.

## Production Use Cases

- **Automated Software Engineering** (`Coding`): Coordinate Coder and Reviewer agents that write, test, and debug applications in Docker.
- **Data Science & Plotting** (`Data Science`): Load datasets, run statistical models, and generate interactive charts with live execution.
- **Financial & Economic Modeling** (`Finance`): Simulate multi-agent economic scenarios and test market strategies.
- **Complex Multi-Step Research** (`Research`): Deploy agent teams to search the web, analyze documents, and synthesize reports.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://microsoft.github.io/autogen](https://microsoft.github.io/autogen) |
| 📦 GitHub | [https://github.com/microsoft/autogen](https://github.com/microsoft/autogen) |
| 📚 Documentation | [https://microsoft.github.io/autogen/docs](https://microsoft.github.io/autogen/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
