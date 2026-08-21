---
name: Fabric
slug: fabric
category: Productivity
description: Open-source framework for augmenting humans using curated AI prompts and CLI agent patterns.
creator: Daniel Miessler
frameworks:
  - CLI Prompt Pattern Engine
technologies:
  - Go
  - CLI
  - LLM APIs
  - Markdown
tags:
  - productivity
  - cli
  - prompts
  - augmentation
status: active
openSource: true
website: https://github.com/danielmiessler/fabric
github: https://github.com/danielmiessler/fabric
documentation: https://github.com/danielmiessler/fabric#readme
featured: true
---

# Fabric

> Open-source framework for augmenting humans using curated AI prompts and CLI agent patterns.

## Overview

Fabric is an open-source modular framework created by Daniel Miessler designed to augment human productivity using AI. Centered around reusable, granular prompt patterns ("Patterns"), Fabric allows users to pipe text, audio transcripts, YouTube videos, and markdown directly through specialized AI routines straight from the terminal.

## Capabilities

- ✅ 100+ community-curated task patterns (Extract Wisdom, Summarize, Create Essay)
- ✅ Unix philosophy CLI piping (`cat article.txt | fabric --pattern extract_wisdom`)
- ✅ YouTube transcript extraction and automatic distillation
- ✅ Multi-vendor LLM routing (Ollama, Anthropic, OpenAI, Groq)
- ✅ High-performance native Go binary with zero external dependencies

## Use Cases

- **Terminal-First Knowledge Distillation**: Extract key insights, quotes, and takeaways from long articles and transcripts.
- **Automated Content Repurposing**: Convert rough voice notes into structured essays, tweets, or documentation.
- **Developer Productivity Pipelines**: Pipe terminal diffs and logs directly into code explanation patterns.
