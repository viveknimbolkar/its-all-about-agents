---
name: Langchain-Chatchat
slug: chatchat
category: Data
description: Open-source local knowledge base and offline RAG Q&A solution based on LangChain.
creator: Chatchat Team
frameworks:
  - Local RAG Framework
technologies:
  - Python
  - LangChain
  - Milvus / ChromaDB
  - FastChat
tags:
  - data
  - rag
  - local
  - offline
  - knowledge-base
status: active
openSource: true
website: https://github.com/chatchat-space/Langchain-Chatchat
github: https://github.com/chatchat-space/Langchain-Chatchat
documentation: https://github.com/chatchat-space/Langchain-Chatchat/wiki
featured: false
---

# Langchain-Chatchat

> Open-source local knowledge base and offline RAG Q&A solution based on LangChain.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | Chatchat Team |
| **Primary Language** | Python |
| **Framework** | Local RAG Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Local / Air-Gapped |
| **Status** | Active |
| **Slug** | `chatchat` |

## Executive Overview & Architecture

**Langchain-Chatchat** is a popular open-source local knowledge base Q&A and RAG application with over 32,000 GitHub stars. Built on LangChain and FastAPI, Chatchat enables enterprise teams to deploy secure, offline RAG systems over local documents (PDF, Word, Markdown, Excel) using open-source embedding and language models.

## Core Architectural Pillars

- **Local Knowledge Base RAG Core** (`RAG Core`): Combines Milvus, Qdrant, Chroma, and Faiss vector stores for high-speed local document retrieval.
- **100% Offline & Air-Gapped** (`Privacy`): Deploy on private GPU clusters (Ollama, FastChat, vLLM) with zero internet access.
- **FastAPI Backend & Streamlit GUI** (`FastAPI`): Modular API architecture with interactive web management dashboard.
- **Multi-Format Document Parsing** (`Parsing`): Parses PDF, DOCX, PPTX, TXT, Markdown, and CSV with customized text chunking.

## 5-Stage Execution Lifecycle

1. **Document Upload & Chunking** [`Indexing`]: Upload PDFs/docs; Chatchat chunks text and generates local embeddings.
2. **Question Ingestion** [`Query`]: User enters natural language question via web UI or API.
3. **Hybrid Vector Search** [`Retrieval`]: Retrieves top relevant document passages from local vector database.
4. **Local LLM Inference** [`Inference`]: Local model generates grounded answer citing retrieved passages.
5. **Answer Streaming with Citations** [`Delivery`]: Streams answer with direct references to source document filenames and page numbers.

## Key Capabilities

- **Chat with Local Document Vaults** (`Document Q&A`): Query enterprise document archives with accurate source citations.
- **100% Air-Gapped Data Security** (`Privacy`): Ensure proprietary corporate documents never leave internal servers.
- **Multiple Knowledge Base Management** (`Knowledge Bases`): Create isolated knowledge collections for different departments and teams.
- **Vector Search + Keyword Hybrid** (`Hybrid Search`): Combines dense vector embeddings with BM25 keyword search for maximum recall.
- **Open Source (Apache 2.0)** (`Open Source`): Over 32,000 GitHub stars and massive deployment across Asian enterprise teams.
- **REST API for External Apps** (`API`): Expose local knowledge base search as REST endpoints for enterprise portals.

## Integration & Deployment Topology

Chatchat deploys via Docker or Python (`pip install -r requirements.txt`). It connects with Ollama, FastChat, and Milvus.

## Production Use Cases

- **Enterprise Private Document Search** (`Enterprise`): Search internal corporate policies, technical wikis, and design documents privately.
- **Government & Banking Air-Gapped Q&A** (`Security`): Deploy secure RAG in air-gapped financial or government networks.
- **Technical Documentation Assistance** (`Engineering`): Provide engineering teams with instant answers across complex codebase documentation.
- **Customer Support Knowledge Base** (`Support`): Power customer support agents with verified answers from product manuals.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/chatchat-space/Langchain-Chatchat](https://github.com/chatchat-space/Langchain-Chatchat) |
| 📦 GitHub | [https://github.com/chatchat-space/Langchain-Chatchat](https://github.com/chatchat-space/Langchain-Chatchat) |
| 📚 Documentation | [https://github.com/chatchat-space/Langchain-Chatchat/wiki](https://github.com/chatchat-space/Langchain-Chatchat/wiki) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
