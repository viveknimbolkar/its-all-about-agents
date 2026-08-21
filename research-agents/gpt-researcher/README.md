---
name: GPT Researcher
slug: gpt-researcher
category: Research
description: Autonomous agent for comprehensive online research on any given topic.
creator: Assaf Elovic
frameworks:
  - LangChain
technologies:
  - Python
  - OpenAI
  - Tavily
tags:
  - research
  - web-scraping
  - report-generation
  - autonomous
status: active
openSource: true
website: https://gptr.dev
github: https://github.com/assafelovic/gpt-researcher
documentation: https://docs.gptr.dev
featured: true
logo: https://gptr.dev/_next/image?url=%2Fgptr-logo-white.png&w=96&q=75
---

# GPT Researcher

> Autonomous agent for comprehensive online research on any given topic.

## Overview

GPT Researcher is an autonomous agent designed for comprehensive online research on any given task. It produces detailed, factual, and unbiased research reports by scraping and analyzing multiple web sources. The agent leverages parallelized operations to achieve both speed and determinism.

## Capabilities

- ✅ Autonomous multi-source web research
- ✅ Generates comprehensive research reports (2,000+ words)
- ✅ Scrapes and aggregates 20+ web sources per research
- ✅ Factual, unbiased, and cited outputs
- ✅ Supports custom research tasks and subtopics
- ✅ Parallel processing for speed

## Architecture

```
Research Task → Planner Agent → Generate Sub-Questions
                                       ↓
                              Researcher Agent (parallel)
                              ↙    ↓    ↘
                         Source 1  Source 2  Source N
                              ↘    ↓    ↙
                              Writer Agent
                                   ↓
                           Research Report (Markdown/PDF)
```

## Tech Stack

| Component | Technology |
|-----------|------------|
| Language | Python |
| LLM | GPT-4, Claude |
| Search | Tavily, Google, Bing |
| Framework | LangChain |

## Links

| Resource | Link |
|----------|------|
| 🌐 Website | [gptr.dev](https://gptr.dev) |
| 📦 GitHub | [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher) |
| 📚 Documentation | [docs.gptr.dev](https://docs.gptr.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
