---
name: Plandex
slug: plandex
category: Coding
description: Open-source terminal-based AI coding engine built for complex, multi-file software engineering tasks.
creator: Plandex Inc.
frameworks:
  - Branching AI Coding Engine
technologies:
  - Go
  - Tree-Sitter
  - Git Branching
  - Multi-LLM
tags:
  - coding
  - cli
  - terminal
  - git-branching
  - open-source
status: active
openSource: true
website: https://plandex.ai
github: https://github.com/plandex-ai/plandex
documentation: https://docs.plandex.ai
featured: true
---

# Plandex

> Open-source terminal-based AI coding engine built for complex, multi-file software engineering tasks.

## Overview

Plandex is an open-source, terminal-based AI coding engine written in Go. Designed specifically for large, complex software projects, Plandex introduces **isolated plan branches**, context management for massive codebases, and interactive diff reviews to prevent destructive AI code modifications.

## Capabilities

- ✅ Sandboxed plan branches that accumulate changes before applying them to working files
- ✅ Sub-tree context loading with precise AST token budgeting
- ✅ Multi-model routing (Claude 3.7, GPT-4o, DeepSeek R1)
- ✅ Rewind and checkpoint time-travel capabilities for AI coding plans
- ✅ CLI and web UI for side-by-side visual diff reviews

## Use Cases

- **Complex Multi-File Features**: Plan and execute architecture changes touching dozens of files cleanly.
- **Trial & Branching Experiments**: Prototype feature alternatives in sandboxed branches without dirtying Git.
- **Interactive Terminal Pair Programming**: Direct AI changes iteratively using natural language instructions.
