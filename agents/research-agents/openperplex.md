---
name: OpenPerplex
slug: openperplex
category: Research
description: Open-source AI-powered search and research engine with real-time web citations.
creator: Yassir Zouggari
frameworks:
  - Agentic Search Engine
technologies:
  - Python
  - FastAPI
  - SearXNG
  - Groq / OpenAI
tags:
  - research
  - search
  - web
  - citations
status: active
openSource: true
website: https://openperplex.com
github: https://github.com/YassirData/openperplex
documentation: https://github.com/YassirData/openperplex#readme
featured: false
---

# OpenPerplex

> Open-source AI-powered search and research engine with real-time web citations.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Yassir Zouggari |
| **Primary Language** | Python |
| **Framework** | Agentic Search Engine |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `openperplex` |

## Executive Overview & Architecture

**OpenPerplex** is an open-source conversational AI search engine API and UI built as an open alternative to Perplexity. OpenPerplex combines real-time Google/DuckDuckGo web search, web page content scraping, and frontier language models to deliver accurate, citation-backed answers with low latency.

## Core Architectural Pillars

- **Search-Augmented Generation Engine** (`Search RAG`): Queries web search APIs, extracts relevant paragraphs from search results, and prompts LLMs with grounded context.
- **Fast Scraping & Content Cleaning** (`Content Prep`): Strips HTML clutter, cookies, and ads to feed clean markdown into language models.
- **Inline Citation Mapping** (`Citations`): Embeds clickable citation numbers linking directly to source web pages.
- **Open Source (Apache 2.0)** (`Open Source`): Self-hostable Python/FastAPI backend and React frontend.

## 5-Stage Execution Lifecycle

1. **Query Ingestion** [`Query`]: User enters search question via web UI or API.
2. **Web Search API Dispatch** [`Search`]: Queries Google Search / SearXNG to retrieve top relevant web links.
3. **Web Content Scraping** [`Scraping`]: Scrapes and extracts high-signal text from top search result URLs.
4. **Grounded LLM Inference** [`Inference`]: Streams tokens from LLM grounded in the scraped context with citations.
5. **Answer & Source Cards Delivery** [`Delivery`]: Renders formatted answer with interactive source domain cards.

## Key Capabilities

- **Real-Time Web Search Q&A** (`Web Search`): Get answers to questions requiring current internet information with source citations.
- **Clickable Citation Footnotes** (`Citations`): Every answer includes clickable citation badges linking to source websites.
- **Fast API & Web UI** (`API`): Clean REST API for developers and intuitive chat interface for end users.
- **Multi-Model Gateway** (`Models`): Supports OpenAI, Anthropic Claude, Groq, and local Ollama models.
- **Self-Hostable Deployment** (`Privacy`): Deploy your own private AI search engine on private servers via Docker.
- **Open Source Community** (`Open Source`): Popular open-source search alternative on GitHub.

## Integration & Deployment Topology

OpenPerplex installs via Docker or Python (`pip install -r requirements.txt`). It connects with OpenAI, Anthropic, Groq, and SearXNG.

## Production Use Cases

- **Private Enterprise Search Portal** (`Enterprise`): Deploy a private, citation-backed AI search engine for corporate employees.
- **Real-Time Information Verification** (`Fact Checking`): Verify breaking news and current events with direct source links.
- **Developer API for Grounded Search** (`API`): Integrate live web-grounded AI answers into third-party customer apps.
- **Cost-Effective AI Search** (`Cost Savings`): Host your own AI search engine using affordable API keys or local models.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://openperplex.com](https://openperplex.com) |
| 📦 GitHub | [https://github.com/YassirData/openperplex](https://github.com/YassirData/openperplex) |
| 📚 Documentation | [https://github.com/YassirData/openperplex#readme](https://github.com/YassirData/openperplex#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
