---
name: Mentat
slug: mentat
category: Coding
description: Open-source AI coding assistant that coordinates multi-file edits directly from the terminal.
creator: Abante AI
frameworks:
  - Terminal Agent Loop
technologies:
  - Python
  - Git
  - AST Parsing
  - OpenAI / Anthropic
tags:
  - coding
  - cli
  - terminal
  - open-source
status: active
openSource: true
website: https://mentat.ai
github: https://github.com/AbanteAI/mentat
documentation: https://mentat.ai/docs
featured: false
---

# Mentat

> Open-source AI coding assistant that coordinates multi-file edits directly from the terminal.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Abante AI |
| **Primary Language** | Python |
| **Framework** | Terminal Agent Loop |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `mentat` |

## Executive Overview & Architecture

**Mentat** is an open-source, terminal-first AI coding agent created by Abante AI that edits code directly within your existing repository. Unlike chat windows where code must be manually copied, Mentat operates as a surgical code manipulation engine capable of coordinating edits across multiple source files simultaneously.

Mentat utilizes an interactive terminal UI and AST syntax trees to apply clean, verified diffs directly into your project files with developer approval.

## Core Architectural Pillars

- **Terminal-Native Manipulation Engine** (`Terminal Core`): Direct command-line interface for multi-file code editing with zero UI overhead.
- **Interactive File Scoping** (`Context Scoping`): Dynamically add files, directories, or git diffs to the context window with simple commands.
- **Syntax-Aware Patch Application** (`Patching`): Generates precision unified diffs matching project formatting and conventions.
- **Multi-Model Intelligence** (`Models`): Connects to Claude 3.7 Sonnet, GPT-4o, and local models.

## 5-Stage Execution Lifecycle

1. **Mentat Launch (`mentat <files>`)** [`Launch`]: Developer launches Mentat specifying target files or directories.
2. **Prompt Submission** [`Prompt`]: Developer enters natural language instructions in the terminal.
3. **Diff Generation** [`Diffing`]: Mentat generates side-by-side color diffs for all affected files.
4. **Developer Approval** [`Review`]: Developer reviews, accepts, or requests modifications to the proposed diff.
5. **Disk Patch Application** [`Application`]: Writes verified changes to disk.

## Key Capabilities

- **Multi-File Coordinated Edits** (`Refactoring`): Updates multiple files simultaneously with precision line-level diffs.
- **Interactive Terminal Workflow** (`TUI`): Review and accept changes with clean keyboard shortcuts.
- **Git Context Awareness** (`Git`): Automatically pulls uncommitted git changes and active branch status into context.
- **Test Execution & Feedback** (`Testing`): Runs local test suites and iteratively debugs errors.
- **Open Source (Apache 2.0)** (`Open Source`): Fully open-source platform created by Abante AI.
- **Cross-Platform CLI** (`Cross-Platform`): Runs on macOS, Linux, and Windows.

## Integration & Deployment Topology

Mentat installs via pip (`pip install mentat`). It connects with OpenAI and Anthropic API keys.

## Production Use Cases

- **Multi-File Feature Development** (`Development`): Build full features across backend and frontend files in a single prompt.
- **Terminal-Based Bug Fixing** (`Bug Fixing`): Quickly fix failing test cases without switching between browser and IDE.
- **API Refactoring** (`Refactoring`): Update function signatures and call sites across your codebase.
- **Codebase Exploration** (`Exploration`): Ask questions about unfamiliar modules directly from your terminal.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://mentat.ai](https://mentat.ai) |
| 📦 GitHub | [https://github.com/AbanteAI/mentat](https://github.com/AbanteAI/mentat) |
| 📚 Documentation | [https://mentat.ai/docs](https://mentat.ai/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
