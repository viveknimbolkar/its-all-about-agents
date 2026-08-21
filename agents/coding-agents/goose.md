---
name: Goose
slug: goose
category: Coding
description: Open-source developer AI agent by Block that supercharges software engineering in the CLI.
creator: Block
frameworks:
  - Custom Agent Framework
technologies:
  - Rust
  - Python
  - MCP
  - CLI
tags:
  - coding
  - cli
  - developer-tools
  - rust
  - mcp
status: active
openSource: true
website: https://block.github.io/goose
github: https://github.com/block/goose
documentation: https://block.github.io/goose/docs
featured: false
---

# Goose

> Open-source developer AI agent by Block that supercharges software engineering in the CLI.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Block |
| **Primary Language** | Rust |
| **Framework** | Custom Agent Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `goose` |

## Executive Overview & Architecture

**Goose** is an open-source, extensible AI developer agent developed by Block (formerly Square) in Rust. Designed to automate complex software engineering workflows directly from your developer desktop and terminal, Goose combines high-performance native execution with an extensible tool plugin architecture.

Unlike cloud-only agents, Goose runs directly on your local operating system as a native Rust binary. It provides both an intuitive desktop GUI and a powerful CLI interface. Goose connects to your local development environment—giving the agent safe, verified access to your shell, file system, git repositories, and developer tools.

A cornerstone of Goose is its **Extensible Plugin Ecosystem**. Developers can easily author and plug in custom tool extensions (written in Python, Rust, or any language) to extend Goose's capabilities—such as querying internal enterprise databases, interacting with Jira/Linear, manipulating cloud infrastructure, or triggering custom build pipelines.

Goose is completely model-agnostic, supporting Anthropic Claude, OpenAI GPT, Google Gemini, Databricks, Snowflake Cortex, and local Ollama models. With its strong emphasis on developer ergonomics, privacy, and open-source transparency, Goose empowers developers to offload repetitive engineering tasks without sacrificing control over their local environment.

## Core Architectural Pillars

- **High-Performance Rust Native Core** (`Rust Core`): Built in Rust for ultra-low memory overhead, instant startup times, and deterministic concurrent execution across desktop and terminal environments.
- **Extensible Tool Plugin Architecture** (`Plugin System`): Modular plugin interface allowing developers to write custom tools in Python, TypeScript, or Rust to integrate proprietary APIs and databases.
- **Dual Interface (Desktop GUI & Terminal CLI)** (`Dual UI`): Seamlessly switch between an interactive desktop graphical application and a high-speed command-line interface.
- **Local Execution & Strict Sandbox Permissions** (`Security`): Runs directly on developer hardware with granular permission confirmation before modifying files or executing terminal scripts.

## 5-Stage Execution Lifecycle

1. **Goal Input & Plugin Discovery** [`Initialization`]: User submits an objective; Goose loads active plugins and inspects available tool definitions.
2. **Context Gathering & File Exploration** [`Planning`]: Goose explores the local project tree, reads relevant source files, and builds an execution plan.
3. **Tool Invocation & File Patching** [`Execution`]: Calls file editing tools and executes terminal commands with real-time output feedback.
4. **Automated Verification & Error Recovery** [`Validation`]: Runs test commands to verify modifications; self-corrects if compiler errors arise.
5. **Task Completion & Summary** [`Delivery`]: Provides a concise summary of all changes made and actions taken for developer review.

## Key Capabilities

- **Automated Codebase Refactoring** (`Refactoring`): Plans and executes multi-file migrations and syntax updates across large codebases.
- **Shell Command & Script Execution** (`Terminal`): Runs build scripts, package managers, and automated test runners with live output parsing.
- **Custom Tool Plugin Authoring** (`Extensibility`): Add domain-specific tools in a few lines of Python or Rust to integrate internal APIs.
- **Model Provider Flexibility** (`Multi-Model`): Connect to Claude 3.7 Sonnet, GPT-4o, Databricks, or local Ollama endpoints with zero lock-in.
- **Session History & Persistence** (`State Management`): Maintains conversation context and operational checkpoints across extended coding sessions.
- **100% Open Source (Apache 2.0)** (`Open Source`): Fully open-source platform created and maintained by Block's developer tools engineering team.

## Integration & Deployment Topology

Goose installs on macOS via Homebrew (`brew install block/goose/goose`), on Linux via precompiled binaries or Cargo (`cargo install goose-cli`), and on Windows.

It configures via simple YAML/JSON files and supports environment variables for API keys (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`). Plugins can be installed with a single command (`goose plugins install <plugin-name>`).

## Production Use Cases

- **Automated Project Onboarding & Setup** (`Onboarding`): Instruct Goose to configure developer environments, install dependencies, and run initial database seeds.
- **Multi-File Codebase Modernization** (`Refactoring`): Refactor legacy codebase patterns across multiple repositories simultaneously using custom rules.
- **Automated Scripting & DevOps Tasks** (`DevOps`): Automate complex infrastructure scripts, Terraform validations, and Docker image builds.
- **Proprietary Internal Tool Orchestration** (`Enterprise`): Integrate custom company APIs via plugins to automate internal service deployments and data queries.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://block.github.io/goose](https://block.github.io/goose) |
| 📦 GitHub | [https://github.com/block/goose](https://github.com/block/goose) |
| 📚 Documentation | [https://block.github.io/goose/docs](https://block.github.io/goose/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
