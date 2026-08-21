---
name: AutoGen Studio
slug: autogen-studio
category: Multi-Agent Systems
description: Interactive developer UI for prototyping, debugging, and evaluating AutoGen multi-agent workflows.
creator: Microsoft Research
frameworks:
  - Microsoft AutoGen
technologies:
  - Python
  - TypeScript
  - React
  - FastAPI
  - Docker
tags:
  - multi-agent
  - ui
  - prototyping
  - autogen
status: active
openSource: true
website: https://microsoft.github.io/autogen/docs/autogen-studio/tutorial/
github: https://github.com/microsoft/autogen
documentation: https://microsoft.github.io/autogen/
featured: false
---

# AutoGen Studio

> Interactive developer UI for prototyping, debugging, and evaluating AutoGen multi-agent workflows.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | Microsoft Research |
| **Primary Language** | Python |
| **Framework** | Microsoft AutoGen |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | Web GUI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `autogen-studio` |

## Executive Overview & Architecture

**AutoGen Studio** is a no-code visual web interface developed by Microsoft Research for prototyping, managing, and debugging AutoGen multi-agent workflows. With AutoGen Studio, developers can define agent skills, configure multi-agent teams, and test interactive conversations in a modern web UI.

## Core Architectural Pillars

- **No-Code Web Graphical Studio** (`Web GUI`): Visual dashboard for creating agents, authoring Python skills, and configuring group chats.
- **Interactive Chat Playground** (`Playground`): Test multi-agent conversations with real-time streaming, skill execution views, and file downloads.
- **Skill & Model Management Hub** (`Skill Hub`): Write reusable Python skills and configure API endpoints across providers.
- **One-Click Workflow Export** (`Export`): Export built agent workflows as standalone Python scripts or REST APIs.

## 5-Stage Execution Lifecycle

1. **Team & Skill Configuration** [`Config`]: Configure agent roles, system prompts, and Python skills in AutoGen Studio UI.
2. **Playground Session Launch** [`Launch`]: Open interactive chat playground and submit task prompt.
3. **Autonomous Multi-Agent Dialogue** [`Dialogue`]: Agents converse, execute Python skills, and solve task collaboratively.
4. **Output Inspection** [`Inspection`]: Inspect generated code, charts, and intermediate agent messages in UI.
5. **Script Export** [`Export`]: Export working workflow as clean Python code for production deployment.

## Key Capabilities

- **Visual Agent Team Configuration** (`Visual UI`): Configure multi-agent teams with drag-and-drop ease without writing glue code.
- **Python Skill Authoring** (`Skills`): Write custom Python functions in the browser and attach them to agents as callable skills.
- **Multi-Model Management** (`Models`): Configure OpenAI, Azure, Anthropic, and local Ollama endpoints in a central UI.
- **Session Replay & Debugging** (`Debugging`): Inspect full message histories, code executions, and intermediate outputs.
- **File & Image Generation Playground** (`Playground`): View generated charts, download files, and inspect outputs directly in the UI.
- **Open Source (MIT)** (`Open Source`): Maintained directly by Microsoft Research's AutoGen engineering team.

## Integration & Deployment Topology

AutoGen Studio installs via pip (`pip install autogenstudio`) and launches with `autogenstudio ui --port 8081`.

## Production Use Cases

- **Rapid Multi-Agent Prototyping** (`Prototyping`): Prototype and test multi-agent concepts in minutes before writing production code.
- **Data Science & Plotting Workflows** (`Data Science`): Build agent teams that analyze data files and render interactive charts in the UI.
- **Executive & Stakeholder Demos** (`Demos`): Demonstrate multi-agent capabilities to non-technical stakeholders visually.
- **Educational Agent Exploration** (`Education`): Teach students and developers how multi-agent systems coordinate.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://microsoft.github.io/autogen/docs/autogen-studio/tutorial/](https://microsoft.github.io/autogen/docs/autogen-studio/tutorial/) |
| 📦 GitHub | [https://github.com/microsoft/autogen](https://github.com/microsoft/autogen) |
| 📚 Documentation | [https://microsoft.github.io/autogen/](https://microsoft.github.io/autogen/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
