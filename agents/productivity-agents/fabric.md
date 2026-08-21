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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Daniel Miessler |
| **Primary Language** | Go |
| **Framework** | CLI Prompt Pattern Engine |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `fabric` |

## Executive Overview & Architecture

**Fabric** is an open-source modular framework and CLI created by Daniel Miessler for augmenting human intelligence using structured AI prompts ('Patterns'). Fabric breaks down complex human workflows into reusable, highly optimized prompt modules that can be chained directly in the Unix terminal.

## Core Architectural Pillars

- **Modular Pattern Architecture** (`Patterns`): Curated library of markdown prompt patterns designed to solve specific human cognitive tasks.
- **Unix Pipeline Integration** (`Unix Pipes`): Seamlessly pipes text from terminal commands (curl, cat, pbpaste) through Fabric into downstream tools.
- **Multi-Model CLI Engine** (`CLI Engine`): Connects to OpenAI, Anthropic, Gemini, Groq, and local Ollama models with fast streaming.
- **Open Source (MIT)** (`Open Source`): Over 26,000 GitHub stars with active community pattern repository.

## 5-Stage Execution Lifecycle

1. **Input Ingestion via Stdin/Argument** [`Input`]: Pipes input text, file, or URL into Fabric CLI.
2. **Pattern Selection (`-p <pattern>`)** [`Pattern`]: Loads specified system prompt pattern from pattern library.
3. **LLM Streaming Inference** [`Inference`]: Streams prompt and context to configured model provider.
4. **Markdown Formatting** [`Formatting`]: Formats output according to pattern constraints (bullet points, sections).
5. **Stdout Delivery** [`Delivery`]: Outputs formatted text to terminal or downstream pipe.

## Key Capabilities

- **Terminal Pipe Chaining (`cat file | fabric -p extract_wisdom`)** (`Unix CLI`): Process text seamlessly using Unix pipes in the command line.
- **100+ Curated Cognitive Patterns** (`Patterns`): Pre-built patterns for extracting wisdom, summarizing YouTube videos, analyzing code, and writing essays.
- **YouTube Video Transcripts & Summaries** (`YouTube`): Fetch and summarize YouTube video transcripts in seconds directly from URLs.
- **Multi-Model Switching** (`Models`): Switch between Claude 3.7 Sonnet, GPT-4o, and local models with simple flags.
- **Custom Pattern Authoring** (`Custom Patterns`): Create and share custom company patterns in simple markdown files.
- **Fast Go/Python Implementation** (`Speed`): High-performance CLI with zero startup latency.

## Integration & Deployment Topology

Fabric installs via Go or Python (`go install github.com/danielmiessler/fabric@latest`). It connects with OpenAI, Anthropic, and Ollama.

## Production Use Cases

- **Extracting Core Wisdom from Long Articles** (`Summarization`): Extract key ideas, quotes, and takeaways from long essays and whitepapers.
- **Instant YouTube Video Summaries** (`Video AI`): Summarize 2-hour podcasts and conference talks in 30 seconds.
- **Security Vulnerability & Code Review** (`Security`): Pipe code diffs through security patterns to identify vulnerabilities.
- **Writing & Editing Polishing** (`Writing`): Improve prose, correct grammar, and adjust tone with specialized writing patterns.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/danielmiessler/fabric](https://github.com/danielmiessler/fabric) |
| 📦 GitHub | [https://github.com/danielmiessler/fabric](https://github.com/danielmiessler/fabric) |
| 📚 Documentation | [https://github.com/danielmiessler/fabric#readme](https://github.com/danielmiessler/fabric#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
