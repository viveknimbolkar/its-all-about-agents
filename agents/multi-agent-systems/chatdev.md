---
name: ChatDev
slug: chatdev
category: Multi-Agent Systems
description: Communicative agent framework that simulates a virtual software development company.
creator: OpenBMB
frameworks:
  - Communicative Agent Framework
technologies:
  - Python
  - LLMs
  - Multi-Agent Orchestration
tags:
  - multi-agent
  - simulation
  - software-engineering
  - collaboration
status: active
openSource: true
website: https://chatdev.online
github: https://github.com/OpenBMB/ChatDev
documentation: https://github.com/OpenBMB/ChatDev/wiki
featured: true
---

# ChatDev

> Communicative agent framework that simulates a virtual software development company.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | OpenBMB |
| **Primary Language** | Python |
| **Framework** | Communicative Agent Framework |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `chatdev` |

## Executive Overview & Architecture

**ChatDev** is an open-source virtual software company simulation operated by multi-agent collaboration. Developed by OpenBMB and Tsinghua University, ChatDev organizes AI agents into a simulated software development agency with roles including CEO, CPO, CTO, Programmer, Code Reviewer, and Software Test Engineer.

ChatDev organizes the software development lifecycle into four distinct phases: **Designing**, **Coding**, **Testing**, and **Documenting**. Within each phase, agent pairs engage in structured multi-turn dialogues to make decisions, write code, resolve bugs, and generate user manuals.

## Core Architectural Pillars

- **Virtual Software Enterprise Model** (`Company Model`): Mirrors a real software company with CEO, CPO, CTO, Programmer, Reviewer, and Tester roles.
- **Four-Phase Waterfall Lifecycle** (`Phased Lifecycle`): Progresses through structured Designing -> Coding -> Testing -> Documenting phases.
- **ChatChain Dialogue Protocol** (`ChatChain`): Agent pairs engage in bounded collaborative dialogues to resolve specific sub-tasks.
- **Visual Replay Web Interface** (`Visual Replay`): Watch the simulated software company work in real-time with an interactive visual dashboard.

## 5-Stage Execution Lifecycle

1. **Designing Phase (CEO & CPO)** [`Designing`]: CEO and CPO discuss user prompt, decide modalities, and choose programming language.
2. **Coding Phase (CTO & Programmer)** [`Coding`]: CTO drafts architecture; Programmer writes complete multi-file code implementation.
3. **Review Phase (Programmer & Reviewer)** [`Review`]: Reviewer inspects code diffs and Programmer addresses feedback.
4. **Testing Phase (Programmer & Tester)** [`Testing`]: Tester runs code in test environment, catches exceptions, and verifies bug fixes.
5. **Documenting Phase (CPO & Designer)** [`Delivery`]: Generates user manual, environment setup instructions, and final repository files.

## Key Capabilities

- **End-to-End Software Generation** (`Software Gen`): Generates complete multi-file applications with source code, dependencies, and manuals.
- **Collaborative Code Review** (`Code Review`): Reviewer agents inspect programmer code for bugs and logic flaws before testing.
- **Automated Environment Testing** (`Testing`): Test engineers run the generated software, catch errors, and request bug fixes.
- **Automated User Manual Generation** (`Documentation`): Generates comprehensive documentation explaining how to install and run the application.
- **Interactive Visual Replay** (`Visual UI`): Inspect step-by-step company dialogues and decision trajectories in a web UI.
- **Open Source (Apache 2.0)** (`Open Source`): Over 26,000 GitHub stars and widely cited in multi-agent research.

## Integration & Deployment Topology

ChatDev installs via Python (`pip install -r requirements.txt`) and runs via `python run.py --task "task description"`. It includes a web-based visual visualizer.

## Production Use Cases

- **Interactive Game & App Prototyping** (`Prototyping`): Generate playable desktop games (Tetris, Flappy Bird, Gomoku) and utility apps in minutes.
- **Multi-Agent Collaboration Research** (`Research`): Study communicative behavior and consensus formation among specialized LLM agents.
- **Automated Documentation Authoring** (`Documentation`): Generate comprehensive setup guides and user manuals for software projects.
- **Educational Software Simulation** (`Education`): Demonstrate software engineering principles and role responsibilities in classroom settings.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://chatdev.online](https://chatdev.online) |
| 📦 GitHub | [https://github.com/OpenBMB/ChatDev](https://github.com/OpenBMB/ChatDev) |
| 📚 Documentation | [https://github.com/OpenBMB/ChatDev/wiki](https://github.com/OpenBMB/ChatDev/wiki) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
