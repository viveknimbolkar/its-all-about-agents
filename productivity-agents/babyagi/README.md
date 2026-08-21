---
name: BabyAGI
slug: babyagi
category: Productivity
description: Minimal autonomous task management agent that creates, prioritizes, and executes tasks.
creator: Yohei Nakajima
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
  - Pinecone
tags:
  - productivity
  - autonomous
  - task-management
  - minimal
status: experimental
openSource: true
github: https://github.com/yoheinakajima/babyagi
featured: false
---

# BabyAGI

> Minimal autonomous task management agent that creates, prioritizes, and executes tasks.

## Overview

BabyAGI is a minimal example of an AI-powered task management system. It uses OpenAI and vector databases to create, prioritize, and execute tasks autonomously. The system generates new tasks based on the results of previous ones and the overall objective.

## Capabilities

- ✅ Autonomous task creation and prioritization
- ✅ Task execution with LLM reasoning
- ✅ Result-driven task generation
- ✅ Memory via vector database
- ✅ Minimal, educational codebase

## Architecture

```
Objective → Task Creation Agent → Task Queue
                                      ↓
                              Execution Agent
                                      ↓
                              Result Storage (Vector DB)
                                      ↓
                              Prioritization Agent
                                      ↓
                              Updated Task Queue → Loop
```

## Tech Stack

| Component | Technology |
|-----------|------------|
| Language | Python |
| LLM | OpenAI GPT-4 |
| Memory | Pinecone, ChromaDB |

## Links

| Resource | Link |
|----------|------|
| 📦 GitHub | [yoheinakajima/babyagi](https://github.com/yoheinakajima/babyagi) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
