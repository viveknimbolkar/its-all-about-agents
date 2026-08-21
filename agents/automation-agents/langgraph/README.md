---
name: LangGraph
slug: langgraph
category: Automation
description: Library for building stateful, multi-actor applications with LLMs using cyclic graphs.
creator: LangChain
frameworks:
  - Cyclic State Graph Architecture
technologies:
  - Python
  - TypeScript
  - LangChain
  - SQLite / PostgreSQL
tags:
  - automation
  - orchestration
  - graph
  - stateful
  - multi-actor
status: active
openSource: true
website: https://langchain-ai.github.io/langgraph/
github: https://github.com/langchain-ai/langgraph
documentation: https://langchain-ai.github.io/langgraph/
featured: true
---

# LangGraph

> Library for building stateful, multi-actor applications with LLMs using cyclic graphs.

## Overview

LangGraph is a library developed by LangChain designed to orchestrate complex agentic systems as state machines. By modeling interactions as directed graphs with cycles, branching, and checkpoints, LangGraph provides the deterministic control, human-in-the-loop validation, and memory persistence needed to run multi-agent architectures reliably in enterprise production.

## Capabilities

- ✅ Cyclic graph workflows (loops, branches, subgraphs)
- ✅ Built-in persistence and time-travel debugging (step inspection & rewind)
- ✅ First-class human-in-the-loop approval workflows
- ✅ Multi-agent coordination with shared or isolated state channels
- ✅ Fully typed Python and TypeScript SDKs

## Use Cases

- **Complex Coding & Research Loops**: Implement iterative search-and-refine loops with strict exit conditions.
- **Enterprise Customer Support Workflows**: Integrate automated resolution with mandatory human escalation gates.
- **Hierarchical Agent Supervision**: Supervise specialized worker agents with centralized coordinator nodes.
