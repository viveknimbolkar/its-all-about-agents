---
name: Open Deep Research
slug: deep-research
category: Research
description: Open-source deep research agent that iteratively browses the web, synthesizes sources, and writes reports.
creator: Hugging Face & Community
frameworks:
  - Iterative Deep Research Agent
technologies:
  - Python
  - SmolaAgents / LangGraph
  - Playwright
  - DuckDuckGo Search
tags:
  - research
  - deep-research
  - web-search
  - synthesis
  - open-source
status: active
openSource: true
website: https://huggingface.co/blog/open-deep-research
github: https://github.com/huggingface/smolagents/tree/main/examples/open_deep_research
documentation: https://huggingface.co/blog/open-deep-research
featured: true
---

# Open Deep Research

> Open-source deep research agent that iteratively browses the web, synthesizes sources, and writes reports.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Hugging Face & Community |
| **Primary Language** | Python |
| **Framework** | Iterative Deep Research Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `deep-research` |

## Executive Overview & Architecture

**Open Deep Research** is an open-source implementation of autonomous long-horizon deep research agents (inspired by OpenAI Deep Research and Google Gemini Deep Research). Open Deep Research uses iterative web search, recursive sub-query generation, document scraping, and reflection loops to produce comprehensive 5,000+ word research reports.

## Core Architectural Pillars

- **Recursive Sub-Query Tree Search** (`Tree Search`): Generates multi-level search trees that recursively explore unexplored sub-topics and contradictions.
- **Full-Content Headless Web Scraping** (`Scraping`): Scrapes and parses full-length articles, PDF whitepapers, and dynamic web content.
- **Iterative Reflection & Gap Analysis** (`Reflection`): Identifies knowledge gaps in draft reports and autonomously launches follow-up searches.
- **Comprehensive Multi-Page Report Synthesis** (`Synthesis`): Generates structured multi-chapter research dossiers complete with executive summaries and citations.

## 5-Stage Execution Lifecycle

1. **Research Topic & Scope Formulation** [`Scoping`]: User enters research topic; agent outlines primary investigation dimensions.
2. **Initial Search & Scraping Turn** [`Search`]: Executes broad search queries and scrapes top domain whitepapers and articles.
3. **Recursive Sub-Query Tree Expansion** [`Deepening`]: Identifies technical sub-topics and launches targeted secondary search loops.
4. **Gap Analysis & Reflection** [`Reflection`]: Audits collected facts for contradictions and fills missing data with follow-up searches.
5. **Multi-Chapter Report Delivery** [`Delivery`]: Compiles comprehensive research dossier with verified citation bibliography.

## Key Capabilities

- **Long-Horizon Deep Research** (`Deep Research`): Executes 20+ search turns and scrapes dozens of sources over several minutes of reasoning.
- **Recursive Search Tree Generation** (`Tree Search`): Expands search into deeper technical sub-topics based on initial findings.
- **Gap Analysis & Follow-Up Quizzes** (`Self-Correction`): Self-evaluates report completeness and launches targeted follow-up queries.
- **Exhaustive Dossier Synthesis** (`Reporting`): Generates 5,000+ word detailed reports with tables, figures, and footnotes.
- **Multi-Model Support** (`Models`): Supports Claude 3.7 Sonnet, DeepSeek-R1, GPT-4o, and local models.
- **Open Source (MIT)** (`Open Source`): Community-driven open-source deep research framework on GitHub.

## Integration & Deployment Topology

Open Deep Research runs via Python. It connects with Tavily, Firecrawl, OpenAI, Anthropic, and DeepSeek.

## Production Use Cases

- **Executive Strategic Dossiers** (`Strategy`): Produce exhaustive strategic briefings on emerging technologies and corporate acquisitions.
- **Financial & Equity Research Reports** (`Finance`): Analyze public company filings, earnings calls, and industry trends.
- **Technological State-of-the-Art Reviews** (`Technology`): Map out the global competitive landscape and technical specifications in emerging AI fields.
- **Policy & Geopolitical Analysis** (`Policy`): Synthesize global policy debates, trade regulations, and international agreements.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://huggingface.co/blog/open-deep-research](https://huggingface.co/blog/open-deep-research) |
| 📦 GitHub | [https://github.com/huggingface/smolagents/tree/main/examples/open_deep_research](https://github.com/huggingface/smolagents/tree/main/examples/open_deep_research) |
| 📚 Documentation | [https://huggingface.co/blog/open-deep-research](https://huggingface.co/blog/open-deep-research) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
