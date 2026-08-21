---
name: Plandex
slug: plandex
category: Coding
description: Open-source terminal-based AI coding engine built for complex, multi-file software engineering tasks.
creator: Plandex Inc.
frameworks:
  - Branching AI Coding Engine
technologies:
  - Go
  - Tree-Sitter
  - Git Branching
  - Multi-LLM
tags:
  - coding
  - cli
  - terminal
  - git-branching
  - open-source
status: active
openSource: true
website: https://plandex.ai
github: https://github.com/plandex-ai/plandex
documentation: https://docs.plandex.ai
featured: true
---

# Plandex

> Open-source terminal-based AI coding engine built for complex, multi-file software engineering tasks.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Plandex Inc. |
| **Primary Language** | Go |
| **Framework** | Branching AI Coding Engine |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `plandex` |

## Executive Overview & Architecture

**Plandex** is an open-source terminal AI coding engine designed specifically for complex, large-scale software engineering tasks spanning dozens of files. Created to solve the reliability challenges of multi-file modifications, Plandex introduces a git-style branch and sandbox workflow where every AI plan is developed in an isolated virtual branch before touching your real working tree.

Plandex operates by breaking tasks into structured planning phases. When given an objective, Plandex loads relevant files, builds a dependency map, and generates an atomic plan. Developers can review the plan in real time, inspect proposed file diffs line-by-line, test changes in an isolated sandbox, and request iterative modifications before applying changes to their working repository.

Plandex supports version control within AI sessions: you can rewind to any prior step, branch out alternative solutions, and compare different AI approaches side by side. It connects with cloud frontier models (Claude, OpenAI) and local models via Ollama.

## Core Architectural Pillars

- **Git-Style Sandboxed Branching** (`Sandbox Architecture`): Executes all code generations in virtual sandbox branches with full rewind, commit, and branching capabilities before applying diffs to disk.
- **Long-Context Dependency Tree Mapping** (`Context Engine`): Loads and indexes hundreds of files into unified context bundles, allowing LLMs to reason across large project architectures.
- **Interactive Plan-and-Review Loop** (`Review Loop`): Presents structured implementation plans and line-by-line diff previews for developer approval before execution.
- **Air-Gapped & Cloud Model Support** (`Model Gateway`): Connects to Anthropic Claude, OpenAI, DeepSeek, and local Ollama inference clusters with end-to-end encryption.

## 5-Stage Execution Lifecycle

1. **Context Staging (`plandex load`)** [`Staging`]: Developer loads relevant project files, directories, and documentation into the Plandex session.
2. **Plan Formulation (`plandex tell`)** [`Planning`]: Plandex analyzes the objective, breaks it into atomic steps, and drafts a comprehensive implementation plan.
3. **Sandbox Patching & Diff Inspection** [`Diffing`]: The agent generates file diffs inside the isolated branch; developer reviews changes with `plandex diff`.
4. **Iterative Refinement** [`Refinement`]: Developer provides feedback or rewinds steps until the proposed implementation is complete and verified.
5. **Working Tree Apply (`plandex apply`)** [`Merge`]: Applies the verified changes directly to the project working tree on disk.

## Key Capabilities

- **Multi-File Project Refactoring** (`Refactoring`): Coordinates updates across backend services, schemas, and UI components in a single atomic branch.
- **Time-Travel Session Rewind** (`Version Control`): Rewind AI planning steps to any earlier checkpoint to explore alternative architectural paths.
- **Context Window Optimization** (`Optimization`): Automatically compresses and caches context to stay within token budgets across long sessions.
- **Surgical Line-Level Diffing** (`Diff Engine`): Generates precise diffs matching project code styles and formatting rules.
- **Terminal TUI Interface** (`TUI`): Rich terminal user interface with keyboard navigation, syntax highlighting, and progress tracking.
- **Automated Build Validation** (`Validation`): Runs compilation and test commands inside the sandbox before merging changes.

## Integration & Deployment Topology

Plandex installs as a single Go binary via `curl -sL https://plandex.ai/install.sh | bash` or Homebrew. It operates across macOS, Linux, and Windows.

It configures via `plandex set-model` and supports OpenAI, Anthropic, Gemini, Groq, OpenRouter, and Ollama. It stores local session caches securely and offers a self-hostable Plandex server for team collaboration.

## Production Use Cases

- **Complex Multi-File Feature Implementation** (`Development`): Build full-stack features requiring coordinated changes across 10+ backend and frontend files.
- **Database & API Contract Overhauls** (`Database`): Safely execute schema changes and propagate updated data contracts across all calling services.
- **Codebase Exploration & Architecture Audits** (`Analysis`): Load entire microservices into Plandex to analyze dependencies and identify architectural flaws.
- **Safe Legacy Code Modernization** (`Migrations`): Test experimental library migrations in isolated sandbox branches without risking the working tree.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://plandex.ai](https://plandex.ai) |
| 📦 GitHub | [https://github.com/plandex-ai/plandex](https://github.com/plandex-ai/plandex) |
| 📚 Documentation | [https://docs.plandex.ai](https://docs.plandex.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
