---
name: Tabby
slug: tabby
category: Coding
description: Self-hosted open-source AI coding assistant providing private code completion and chat.
creator: TabbyML
frameworks:
  - Self-Hosted Code Completion Engine
technologies:
  - Rust
  - TypeScript
  - CUDA / ROCm
  - Tree-Sitter
tags:
  - coding
  - self-hosted
  - privacy
  - rust
  - open-source
status: active
openSource: true
website: https://tabby.tabbyml.com
github: https://github.com/TabbyML/tabby
documentation: https://tabby.tabbyml.com/docs/
featured: true
---

# Tabby

> Self-hosted open-source AI coding assistant providing private code completion and chat.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | TabbyML |
| **Primary Language** | Rust |
| **Framework** | Self-Hosted Code Completion Engine |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `tabby` |

## Executive Overview & Architecture

**Tabby** (TabbyML) is an open-source, self-hosted AI coding assistant designed as a private, on-premises alternative to GitHub Copilot. Built for teams and enterprises that require 100% data sovereignty, Tabby lets you deploy state-of-the-art AI code completion and chat models directly on your own local GPU servers or private cloud infrastructure.

Tabby's architecture consists of a high-performance **Tabby Server** (written in Rust) that serves code completions with sub-100ms latency, coupled with lightweight editor extensions for VS Code, JetBrains IDEs, Vim/Neovim, and Eclipse. The server handles model inference, repository context indexing, and caching without any external internet dependency.

Tabby supports popular open-source code models including StarCoder2, DeepSeek-Coder, Qwen2.5-Coder, and Codestral. It features a built-in admin web console with user access management, model switching, and real-time usage analytics.

## Core Architectural Pillars

- **Self-Hosted Rust Inference Server** (`Rust Server`): High-throughput Rust server providing sub-100ms completions with CUDA, ROCm, Metal, and CPU acceleration.
- **100% Air-Gapped Data Sovereignty** (`Privacy`): All code, prompts, and completions remain inside your private local network with zero external data transfer.
- **Local Git Repository Indexing** (`Repo Index`): Continuously indexes your local git repositories to provide context-aware suggestions matching company patterns.
- **Universal Multi-Editor Extension Suite** (`Multi-IDE`): Native extensions for VS Code, IntelliJ, PyCharm, WebStorm, Neovim, and Eclipse.

## 5-Stage Execution Lifecycle

1. **Editor Keystroke Trigger** [`Trigger`]: Developer types in the editor; the extension captures preceding and following code context.
2. **Local Context Assembly** [`Context`]: Queries local repository index for relevant function signatures and imports.
3. **Rust Server Inference** [`Inference`]: Tabby server executes model inference on local GPU/CPU hardware.
4. **Inline Completion Stream** [`Rendering`]: Renders ghost text completion inline in the editor buffer.
5. **Developer Acceptance** [`Acceptance`]: Developer presses Tab to accept the suggested code instantaneously.

## Key Capabilities

- **Ultra-Fast Inline Autocomplete** (`Autocomplete`): Sub-100ms multi-line completions optimized for developer typing rhythm.
- **Interactive Sidebar Chat** (`Chat`): Ask questions, explain code, and generate unit tests using private local models.
- **Local GPU & CPU Acceleration** (`Hardware`): Runs efficiently on NVIDIA GPUs, AMD ROCm, Apple Silicon (Metal), or standard CPUs.
- **Admin Web Dashboard** (`Admin`): Manage team users, monitor token throughput, and configure model parameters via web GUI.
- **Open Weights Model Support** (`Models`): Deploy DeepSeek-Coder, StarCoder2, Qwen2.5-Coder, or custom fine-tuned weights.
- **100% Open Source (Apache 2.0)** (`Open Source`): Freely inspectable and customizable open-source platform with active community support.

## Integration & Deployment Topology

Tabby Server installs via Docker with one command (`docker run -p 8080:8080 -v $HOME/.tabby:/data tabbyml/tabby serve`). Extensions install from the VS Code Marketplace and JetBrains Plugin Repository.

It requires no external API keys and runs on consumer GPUs (RTX 3060/4090), Apple Silicon Macs, or enterprise data center GPUs (A100/H100).

## Production Use Cases

- **Air-Gapped Defense & Banking Development** (`Security`): Deploy enterprise AI pair programming inside secure, air-gapped networks with zero data leakage risks.
- **Proprietary Codebase Training & Context** (`Enterprise`): Connect Tabby to internal private repositories to generate completions tailored to proprietary frameworks.
- **Cost-Effective Team AI Coding** (`Cost Control`): Equip hundreds of developers with AI autocomplete on shared GPU servers without per-seat cloud fees.
- **Offline Developer Workstations** (`Offline`): Run fully functional AI code completion on developer laptops while traveling or working offline.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://tabby.tabbyml.com](https://tabby.tabbyml.com) |
| 📦 GitHub | [https://github.com/TabbyML/tabby](https://github.com/TabbyML/tabby) |
| 📚 Documentation | [https://tabby.tabbyml.com/docs/](https://tabby.tabbyml.com/docs/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
