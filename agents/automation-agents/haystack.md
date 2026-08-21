---
name: Haystack
slug: haystack
category: Automation
description: Open-source modular framework for building custom LLM pipelines, RAG, and autonomous agent loops.
creator: deepset
frameworks:
  - Component Pipeline Architecture
technologies:
  - Python
  - PyTorch
  - ElasticSearch / Qdrant
  - Hugging Face
tags:
  - automation
  - pipeline
  - rag
  - enterprise
  - deepset
status: active
openSource: true
website: https://haystack.deepset.ai
github: https://github.com/deepset-ai/haystack
documentation: https://docs.haystack.deepset.ai
featured: true
---

# Haystack

> Open-source modular framework for building custom LLM pipelines, RAG, and autonomous agent loops.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | deepset |
| **Primary Language** | Python |
| **Framework** | Component Pipeline Architecture |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `haystack` |

## Executive Overview & Architecture

**Haystack** is deepset's open-source, modular Python framework for building production-grade LLM applications, search agents, and RAG pipelines. Built for high performance and enterprise reliability, Haystack 2.x introduces a component-based pipeline architecture that makes building custom AI systems intuitive, debuggable, and scalable.

## Core Architectural Pillars

- **Component-Based Pipeline Architecture** (`Pipelines`): Construct Directed Acyclic Graph (DAG) pipelines connecting document joiners, retrievers, and LLMs.
- **Enterprise Document Store Integrations** (`Document Stores`): Native connectors for Elasticsearch, OpenSearch, Qdrant, Pinecone, Milvus, and pgvector.
- **Agentic Tool Calling & Reasoning** (`Agents`): Build autonomous agents that iteratively call tools and retrieve real-time data.
- **High-Throughput Production Scalability** (`Scalability`): Optimized for high-concurrency enterprise search and RAG workloads.

## 5-Stage Execution Lifecycle

1. **Pipeline Assembly** [`Assembly`]: Developer connects components (DocumentStore -> Retriever -> PromptBuilder -> Generator).
2. **Document Indexing** [`Indexing`]: Converts, chunks, and indexes enterprise documents into vector store.
3. **Query Processing** [`Retrieval`]: User submits query; retriever fetches top semantic and keyword matches.
4. **LLM Generation** [`Generation`]: Constructs grounded prompt and streams response from foundation model.
5. **Response Delivery & Citations** [`Delivery`]: Returns answer accompanied by exact source document citations.

## Key Capabilities

- **Modular Pipeline Construction** (`Pipelines`): Build and visualize custom search and agent pipelines with clean Python code.
- **Hybrid Keyword & Vector Search** (`Hybrid Search`): Combine BM25 keyword search with dense vector embeddings for maximum search accuracy.
- **Document Converter & Splitter Suite** (`Document Ingestion`): Parse PDFs, Word docs, HTML, and Markdown with automatic chunking and metadata extraction.
- **Multi-Model Router** (`Models`): Connect to OpenAI, Anthropic, Cohere, Hugging Face, and local models.
- **Pipeline Visualization & Serialization** (`Visualization`): Export and inspect pipeline graphs as YAML/JSON configurations.
- **Open Source (Apache 2.0)** (`Open Source`): Established enterprise open-source standard created by deepset.

## Integration & Deployment Topology

Haystack installs via pip (`pip install haystack-ai`). It integrates with all major vector stores and model providers.

## Production Use Cases

- **Enterprise Knowledge Search** (`Search`): Deploy semantic search over millions of internal enterprise documents.
- **Grounded RAG Question Answering** (`RAG`): Provide accurate AI answers backed by verified source citations.
- **Autonomous Research Agents** (`Research`): Build agents that query multiple databases and synthesize research reports.
- **Document Classification & Tagging** (`Classification`): Automatically classify and route incoming enterprise documents.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://haystack.deepset.ai](https://haystack.deepset.ai) |
| 📦 GitHub | [https://github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) |
| 📚 Documentation | [https://docs.haystack.deepset.ai](https://docs.haystack.deepset.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
