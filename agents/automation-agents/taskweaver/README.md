---
name: TaskWeaver
slug: taskweaver
category: Automation
description: Code-first agent framework by Microsoft for seamlessly planning and executing data analytics tasks.
creator: Microsoft Research
frameworks:
  - Code-First Agent Architecture
technologies:
  - Python
  - Code Execution
  - Plugins
  - Rich Data Structures
tags:
  - automation
  - microsoft
  - code-first
  - data-analytics
status: active
openSource: true
website: https://microsoft.github.io/TaskWeaver/
github: https://github.com/microsoft/TaskWeaver
documentation: https://microsoft.github.io/TaskWeaver/docs/overview
featured: false
---

# TaskWeaver

> Code-first agent framework by Microsoft for seamlessly planning and executing data analytics tasks.

## Overview

TaskWeaver is an open-source code-first agent framework developed by Microsoft Research. Unlike standard JSON tool-calling frameworks, TaskWeaver translates user requests into executable code (Python snippets), runs the code in stateful process environments, and directly handles rich data structures like Pandas DataFrames and numpy arrays.

## Capabilities

- ✅ Code-first execution for complex logic and rich data structures
- ✅ Stateful execution environment maintaining variable scope across turns
- ✅ Custom plugin ecosystem for domain-specific algorithms
- ✅ Automated task decomposition and self-correcting debugging loops
- ✅ Web UI and CLI interfaces for interactive session control

## Use Cases

- **Autonomous Data Science & Analytics**: Filter, transform, and visualize large datasets on the fly.
- **Complex Mathematical Computation**: Execute algorithmic optimization and numerical simulations.
- **Dynamic API Workflow Orchestration**: Chain heterogeneous APIs and data structures in real-time.
