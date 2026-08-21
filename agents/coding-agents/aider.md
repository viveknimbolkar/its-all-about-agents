---
name: Aider
slug: aider
category: Coding
description: AI pair programming in your terminal — edit code with GPT-4 and Claude.
creator: Paul Gauthier
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
  - Anthropic
  - Git
tags:
  - coding
  - pair-programming
  - terminal
  - git
status: active
openSource: true
website: https://aider.chat
github: https://github.com/paul-gauthier/aider
documentation: https://aider.chat/docs
logo: https://aider.chat/assets/logo.svg
featured: true
---

# Aider

> AI pair programming in your terminal — edit code with GPT-4 and Claude.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Paul Gauthier |
| **Primary Language** | Python |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `aider` |

## Executive Overview & Architecture

**Aider** is an open-source, terminal-based AI pair programming tool created by Paul Gauthier that lets you edit code in your local git repository. Rather than copying and pasting code snippets from a chat window, Aider directly modifies local source files, executes test suites, and automatically crafts clean, conventional git commits for every successful change.

What makes Aider distinct from conventional AI code extensions is its **Repository Map (Repo Map)** technology. Built with Tree-sitter AST parsers, Aider constructs a compact, high-density graph of your entire codebase—capturing class definitions, exported functions, type signatures, and cross-file dependencies. This graph enables foundation models like Claude 3.7 Sonnet, GPT-4o, and DeepSeek R1 to grasp the structural context of massive multi-thousand-file repositories without overwhelming token window budgets.

Aider excels in automated self-correction loops. When you request a feature or bug fix, Aider modifies the relevant files and can run your local test runner (such as pytest, npm test, or cargo test). If tests fail or linters report errors, Aider captures the compiler or runtime traceback, analyzes the root cause, and autonomously applies corrective patches until all tests pass cleanly.

Ranked consistently at the top of the competitive SWE-bench benchmark for real-world software engineering, Aider supports voice-driven coding, web scraping for live documentation lookups, multi-file simultaneous refactoring, and multi-model collaboration right inside your terminal shell.

## Core Architectural Pillars

- **Tree-Sitter Repository Map (Repo Map)** (`AST Code Graph`): Parses source files into concise AST dependency graphs to provide LLMs with global codebase context (classes, types, function signatures) while utilizing less than 1-2% of the total prompt token limit.
- **Git-Native Atomic Commit Pipeline** (`Version Control`): Executes every file modification inside the local git tree, automatically generating descriptive, conventional git commit messages with diff previews and seamless instant undo capabilities.
- **Test-Driven Autonomous Self-Correction** (`Self-Healing`): Integrates with local test runners and linters. Automatically captures stack traces upon failure, re-evaluates the faulty logic, and iterates on the code until the entire test suite turns green.
- **Multi-Model & Local LLM Interoperability** (`LLM Routing`): Supports top-tier cloud models (Claude 3.7 Sonnet, OpenAI o3-mini, GPT-4o) as well as offline, air-gapped local models via Ollama and LM Studio with customized edit-format adapters.

## 5-Stage Execution Lifecycle

1. **Command Ingestion & File Matching** [`Scoping`]: Developer enters a prompt; Aider identifies relevant files using fuzzy matching and AST relevance scoring.
2. **Repo Map Context Assembly** [`Contextualization`]: Extracts identifiers and function signatures across the repository to prime the language model.
3. **Diff Formulation & Patching** [`Application`]: LLM generates surgical unified diffs; Aider verifies line numbers and updates the local filesystem.
4. **Automated Linter & Test Verification** [`Validation`]: Runs project test commands; if errors are detected, error tracebacks are fed back for auto-repair.
5. **Semantic Git Commit** [`Commit`]: Stages changes and commits them with an auto-generated semantic message (e.g. 'feat: add OAuth auth flow').

## Key Capabilities

- **Multi-File Coordinated Editing** (`Refactoring`): Refactors across frontend components, backend controllers, and database schemas in a single unified operation.
- **Voice Coding & Dictation** (`Productivity`): Speak coding commands aloud in natural language using integrated Whisper audio transcription.
- **Interactive Web URL Scraping** (`Context Retrieval`): Scrapes API documentation or GitHub issues on the fly to ground code generation in up-to-date specifications.
- **Unified Diff Inspection** (`Verification`): Renders clean color-coded terminal diffs before committing changes, giving developers complete oversight.
- **Local Offline Model Support** (`Privacy`): Runs 100% locally with Ollama (DeepSeek-Coder, Qwen2.5-Coder) without sending code over external networks.
- **Scriptable Headless CI Mode** (`CI/CD`): Execute automated batch maintenance, code formatting, and security patch migrations in CI/CD pipelines.

## Integration & Deployment Topology

Aider installs effortlessly as a Python CLI via `pip install aider-chat` or through `pipx`. It operates natively across macOS, Linux, and Windows terminals. 

It connects directly with major AI providers via environment variables (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, `DEEPSEEK_API_KEY`) or local endpoints via `ollama run qwen2.5-coder`. Aider includes terminal shell completions, browser-based web GUI mode (`aider --gui`), and plugins for VS Code, Neovim, and JetBrains IDEs.

## Production Use Cases

- **End-to-End Feature Development** (`Full-Stack`): Prompt Aider to build complete full-stack features from REST API endpoints down to UI React components.
- **Automated Test Suite Repair** (`Bug Fixing`): Run Aider against broken unit test suites to automatically diagnose failures and patch underlying bugs.
- **Large-Scale Framework Migrations** (`Migrations`): Safely upgrade deprecated APIs and migrate libraries across hundreds of repository files simultaneously.
- **Interactive PR Review Fixes** (`Code Review`): Feed pull request review comments directly into Aider to resolve reviewer feedback in seconds.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://aider.chat](https://aider.chat) |
| 📦 GitHub | [https://github.com/paul-gauthier/aider](https://github.com/paul-gauthier/aider) |
| 📚 Documentation | [https://aider.chat/docs](https://aider.chat/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
