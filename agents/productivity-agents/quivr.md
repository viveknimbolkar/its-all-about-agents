---
name: Quivr
slug: quivr
category: Productivity
description: Open-source second brain empowering generative chat over all your files and apps.
creator: Stan Girard
frameworks:
  - Second Brain Knowledge Agent
technologies:
  - Python
  - Next.js
  - Supabase
  - Vector Embeddings
tags:
  - productivity
  - second-brain
  - rag
  - supabase
status: active
openSource: true
website: https://quivr.app
github: https://github.com/QuivrHQ/quivr
documentation: https://docs.quivr.app
featured: false
---

# Quivr

> Open-source second brain empowering generative chat over all your files and apps.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Stan Girard |
| **Primary Language** | Python |
| **Framework** | Second Brain Knowledge Agent |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `quivr` |

## Executive Overview & Architecture

**Quivr** is an open-source personal AI second brain and RAG assistant designed for private, local document search and conversational retrieval. With over 36,000 GitHub stars, Quivr lets users upload PDFs, Word docs, Markdown notes, audio files, and web links into customizable 'Brains' that can be queried using cloud or local LLMs.

## Core Architectural Pillars

- **Custom Brains Knowledge Architecture** (`Brains`): Create isolated knowledge collections ('Brains') with distinct documents, permissions, and models.
- **Multi-Format Document Parsing Engine** (`Document Ingestion`): Ingests PDFs, Word documents, Markdown, CSVs, MP3s, and web URLs into vector embeddings.
- **100% Self-Hostable Supabase Backbone** (`Supabase`): Built on Supabase (PostgreSQL + pgvector) for scalable, secure vector search.
- **Local & Cloud Model Interoperability** (`Model Router`): Connect to OpenAI, Anthropic, Mistral, Groq, and local Ollama inference clusters.

## 5-Stage Execution Lifecycle

1. **Document Upload to Brain** [`Upload`]: User uploads PDF, doc, or URL into selected Brain collection.
2. **Chunking & Vector Embedding** [`Embedding`]: Parses text, generates embeddings, and stores chunks in pgvector.
3. **User Query Ingestion** [`Query`]: User asks a question in the Quivr chat interface.
4. **Hybrid Vector Search** [`Retrieval`]: Retrieves top matching document chunks from the active Brain.
5. **Grounded Answer Streaming** [`Delivery`]: Streams answer with direct source document citations.

## Key Capabilities

- **Chat with Any Document** (`Document Q&A`): Upload complex technical manuals, contracts, and research papers to ask questions.
- **Modular Knowledge Brains** (`Brains`): Organize documents into dedicated Brains for different projects and domains.
- **Self-Hostable with Docker** (`Self-Hosted`): Deploy on private servers with Docker Compose for complete data sovereignty.
- **Offline Local Model Support** (`Privacy`): Run fully offline with Ollama for zero external data sharing.
- **Public Brain Sharing** (`Sharing`): Share curated knowledge collections with teammates or the public via URL.
- **Open Source (Apache 2.0)** (`Open Source`): Over 36,000 GitHub stars with active open-source contributor community.

## Integration & Deployment Topology

Quivr deploys via Docker Compose (`docker compose up -d`). It connects with OpenAI, Anthropic, Supabase, and Ollama.

## Production Use Cases

- **Legal Contract & Compliance Analysis** (`Legal`): Search across hundreds of corporate agreements and policy documents with citations.
- **Academic Literature Review** (`Research`): Upload research papers to extract methodologies, findings, and comparative data.
- **Corporate Onboarding Knowledge Base** (`HR`): Provide new employees with instant answers across internal company wikis.
- **Personal Second Brain** (`PKM`): Organize personal articles, book highlights, and notes in a private searchable vault.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://quivr.app](https://quivr.app) |
| 📦 GitHub | [https://github.com/QuivrHQ/quivr](https://github.com/QuivrHQ/quivr) |
| 📚 Documentation | [https://docs.quivr.app](https://docs.quivr.app) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
