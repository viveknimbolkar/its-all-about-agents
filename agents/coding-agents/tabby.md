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

## Overview

Tabby is an open-source, self-hosted AI coding assistant designed as a private alternative to GitHub Copilot. Built with high-performance Rust, Tabby runs locally or on internal servers without leaking proprietary code to third-party cloud APIs.

## Capabilities

- ✅ Ultra-fast self-hosted inline code completion engine
- ✅ In-editor conversational chat and code refactoring
- ✅ Tree-sitter AST repository indexing and symbol resolution
- ✅ Support for VS Code, IntelliJ, NeoVim, and Eclipse
- ✅ Consumer GPU and server deployment with Docker and vLLM

## Use Cases

- **Private On-Premises Code Completion**: Deploy offline code assistance for air-gapped enterprise environments.
- **Context-Aware IDE Chat**: Ask technical questions about proprietary internal codebases.
- **Custom Model Fine-Tuning**: Serve models fine-tuned on internal company style guides.
