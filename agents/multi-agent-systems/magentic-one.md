---
name: Magentic-One
slug: magentic-one
category: Multi Agent Systems
description: Microsoft's generalist multi-agent system for solving complex multi-step web and file-based tasks.
creator: Microsoft Research
frameworks:
  - Generalist Multi-Agent System
technologies:
  - Python
  - AutoGen v0.4
  - Playwright
  - Docker
tags:
  - multi-agent
  - microsoft
  - generalist
  - web-agent
  - coding
status: active
openSource: true
website: https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one
github: https://github.com/microsoft/autogen/tree/main/python/packages/autogen-magentic-one
documentation: https://microsoft.github.io/autogen/0.2/docs/use-cases/magentic-one/
featured: true
---

# Magentic-One

> Microsoft's generalist multi-agent system for solving complex multi-step web and file-based tasks.

## Overview

Magentic-One is an open-source generalist multi-agent system developed by Microsoft Research. Coordinated by an **Orchestrator** agent, Magentic-One commands a team of specialized agents—**WebSurfer** (browser navigation), **FileSurfer** (file parsing), **Coder** (code generation), and **Executor** (terminal sandbox)—to solve complex real-world computing objectives.

## Capabilities

- ✅ Orchestrator-driven multi-agent plan formation and dynamic re-planning
- ✅ Multimodal web browsing with visual understanding (WebSurfer)
- ✅ Autonomous code writing and execution in secure Docker sandboxes (Coder & Executor)
- ✅ File system inspection and multi-format document extraction (FileSurfer)
- ✅ Robust error recovery loops when individual agent actions fail

## Use Cases

- **Autonomous End-to-End Task Execution**: Conduct research online, synthesize data tables, write code, and plot results.
- **Software Engineering Reproduction & Verification**: Reproduce bugs reported in issues and verify fixes.
- **Deep Web Research & Document Analysis**: Browse multiple password-protected web sources and compile reports.
