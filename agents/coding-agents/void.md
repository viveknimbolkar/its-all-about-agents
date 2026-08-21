---
name: Void
slug: void
category: Coding
description: The open-source, privacy-first Cursor alternative giving developers complete control over their models.
creator: Void Team
frameworks:
  - Private AI Code Editor
technologies:
  - TypeScript
  - Electron
  - Ollama / vLLM
  - Anthropic / OpenAI
tags:
  - coding
  - ide
  - privacy
  - open-source
  - cursor-alternative
status: active
openSource: true
website: https://voideditor.com
github: https://github.com/voideditor/void
documentation: https://voideditor.com/docs
featured: true
---

# Void

> The open-source, privacy-first Cursor alternative giving developers complete control over their models.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Void Team |
| **Primary Language** | TypeScript |
| **Framework** | Private AI Code Editor |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | IDE Extension |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Local / Air-Gapped |
| **Status** | Active |
| **Slug** | `void` |

## Executive Overview & Architecture

**Void** is an open-source, developer-controlled AI code editor built as an open alternative to Cursor. Designed for developers who love Cursor's agentic capabilities but want total privacy, transparency, and the ability to bring their own API keys or local models, Void offers inline code editing, sidebar chat, multi-file agentic capabilities, and codebase search without cloud telemetry.

Void is built directly on top of VS Code. It gives developers complete control over their AI backend: you can plug in direct API keys for Anthropic (Claude 3.7 Sonnet), OpenAI (GPT-4o), DeepSeek, Google Gemini, or connect directly to local Ollama and vLLM servers running on your local network.

Void includes fast side-by-side diffing, codebase indexing via local vector embeddings, and an intuitive UI that mirrors the best aspects of modern AI editors while remaining 100% open source and privacy-focused.

## Core Architectural Pillars

- **Direct-to-Provider Architecture** (`Direct Connect`): Connects directly from your machine to AI providers (Anthropic, OpenAI, Ollama) with zero intermediary proxies or telemetry.
- **Native VS Code Fork Integration** (`Native Core`): Built on VS Code's core rendering engine for native multi-line diffing, fast symbol search, and extension compatibility.
- **Local Codebase Vector Indexing** (`Local Vector`): Indexes your workspace locally using LanceDB and local embeddings for private semantic code search.
- **Agentic Multi-File Refactoring** (`Multi-File`): Plans and applies changes across multiple project files simultaneously with live diff previews.

## 5-Stage Execution Lifecycle

1. **Prompt Submission** [`Prompt`]: Developer triggers inline edit (Cmd+K) or opens sidebar chat with a natural language prompt.
2. **Local Vector Context Assembly** [`Context`]: Queries local LanceDB index for relevant code snippets and active editor buffer tokens.
3. **Direct LLM Streaming** [`Inference`]: Streams completions directly from the configured provider (Anthropic, OpenAI, Ollama).
4. **Visual Diff Review** [`Diff`]: Renders side-by-side color-coded diffs directly inside the editor buffer.
5. **Instant Acceptance** [`Acceptance`]: Developer accepts changes with Cmd+Enter or rejects them with Escape.

## Key Capabilities

- **Bring Your Own API Key (BYOK)** (`BYOK`): Use your own Anthropic, OpenAI, DeepSeek, or Gemini keys at raw API provider costs.
- **100% Local Model Support** (`Local Models`): Connect seamlessly to local Ollama, vLLM, or LM Studio instances for completely offline coding.
- **Inline Code Generation (Ctrl/Cmd + K)** (`Inline Edit`): Select code and instruct Void to refactor, optimize, or add features with visual diffs.
- **Semantic Codebase Chat (@codebase)** (`Code Search`): Ask architectural questions across your entire project with local vector context.
- **One-Click VS Code Migration** (`Migration`): Imports all your extensions, themes, and keybindings from VS Code on first launch.
- **Open Source (Apache 2.0)** (`Open Source`): Transparent, community-driven codebase with zero telemetry or data collection.

## Integration & Deployment Topology

Void is distributed as a standalone desktop application for macOS, Windows, and Linux.

It requires no subscription: users simply enter their API keys or connect to local Ollama endpoints (`http://localhost:11434`).

## Production Use Cases

- **Private Enterprise Pair Programming** (`Privacy`): Develop sensitive proprietary codebases with local Ollama models without cloud telemetry.
- **Cost-Effective AI Development** (`Cost Savings`): Pay raw provider API rates (cents per million tokens) instead of recurring per-user monthly SaaS fees.
- **Multi-File Refactoring & Migrations** (`Refactoring`): Execute coordinated refactoring across multiple files with transparent diff verification.
- **Rapid Prototyping from Natural Language** (`Prototyping`): Generate boilerplate components, API handlers, and unit tests using Claude 3.7 Sonnet.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://voideditor.com](https://voideditor.com) |
| 📦 GitHub | [https://github.com/voideditor/void](https://github.com/voideditor/void) |
| 📚 Documentation | [https://voideditor.com/docs](https://voideditor.com/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
