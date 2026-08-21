---
name: Khoj
slug: khoj
category: Productivity
description: Open-source personal AI second brain and desktop assistant indexing your notes, docs, and calendar.
creator: Khoj Inc.
frameworks:
  - Personal Knowledge Agent
technologies:
  - Python
  - Emacs / Obsidian
  - Vector Embeddings
  - PyTorch
tags:
  - productivity
  - second-brain
  - notes
  - obsidian
  - desktop
status: active
openSource: true
website: https://khoj.dev
github: https://github.com/khoj-ai/khoj
documentation: https://docs.khoj.dev
featured: false
---

# Khoj

> Open-source personal AI second brain and desktop assistant indexing your notes, docs, and calendar.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Khoj Inc. |
| **Primary Language** | Python |
| **Framework** | Personal Knowledge Agent |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `khoj` |

## Executive Overview & Architecture

**Khoj** is an open-source, self-hostable AI personal second brain and assistant. Designed for total privacy and offline capability, Khoj indexes your local markdown files, PDF documents, Org-mode notes, GitHub repositories, and images—allowing you to search and chat with your personal knowledge base using local or cloud LLMs.

## Core Architectural Pillars

- **Local Semantic Knowledge Indexing** (`Vector Index`): Embeds local Markdown, PDF, Org-mode, and Obsidian notes into vector stores for instant retrieval.
- **100% Offline & Self-Hostable** (`Privacy`): Runs completely offline on local hardware with Ollama and local embedding models.
- **Multi-Platform Client Suite** (`Cross-Platform`): Native desktop apps for macOS, Windows, Linux, Obsidian plugin, Emacs package, and web UI.
- **Automated Daily Briefings & Search** (`Briefings`): Generates daily summaries from your notes and answers natural language questions.

## 5-Stage Execution Lifecycle

1. **Local File Indexing** [`Indexing`]: Khoj parses and embeds local documents into semantic vector index.
2. **User Query Ingestion** [`Query`]: User asks a question via desktop app, Obsidian, or web UI.
3. **Hybrid Semantic Retrieval** [`Retrieval`]: Retrieves relevant notes, documents, and previous chat context.
4. **Grounded LLM Reasoning** [`Reasoning`]: Synthesizes answer grounded exclusively in your personal documents.
5. **Answer with File Links** [`Delivery`]: Delivers answer with direct clickable links to source markdown files.

## Key Capabilities

- **Chat with Local Files & Notes** (`Local Search`): Ask questions across your entire personal archive of notes, PDFs, and documents.
- **Obsidian & Emacs Integration** (`Plugins`): Search and interact with Khoj directly inside Obsidian or Emacs.
- **Internet-Augmented Web Search** (`Web Search`): Optionally search the live web to combine personal notes with current information.
- **Offline Local Model Support** (`Privacy`): Run fully air-gapped with Ollama for zero data leakage.
- **Automated Image Generation & Voice** (`Multimodal`): Generate images and transcribe voice notes using open-source models.
- **Open Source (AGPL-3.0)** (`Open Source`): Over 8,000 GitHub stars with active personal knowledge management community.

## Integration & Deployment Topology

Khoj installs via pip (`pip install khoj`), Docker, or native desktop installers. It integrates with Obsidian, Emacs, OpenAI, and Ollama.

## Production Use Cases

- **Personal Knowledge Management (PKM)** (`PKM`): Instantly search across years of personal notes, research papers, and journal entries.
- **Offline Private Research Assistant** (`Privacy`): Conduct sensitive research with complete data privacy on local hardware.
- **Developer Code & Notes Assistant** (`Developer`): Search across project markdown files, technical docs, and code snippets.
- **Automated Daily Planning** (`Productivity`): Generate daily briefings from your calendar and task notes.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://khoj.dev](https://khoj.dev) |
| 📦 GitHub | [https://github.com/khoj-ai/khoj](https://github.com/khoj-ai/khoj) |
| 📚 Documentation | [https://docs.khoj.dev](https://docs.khoj.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
