---
name: CrewAI
slug: crewai
category: Multi-Agent Systems
description: Framework for orchestrating role-playing autonomous AI agents that collaborate on complex tasks.
creator: João Moura
frameworks:
  - LangChain
technologies:
  - Python
  - OpenAI
tags:
  - multi-agent
  - orchestration
  - role-playing
  - collaboration
status: active
openSource: true
website: https://www.crewai.com
github: https://github.com/crewAIInc/crewAI
documentation: https://docs.crewai.com
featured: true
---

# CrewAI

> Framework for orchestrating role-playing autonomous AI agents that collaborate on complex tasks.

## Overview

CrewAI is a cutting-edge framework for orchestrating role-playing autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks. Each agent has a specific role, goal, and backstory, enabling realistic and effective collaboration.

## Capabilities

- ✅ Role-based agent definition
- ✅ Sequential and hierarchical task execution
- ✅ Agent delegation and collaboration
- ✅ Custom tool integration
- ✅ Memory and context sharing
- ✅ Process management (sequential, hierarchical)

## Architecture

```
Crew Definition
├── Agent 1 (Role: Researcher)
│   ├── Goal: Find information
│   ├── Tools: [Search, Scrape]
│   └── Backstory: "Expert researcher..."
├── Agent 2 (Role: Writer)
│   ├── Goal: Write content
│   ├── Tools: [Write, Edit]
│   └── Backstory: "Technical writer..."
└── Tasks
    ├── Task 1 → Agent 1
    └── Task 2 → Agent 2 (depends on Task 1)
```

## Tech Stack

| Component | Technology |
|-----------|------------|
| Language | Python |
| LLM | OpenAI, Anthropic, local models |
| Framework | LangChain |

## Links

| Resource | Link |
|----------|------|
| 🌐 Website | [crewai.com](https://www.crewai.com) |
| 📦 GitHub | [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) |
| 📚 Documentation | [docs.crewai.com](https://docs.crewai.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
