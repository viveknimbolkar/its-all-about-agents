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

## Overview

MindSearch is an open-source multi-agent search engine framework created by Shanghai AI Laboratory. It mimics human cognitive research workflows by decomposing complex, open-ended research questions into a Directed Acyclic Graph (DAG) of sub-questions, deploying parallel WebSearch agents, and synthesizing massive multi-source evidence into structured reports.

## Capabilities

- ✅ WebPlanner agent for hierarchical problem decomposition into search DAGs
- ✅ WebSearcher agents querying search engines and scraping pages concurrently
- ✅ Dynamic iterative query expansion based on preliminary search results
- ✅ In-depth multi-page citation attribution and hallucination mitigation
- ✅ Support for local open models (InternLM, Llama) and frontier APIs

## Use Cases

- **Exhaustive Deep Web Investigations**: Answer multifaceted research queries requiring dozens of search steps.
- **Competitor & Market Intelligence**: Compile multi-source landscape analyses across industry sectors.
- **Academic Fact-Checking & Synthesis**: Cross-verify claims across diverse academic and news publications.
