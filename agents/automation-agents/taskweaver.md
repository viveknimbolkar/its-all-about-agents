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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | Microsoft Research |
| **Primary Language** | Python |
| **Framework** | Code-First Agent Architecture |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `taskweaver` |

## Executive Overview & Architecture

**TaskWeaver** is a code-first autonomous agent framework developed by Microsoft that executes complex, data-centric tasks through dynamically synthesized Python code. Unlike traditional agents that rely on static tool plugins, TaskWeaver translates user requests into complete, stateful Python code snippets—enabling natural handling of complex data structures (pandas DataFrames, numpy arrays, tensors) and native domain logic.

## Core Architectural Pillars

- **Code-First Dynamic Synthesis** (`Code Core`): Synthesizes and runs customized Python code snippets to handle complex data workflows without pre-defined tools.
- **Stateful Execution Process** (`Stateful Memory`): Maintains persistent Python runtime memory across conversation turns, preserving variables and data frames.
- **Two-Tier Planning & Execution Hierarchy** (`Two-Tier`): Planner agent creates high-level task roadmaps while Code Interpreter agent generates and executes Python code.
- **Enterprise Plugin Extensibility** (`Plugins`): Easily author Python plugins with rich type annotations to interface with internal enterprise databases.

## 5-Stage Execution Lifecycle

1. **Goal Ingestion & Planning** [`Planning`]: Planner agent analyzes user request and formulates a multi-step analytical plan.
2. **Python Code Generation** [`Coding`]: Code Interpreter generates Python code utilizing pandas, numpy, or custom plugins.
3. **Subprocess Execution** [`Execution`]: Executes code in stateful Python environment and captures return values and plots.
4. **Execution Verification** [`Verification`]: Inspects stdout/stderr; if errors occur, auto-corrects code and re-executes.
5. **Synthesis & Delivery** [`Delivery`]: Presents formatted findings, data tables, and visualization images to the user.

## Key Capabilities

- **Advanced Data Analytics & SQL** (`Analytics`): Process large CSVs, execute complex SQL queries, and manipulate DataFrames with dynamic code.
- **Data Visualization & Plotting** (`Visualization`): Generates rich interactive charts and plots using Matplotlib, Seaborn, and Plotly.
- **Stateful Multi-Turn Variables** (`State Management`): Variables, datasets, and models created in step 1 remain available in step 10.
- **Strict Execution Sandboxing** (`Sandbox`): Runs Python code in isolated subprocesses with configurable resource and security limits.
- **Domain Knowledge Injection** (`Customization`): Incorporate company-specific business logic and schema definitions via Markdown examples.
- **Open Source (MIT)** (`Open Source`): Developed and maintained by Microsoft's AI & Data systems engineering team.

## Integration & Deployment Topology

TaskWeaver installs via pip (`pip install taskweaver`). It connects with OpenAI, Azure OpenAI, Anthropic, and local LLMs.

## Production Use Cases

- **Enterprise Financial Modeling** (`Finance`): Load quarterly balance sheets, run complex statistical regressions, and plot trend forecasts.
- **Supply Chain & Inventory Optimization** (`Supply Chain`): Analyze warehouse inventory logs and optimize reordering schedules using linear programming.
- **Ad-Hoc Business Intelligence Q&A** (`BI`): Query internal PostgreSQL/Snowflake data warehouses using natural language questions.
- **Machine Learning Model Evaluation** (`ML`): Load validation datasets, run classification benchmarks, and plot confusion matrices.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://microsoft.github.io/TaskWeaver/](https://microsoft.github.io/TaskWeaver/) |
| 📦 GitHub | [https://github.com/microsoft/TaskWeaver](https://github.com/microsoft/TaskWeaver) |
| 📚 Documentation | [https://microsoft.github.io/TaskWeaver/docs/overview](https://microsoft.github.io/TaskWeaver/docs/overview) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
