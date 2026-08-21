---
name: MindSearch
slug: mindsearch
category: Research
description: Multi-agent search engine framework simulating human research processes with graph-based web exploration.
creator: Shanghai AI Laboratory
frameworks:
  - Multi-Agent Research Engine
technologies:
  - Python
  - Web Search APIs
  - Graph Decomposition
  - InternLM / GPT-4
tags:
  - research
  - search-engine
  - multi-agent
  - graph-search
  - open-source
status: active
openSource: true
website: https://github.com/InternLM/MindSearch
github: https://github.com/InternLM/MindSearch
documentation: https://github.com/InternLM/MindSearch#readme
featured: true
---

# MindSearch

> Multi-agent search engine framework simulating human research processes with graph-based web exploration.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Shanghai AI Laboratory |
| **Primary Language** | Python |
| **Framework** | Multi-Agent Research Engine |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `mindsearch` |

## Executive Overview & Architecture

**MindSearch** is an open-source multi-agent web research engine developed by Shanghai AI Laboratory and CUHK with over 7,000 GitHub stars. Designed to mimic human researcher problem solving, MindSearch decomposes complex open-ended questions into multi-hop search task graphs—deploying specialized WebSearcher agents to query search engines, filter noise, and synthesize exhaustive 3,000+ word reports.

## Core Architectural Pillars

- **WebPlanner Graph Decomposition Engine** (`WebPlanner`): Decomposes complex questions into Directed Acyclic Graphs (DAG) of atomic search queries.
- **Parallel WebSearcher Worker Agents** (`WebSearcher`): Dispatches concurrent worker agents to query search engines and scrape high-signal web pages.
- **Multi-Hop Information Synthesis** (`Multi-Hop`): Chains findings from earlier search nodes into downstream sub-queries to resolve multi-hop queries.
- **Open Source (Apache 2.0)** (`Open Source`): Over 7,000 GitHub stars and designed to run with local models via LMDeploy.

## 5-Stage Execution Lifecycle

1. **Question Ingestion by WebPlanner** [`Planning`]: WebPlanner receives complex research question and builds search DAG.
2. **Parallel Searcher Dispatch** [`Dispatch`]: Spawns WebSearcher agents to query search engines for starting nodes.
3. **Web Scraping & Fact Extraction** [`Extraction`]: Searchers scrape top results, filter noise, and extract high-signal answers.
4. **Downstream Node Execution** [`Multi-Hop`]: Feeds extracted facts into dependent downstream nodes in the graph.
5. **Full Report Synthesis** [`Delivery`]: WebPlanner aggregates all node outputs into an exhaustive report with citations.

## Key Capabilities

- **Multi-Hop Web Research** (`Multi-Hop`): Answers complex multi-layered questions that cannot be solved by a single search query.
- **Exhaustive Deep Research Reports** (`Deep Research`): Generates comprehensive 3,000+ word technical reports with complete source citations.
- **Parallel Multi-Query Search** (`Speed`): Executes dozens of targeted search queries in parallel, reducing research time to under 1 minute.
- **Visual Thought Graph UI** (`Visual Graph`): Interactive web visualizer showing the live execution graph of search agents in real time.
- **Local & Cloud Model Support** (`Models`): Runs locally on consumer GPUs with InternLM2.5/Llama 3 via LMDeploy or cloud APIs.
- **Open Source Research Standard** (`Research`): Established academic benchmark for multi-agent web research.

## Integration & Deployment Topology

MindSearch installs via pip (`pip install -r requirements.txt`). It connects with LMDeploy, Ollama, OpenAI, and DuckDuckGo/Google search.

## Production Use Cases

- **Comprehensive Industry Competitive Audits** (`Market Research`): Generate exhaustive market landscape reports comparing 10+ competitor features and pricing.
- **Deep Technical Due Diligence** (`Due Diligence`): Investigate corporate histories, regulatory filings, and technological architectures.
- **Complex Multi-Hop Fact Finding** (`Fact Finding`): Resolve multi-layered questions connecting disparate historical, scientific, and news facts.
- **Academic Literature Scoping** (`Academic`): Gather recent publications and scientific breakthroughs on emerging research topics.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/InternLM/MindSearch](https://github.com/InternLM/MindSearch) |
| 📦 GitHub | [https://github.com/InternLM/MindSearch](https://github.com/InternLM/MindSearch) |
| 📚 Documentation | [https://github.com/InternLM/MindSearch#readme](https://github.com/InternLM/MindSearch#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
