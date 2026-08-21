---
name: Refact.ai
slug: refact-ai
category: Coding
description: Open-source AI code assistant, completion engine, and self-hosted model fine-tuning server.
creator: Small AI Labs
frameworks:
  - Enterprise Self-Hosted Code Agent
technologies:
  - Rust
  - Python
  - PyTorch
  - VS Code / JetBrains
tags:
  - coding
  - self-hosted
  - fine-tuning
  - enterprise
  - open-source
status: active
openSource: true
website: https://refact.ai
github: https://github.com/smallcloudai/refact
documentation: https://refact.ai/docs
featured: false
---

# Refact.ai

> Open-source AI code assistant, completion engine, and self-hosted model fine-tuning server.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Small AI Labs |
| **Primary Language** | Rust |
| **Framework** | Enterprise Self-Hosted Code Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | IDE Extension |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `refact-ai` |

## Executive Overview & Architecture

**Refact.ai** (by SmallCloud) is an open-source, self-hostable AI coding assistant and agent designed for complete privacy and enterprise data sovereignty. Refact combines fine-tuned open-weights models (such as Refact-1.6B and Qwen2.5-Coder) with plugins for Visual Studio Code and JetBrains IDEs.

Refact features a self-hosted **Enterprise Server** that can be deployed on-premises in Docker or Kubernetes. It provides ultra-fast code completion, in-editor chat, and multi-file refactoring agents while ensuring that not a single line of proprietary code ever leaves your private infrastructure.

## Core Architectural Pillars

- **Self-Hosted Enterprise Server** (`Self-Hosted`): Deployable via Docker/Kubernetes on private on-premises GPU infrastructure with zero cloud dependencies.
- **Fine-Tuned Specialized Code Models** (`Fine-Tuned`): Uses custom-tuned models (Refact-1.6B, Codestral, Qwen) optimized for fast code completion and editing.
- **Cross-IDE Native Integration** (`Cross-IDE`): Native extensions for VS Code and all JetBrains IDEs (IntelliJ, PyCharm, WebStorm).
- **Autonomous Refactoring Agent** (`Agentic`): Multi-file coding agent that plans, edits, and verifies code inside your project workspace.

## 5-Stage Execution Lifecycle

1. **Editor Action Trigger** [`Trigger`]: Developer types in editor or submits a prompt in Refact sidebar.
2. **Context Gathering** [`Context`]: Gathers surrounding code context and active file imports.
3. **On-Premises Inference** [`Inference`]: Refact server executes model inference on private GPU hardware.
4. **Inline Diff / Ghost Text** [`Rendering`]: Renders ghost text completion or side-by-side diff in the editor.
5. **Developer Acceptance** [`Acceptance`]: Developer accepts changes with Tab or Cmd+Enter.

## Key Capabilities

- **Sub-100ms Code Completion** (`Autocomplete`): Blazing fast inline tab completions running on local GPU hardware.
- **100% On-Premises Privacy** (`Privacy`): Keep all source code inside your private network for complete security compliance.
- **In-Editor AI Chat & Refactor** (`Chat`): Highlight code and prompt Refact to refactor, explain, or write unit tests.
- **Multi-File Agent Mode** (`Agent`): Autonomous agent mode capable of planning and modifying multiple files.
- **Enterprise Team Dashboard** (`Enterprise`): Manage team access, monitor token metrics, and configure server models.
- **Open Source (BSD-3-Clause)** (`Open Source`): Fully open-source platform with commercial enterprise support available.

## Integration & Deployment Topology

Refact server is deployed via Docker (`docker run -d -p 8008:8008 smallcloud/refact_self_hosting`). Extensions install from VS Code Marketplace and JetBrains Plugin Repository.

## Production Use Cases

- **Enterprise Private AI Coding** (`Security`): Equip entire engineering teams with AI coding without sending data to third-party clouds.
- **Rapid Code Completion** (`Productivity`): Boost daily developer velocity with ultra-low-latency inline autocomplete.
- **Unit Test Generation** (`Testing`): Generate test suites matching enterprise testing standards and frameworks.
- **Codebase Refactoring** (`Refactoring`): Execute safe refactoring with in-editor diff verification.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://refact.ai](https://refact.ai) |
| 📦 GitHub | [https://github.com/smallcloudai/refact](https://github.com/smallcloudai/refact) |
| 📚 Documentation | [https://refact.ai/docs](https://refact.ai/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
