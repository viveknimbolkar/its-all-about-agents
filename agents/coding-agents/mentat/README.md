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

## Overview

Mentat is an open-source command-line AI coding assistant that can read, understand, and coordinate edits across entire codebases directly from your shell. Unlike single-file autocomplete plugins, Mentat maintains a mental model of your project and applies unified multi-file diffs in real time.

## Capabilities

- ✅ Interactive terminal interface for continuous pair programming
- ✅ Multi-file git-aware diff application and rollback
- ✅ Context inclusion by file path, glob pattern, or line range
- ✅ Real-time token usage and cost estimation
- ✅ Support for local and frontier cloud LLMs

## Use Cases

- **Terminal-Driven Feature Building**: Develop new features without leaving your command-line environment.
- **Large-Scale Multi-File Refactors**: Rename abstractions and update usages across dozens of modules.
- **Interactive Code Auditing**: Ask questions about architecture and data flows in complex repos.
