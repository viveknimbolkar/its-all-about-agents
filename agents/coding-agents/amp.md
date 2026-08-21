---
name: Amp
slug: amp
category: Coding
description: Autonomous IDE agent from Sourcegraph engineered to execute multi-step software improvements.
creator: Sourcegraph
frameworks:
  - Code Graph Autonomous Agent
technologies:
  - TypeScript
  - Go
  - Sourcegraph Code Graph
  - Claude 3.7
tags:
  - coding
  - sourcegraph
  - autonomous
  - enterprise
status: active
openSource: false
website: https://sourcegraph.com/amp
documentation: https://sourcegraph.com/docs/amp
featured: false
---

# Amp

> Autonomous IDE agent from Sourcegraph engineered to execute multi-step software improvements.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Sourcegraph |
| **Primary Language** | TypeScript |
| **Framework** | Code Graph Autonomous Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `amp` |

## Executive Overview & Architecture

**Amp** is an agentic command-line software engineering assistant developed by Sourcegraph. Built to execute complex, multi-file developer workflows directly in the terminal, Amp combines agentic decision loops with deep code graph understanding to automate feature creation, refactoring, and codebase exploration.

Amp leverages Sourcegraph's code intelligence APIs to query global symbol relationships, cross-file references, and repository ASTs. When assigned a task, Amp plans out the necessary changes, inspects target files, applies surgical patches, and runs local build tools to verify completion.

## Core Architectural Pillars

- **Code Graph Intelligence API** (`Code Graph`): Interfaces with Sourcegraph's code search engine to understand symbol references and dependencies across files.
- **Terminal Agentic Execution Loop** (`Agentic Loop`): Autonomous command-line agent capable of inspecting files, formulating diffs, and running terminal commands.
- **Multi-File Coordinated Refactoring** (`Multi-File`): Applies coherent updates across multiple files simultaneously with structured change tracking.
- **Developer Confirmation Guardrails** (`Guardrails`): Presents diffs and actions for developer review before committing modifications to disk.

## 5-Stage Execution Lifecycle

1. **Objective Parsing** [`Scoping`]: Developer submits an objective; Amp scopes the task and identifies target symbols.
2. **Context Retrieval via Code Graph** [`Context`]: Retrieves AST context and symbol definitions using Sourcegraph intelligence.
3. **Patch Generation** [`Patching`]: Synthesizes multi-file code modifications and presents diff previews in the terminal.
4. **Build & Test Verification** [`Validation`]: Runs local build and test commands to confirm no regressions were introduced.
5. **Commit & Delivery** [`Commit`]: Packages verified changes into clean git commits.

## Key Capabilities

- **Terminal-Native Workflow** (`CLI`): Operates directly from your shell with clean markdown formatting and diff syntax highlighting.
- **Cross-File Symbol Navigation** (`Symbols`): Finds all references and definitions across the codebase to ensure comprehensive refactoring.
- **Automated Test Suite Verification** (`Testing`): Executes test commands and inspects error outputs to verify patch correctness.
- **Git Workflow Automation** (`Git`): Stages changes and creates semantic commit messages automatically.
- **Multi-Model Support** (`Models`): Routes tasks to Claude 3.7 Sonnet, GPT-4o, and other leading foundation models.
- **Scriptable Batch Automation** (`Automation`): Can be scripted in headless CI pipelines to automate routine codebase maintenance.

## Integration & Deployment Topology

Amp is installed as a CLI tool. It connects with Sourcegraph accounts and major LLM API providers.

## Production Use Cases

- **Cross-File API Refactoring** (`Refactoring`): Update function signatures and all their call sites across dozens of repository files.
- **Automated Bug Diagnosis** (`Debugging`): Analyze stack traces and automatically navigate to root-cause source files.
- **Boilerplate Implementation** (`Scaffolding`): Generate boilerplate controllers, models, and test fixtures from natural language.
- **Codebase Exploration** (`Exploration`): Ask complex architectural questions about code structure and symbol relationships.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://sourcegraph.com/amp](https://sourcegraph.com/amp) |
| 📚 Documentation | [https://sourcegraph.com/docs/amp](https://sourcegraph.com/docs/amp) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
