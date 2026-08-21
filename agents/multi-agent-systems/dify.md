---
name: Dify
slug: dify
category: Multi-Agent Systems
description: Open-source LLM app development platform with visual multi-agent workflow orchestration.
creator: Dify.AI
frameworks:
  - Visual Workflow Engine
technologies:
  - Python
  - TypeScript
  - Next.js
  - PostgreSQL
  - Redis
  - Vector Databases
tags:
  - multi-agent
  - workflow
  - rag
  - orchestration
  - low-code
status: active
openSource: true
website: https://dify.ai
github: https://github.com/langgenius/dify
documentation: https://docs.dify.ai
featured: true
---

# Dify

> Open-source LLM app development platform with visual multi-agent workflow orchestration.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | Dify.AI |
| **Primary Language** | Python |
| **Framework** | Visual Workflow Engine |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `dify` |

## Executive Overview & Architecture

**Dify** is an open-source LLM application development platform that combines visual multi-agent workflow orchestration, RAG pipelines, model management, and prompt engineering. With over 153,000 GitHub stars, Dify is one of the world's most popular platforms for building, deploying, and operating production AI applications.

Dify's **Workflow Studio** lets developers build complex multi-agent workflows using a visual node canvas, integrating LLM nodes, code execution, knowledge retrieval, and HTTP tools. Dify includes enterprise-grade RAG with hybrid search, role-based access control, real-time analytics, and instant publishing as web apps or APIs.

## Core Architectural Pillars

- **Visual Multi-Agent Workflow Engine** (`Workflow Engine`): Visual node canvas for orchestrating complex agent flows, conditional branches, loops, and parallel executions.
- **Enterprise-Grade RAG Pipeline** (`Enterprise RAG`): Full document parsing (PDF, Word, Markdown), hybrid vector/keyword search, and reranking.
- **Multi-Model Management Hub** (`Model Hub`): Unified gateway supporting 100+ LLMs (OpenAI, Anthropic, Gemini, DeepSeek, Ollama) with load balancing.
- **Instant Publishing (Web App / API / Plugin)** (`Deployment`): Deploy built applications instantly as embeddable web chat widgets, REST APIs, or Slack/Discord bots.

## 5-Stage Execution Lifecycle

1. **Workflow Canvas Design** [`Design`]: Connect Trigger -> RAG Knowledge -> Agent Node -> Tool -> Output on visual canvas.
2. **One-Click Publishing** [`Publish`]: Publish workflow as a public web app, embeddable widget, or REST API.
3. **User Query Ingestion** [`Ingestion`]: User query arrives via API endpoint or interactive web interface.
4. **RAG Retrieval & Agent Reasoning** [`Execution`]: Retrieves document chunks, invokes external tools, and executes LLM reasoning.
5. **Streamed Response Delivery** [`Delivery`]: Streams structured answer with source document citations back to client.

## Key Capabilities

- **Visual Agent Canvas** (`Visual UI`): Design multi-step agent reasoning, tool calling, and RAG pipelines without backend code.
- **Hybrid Search RAG** (`RAG`): Combines dense vector embeddings with full-text keyword indexing and cross-encoder reranking.
- **Self-Hostable & Air-Gapped** (`Privacy`): Deploy on private servers via Docker Compose or Kubernetes with full data sovereignty.
- **100+ Model Integrations** (`Models`): Connect to cloud frontier models or self-hosted local models with unified billing and keys.
- **Tool Ecosystem & Custom APIs** (`Tools`): Integrate Google Search, Wolfram Alpha, GitHub, and custom OpenAPI endpoints.
- **Open Source (Apache 2.0)** (`Open Source`): Massive global open-source community with over 150,000 GitHub stars.

## Integration & Deployment Topology

Dify deploys via Docker Compose (`git clone https://github.com/langgenius/dify.git && cd docker && docker compose up -d`). It provides REST APIs and SDKs.

## Production Use Cases

- **Enterprise Customer Support Assistants** (`Support`): Deploy intelligent customer support bots grounded in company knowledge base documents.
- **Internal Document Search & Q&A** (`Enterprise RAG`): Provide employees with instant answers across corporate wikis, policies, and PDFs.
- **Automated Data Processing Workflows** (`Workflows`): Extract structured information from incoming documents and trigger backend APIs.
- **Multi-Agent Research & Analysis** (`Research`): Orchestrate agent pipelines to research market topics and compile structured reports.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://dify.ai](https://dify.ai) |
| 📦 GitHub | [https://github.com/langgenius/dify](https://github.com/langgenius/dify) |
| 📚 Documentation | [https://docs.dify.ai](https://docs.dify.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
