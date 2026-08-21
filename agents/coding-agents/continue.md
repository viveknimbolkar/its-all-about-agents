---
name: Continue
slug: continue
category: Coding
description: Open-source AI code assistant for VS Code and JetBrains IDEs.
creator: Continue Dev
frameworks:
  - Custom Framework
technologies:
  - TypeScript
  - Python
  - VS Code API
  - JetBrains Plugin API
tags:
  - coding
  - ide
  - code-completion
  - vscode
  - jetbrains
status: active
openSource: true
website: https://continue.dev
github: https://github.com/continuedev/continue
documentation: https://docs.continue.dev
featured: false
---

# Continue

> Open-source AI code assistant for VS Code and JetBrains IDEs.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Continue Dev |
| **Primary Language** | TypeScript |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | IDE Extension |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `continue` |

## Executive Overview & Architecture

**Continue** is the leading open-source AI code assistant designed to seamlessly connect any language model with Visual Studio Code and JetBrains IDEs. Built as an open and extensible platform, Continue gives developers complete freedom over their AI stack—enabling chat, code generation, tab autocomplete, and automated edits with both cloud providers and 100% private, self-hosted local models.

The architecture of Continue is built around a modular **Core Server** communicating with IDE extension clients over JSON-RPC. Continue offers two primary interaction paradigms: an interactive chat sidebar powered by context providers (`@file`, `@folder`, `@codebase`, `@docs`, `@git`) and a blazing-fast **Tab Autocomplete engine** optimized for low-latency code completion using models like StarCoder2, DeepSeek-Coder, and Codestral.

Continue pioneers enterprise data sovereignty. Because it is completely open source (Apache 2.0) and communicates directly with your chosen LLM endpoint without proxying data through third-party servers, organizations can deploy Continue across thousands of developer workstations while connecting exclusively to air-gapped on-premises inference clusters (vLLM, Ollama, LM Studio, TGI).

With over 36,000 GitHub stars and extensive enterprise adoption, Continue supports custom slash commands (`/test`, `/edit`, `/comment`), Model Context Protocol (MCP) integrations, codebase-wide embeddings for semantic search, and centralized `config.json` sharing for enterprise development teams.

## Core Architectural Pillars

- **Dual-Engine Architecture (Chat & Tab Autocomplete)** (`Dual Engine`): Separates interactive conversational reasoning from ultra-low-latency (sub-100ms) inline tab completions using dedicated completion models and caching.
- **Context Provider Subsystem (@-Mentions)** (`Context System`): Modular context indexing allowing developers to pull files, folders, codebase embeddings, git diffs, and live documentation into the prompt with simple @-mentions.
- **100% Data Sovereignty & Zero-Proxy Architecture** (`Privacy`): Client connects directly from the IDE to LLM inference endpoints (Ollama, vLLM, Anthropic, OpenAI) with no intermediary telemetry or cloud proxies.
- **Cross-IDE Extensibility (VS Code & JetBrains)** (`Cross-IDE`): Unified core engine supporting Visual Studio Code, IntelliJ IDEA, PyCharm, WebStorm, and all JetBrains IDE flavors with identical functionality.

## 5-Stage Execution Lifecycle

1. **User Prompt & Context Resolution** [`Context`]: Developer enters a query with @-mentions; Continue gathers referenced files, diffs, and docs.
2. **Prompt Formatting & System Rules Injection** [`Prompting`]: Applies `.continuerules` and wraps context into the model's specialized chat or edit template.
3. **Direct LLM Inference Stream** [`Inference`]: Streams tokens directly from the configured provider (Ollama, Anthropic, OpenAI, Azure).
4. **Inline Diff Preview & Code Insertion** [`Preview`]: Renders code proposals as highlighted inline diffs in the active editor buffer.
5. **Developer Acceptance & Buffer Commit** [`Acceptance`]: Developer accepts changes with a single keystroke (Cmd/Ctrl + Enter) into the active file.

## Key Capabilities

- **Blazing-Fast Tab Autocomplete** (`Autocomplete`): Sub-100ms inline code predictions tailored to surrounding file context and project conventions.
- **Semantic Codebase Embeddings** (`Vector Search`): Indexes the entire codebase into a local LanceDB vector store for instant semantic symbol search.
- **Custom Slash Commands** (`Automation`): Automate repetitive workflows with built-in or custom commands like `/test`, `/explain`, and `/refactor`.
- **Custom System Prompts & Rule Files** (`Governance`): Enforce project-specific architectural rules using `.continuerules` markdown configuration files.
- **Model Context Protocol (MCP) Client** (`MCP Protocols`): Access external data sources and execution tools via standardized Model Context Protocol servers.
- **Centralized Team Configuration** (`Enterprise`): Share standardized model setups, context providers, and prompt templates across development teams.

## Integration & Deployment Topology

Continue installs directly from the VS Code Marketplace and JetBrains Plugin Repository. Configuration is managed via a clean `~/.continue/config.json` or workspace-level `.continue/config.json`.

It natively connects to Ollama, LM Studio, vLLM, HuggingFace TGI, Anthropic Claude, OpenAI, DeepSeek, Google Gemini, and AWS Bedrock. Organizations can deploy private LLM gateways and enforce standardized configurations across entire engineering organizations.

## Production Use Cases

- **Self-Hosted Private AI Coding** (`Security`): Run enterprise-grade AI pair programming in air-gapped financial or healthcare environments with local Ollama/vLLM.
- **Instant Unit Test Generation** (`Testing`): Select functions and run `/test` to generate comprehensive unit test suites using project frameworks.
- **Context-Aware Architecture Q&A** (`Documentation`): Ask natural language questions about complex legacy codebases using `@codebase` semantic search.
- **Cross-Language Code Translation** (`Refactoring`): Translate legacy Java or C++ algorithms into modern Go, Rust, or TypeScript with full context awareness.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://continue.dev](https://continue.dev) |
| 📦 GitHub | [https://github.com/continuedev/continue](https://github.com/continuedev/continue) |
| 📚 Documentation | [https://docs.continue.dev](https://docs.continue.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
