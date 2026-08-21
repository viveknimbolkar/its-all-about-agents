---
name: STORM
slug: storm
category: Research
description: Knowledge curation agent that generates Wikipedia-like articles from scratch.
creator: Stanford OVAL
frameworks:
  - DSPy
technologies:
  - Python
  - OpenAI
tags:
  - research
  - knowledge-synthesis
  - article-generation
  - academic
status: active
openSource: true
github: https://github.com/stanford-oval/storm
documentation: https://github.com/stanford-oval/storm#readme
featured: false
---

# STORM

> Knowledge curation agent that generates Wikipedia-like articles from scratch.

## Overview

STORM (Synthesis of Topic Outlines through Retrieval and Multi-perspective question asking) is a research agent developed by Stanford OVAL. Given a topic, it generates comprehensive, well-structured Wikipedia-like articles by simulating multi-perspective conversations and synthesizing information from multiple sources.

## Capabilities

- ✅ Generate long-form Wikipedia-like articles from a topic
- ✅ Multi-perspective research through simulated conversations
- ✅ Automatic outline generation with proper structure
- ✅ Citation and reference management
- ✅ Iterative refinement of content

## Architecture

```
Topic Input → Perspective Discovery → Multi-Perspective Q&A
                                            ↓
                                     Outline Generation
                                            ↓
                                    Full Article Writing
                                            ↓
                                   Polished Article + Citations
```

## Tech Stack

| Component | Technology |
|-----------|------------|
| Language | Python |
| LLM | GPT-4, Claude |
| Framework | DSPy |
| Search | Bing, You.com |

## Links

| Resource | Link |
|----------|------|
| 📦 GitHub | [stanford-oval/storm](https://github.com/stanford-oval/storm) |
| 📄 Paper | [STORM Paper](https://arxiv.org/abs/2402.14207) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
