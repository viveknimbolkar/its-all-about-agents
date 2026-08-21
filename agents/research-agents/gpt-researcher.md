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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Assaf Elovic |
| **Primary Language** | Python |
| **Framework** | LangChain |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `gpt-researcher` |

## Executive Overview & Architecture

**GPT Researcher** is an open-source autonomous agent designed for comprehensive online research on any topic with over 18,000 GitHub stars. Developed to eliminate the hours required to research complex topics, GPT Researcher autonomously scrapes, filters, aggregates, and summarizes information from 20+ web sources—producing exhaustive, objective research reports with proper citations.

## Core Architectural Pillars

- **Multi-Source Parallel Scraping Engine** (`Scraping Engine`): Queries search engines and scrapes 20+ relevant web pages simultaneously using Playwright and BeautifulSoup.
- **Planner & Writer Dual-Agent Architecture** (`Dual-Agent`): Planner agent generates sub-topic research questions; Writer agent aggregates facts into a cohesive report.
- **Vector Embedding & Information Filtering** (`Filtering`): Embeds scraped content locally to extract high-signal paragraphs while filtering out ads and fluff.
- **Exportable Report Formats** (`Export`): Exports final reports to PDF, Word (DOCX), Markdown, and JSON with formatted citations.

## 5-Stage Execution Lifecycle

1. **Research Topic Ingestion** [`Input`]: User enters research query and selects report type (Detailed, Summary, Outline).
2. **Sub-Topic Query Generation** [`Planning`]: Planner agent generates 5-10 targeted sub-queries to explore different dimensions.
3. **Parallel Web Search & Scraping** [`Scraping`]: Scrapes top search results across Google, DuckDuckGo, and Tavily in parallel.
4. **Context Embedding & Filtering** [`Filtering`]: Extracts and ranks high-relevance paragraphs from scraped content.
5. **Report Synthesis & Export** [`Delivery`]: Writer agent compiles full research report and exports to PDF/Markdown.

## Key Capabilities

- **Comprehensive Research Reports** (`Deep Research`): Generates 2,000+ word detailed research papers complete with headers, tables, and citations.
- **Parallel Multi-Site Scraping** (`Speed`): Scrapes dozens of web pages in parallel, drastically reducing research turnaround time.
- **Objective Fact Aggregation** (`Objectivity`): Aggregates diverse perspectives across multiple sources to prevent single-source bias.
- **Verified Citation Footnotes** (`Citations`): Every factual claim is backed by exact source URLs and citations.
- **Customizable Report Layouts** (`Customization`): Generate Detailed Reports, Summary Briefs, Outline Overviews, or Custom Layouts.
- **Open Source (Apache 2.0)** (`Open Source`): Over 18,000 GitHub stars with active research developer community.

## Integration & Deployment Topology

GPT Researcher installs via pip (`pip install gpt-researcher`). It connects with OpenAI, Anthropic, Tavily, and local Ollama models.

## Production Use Cases

- **Competitive Market & Industry Analysis** (`Market Research`): Generate comprehensive market landscape reports covering competitors, pricing, and trends.
- **Academic & Scientific Literature Synthesis** (`Academic`): Gather and summarize recent publications and breakthroughs on scientific topics.
- **Executive Briefing Authoring** (`Executive`): Produce concise, factual briefing documents for executive decision-makers.
- **Investigative Journalism Research** (`Journalism`): Collect facts and cross-reference sources on complex investigative topics.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://gptr.dev](https://gptr.dev) |
| 📦 GitHub | [https://github.com/assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher) |
| 📚 Documentation | [https://docs.gptr.dev](https://docs.gptr.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
