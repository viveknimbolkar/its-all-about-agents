---
name: Crush
slug: crush
category: Coding
description: Fast and minimalist terminal AI coding agent powered by AST parsing and instant code execution.
creator: Crush AI
frameworks:
  - Terminal Agent Runner
technologies:
  - Rust
  - Tree-Sitter
  - Terminal UI
  - LLM APIs
tags:
  - coding
  - terminal
  - cli
  - rust
  - fast
status: active
openSource: true
website: https://github.com/crush-sh/crush
github: https://github.com/crush-sh/crush
documentation: https://github.com/crush-sh/crush#readme
featured: false
---

# Crush

> Fast and minimalist terminal AI coding agent powered by AST parsing and instant code execution.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Crush AI |
| **Primary Language** | Rust |
| **Framework** | Terminal Agent Runner |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `crush` |

## Executive Overview & Architecture

**Crush** is a high-speed terminal AI coding assistant designed for instant code editing, command execution, and rapid development. Built for developers who live in the terminal, Crush delivers sub-second response times, interactive diff previews, and direct filesystem modifications without leaving your shell.

Crush integrates directly with your local Git repository to create commits, run tests, and manage feature branches.

## Core Architectural Pillars

- **Sub-Second Terminal Engine** (`Speed`): Ultra-low-latency terminal agent optimized for fast iterative code edits.
- **Interactive In-Terminal Diffing** (`Diffs`): Renders syntax-highlighted diffs directly in the terminal window for fast review.
- **Git-Native Operations** (`Git`): Directly stages, commits, and branches code with semantic messages.
- **Multi-Model Flexibility** (`Models`): Connects to Claude 3.7 Sonnet, GPT-4o, and local models via Ollama.

## 5-Stage Execution Lifecycle

1. **Command Submission** [`Input`]: Developer submits a prompt in the Crush terminal interface.
2. **Target File Scoping** [`Scoping`]: Crush identifies relevant files using fuzzy matching.
3. **Diff Generation** [`Diffing`]: Generates precision code diffs with syntax highlighting.
4. **User Approval** [`Approval`]: Developer confirms the proposed changes in the terminal.
5. **Disk Modification** [`Commit`]: Applies changes and commits to git.

## Key Capabilities

- **Instant Shell Coding** (`Speed`): Prompt and edit source files in seconds right from your terminal prompt.
- **Terminal Diff Inspection** (`Verification`): Review proposed edits line-by-line before applying them to disk.
- **Automated Test Runs** (`Testing`): Executes test commands and automatically fixes errors upon failure.
- **Git Integration** (`Git`): Automatically creates semantic git commits for verified changes.
- **Local Model Support** (`Privacy`): Runs offline with Ollama for complete privacy.
- **Cross-Platform CLI** (`Cross-Platform`): Supports macOS, Linux, and Windows.

## Integration & Deployment Topology

Crush installs via npm or Homebrew. It connects with Anthropic, OpenAI, and Ollama.

## Production Use Cases

- **Rapid Terminal Refactoring** (`Refactoring`): Refactor functions and modules directly from your terminal session.
- **Automated Bug Fixing** (`Debugging`): Feed test error outputs into Crush to get immediate patches.
- **Quick Script Creation** (`Scripting`): Scaffold utility scripts and configuration files in seconds.
- **Git Commit Curation** (`Git`): Generate meaningful git commits automatically for your working tree.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/crush-sh/crush](https://github.com/crush-sh/crush) |
| 📦 GitHub | [https://github.com/crush-sh/crush](https://github.com/crush-sh/crush) |
| 📚 Documentation | [https://github.com/crush-sh/crush#readme](https://github.com/crush-sh/crush#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
