---
name: Flowise
slug: flowise
category: Automation
description: Drag-and-drop UI to build customized LLM flows and AI agents.
creator: FlowiseAI
frameworks:
  - LangChain
technologies:
  - TypeScript
  - Node.js
  - React
tags:
  - automation
  - low-code
  - visual-builder
  - chatbot
status: active
openSource: true
website: https://flowiseai.com
github: https://github.com/FlowiseAI/Flowise
documentation: https://docs.flowiseai.com
featured: false
---

# Flowise

> Drag-and-drop UI to build customized LLM flows and AI agents.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | FlowiseAI |
| **Primary Language** | TypeScript |
| **Framework** | LangChain |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Web GUI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `flowise` |

## Executive Overview & Architecture

**Flowise** is a leading open-source, low-code visual builder for constructing LLM applications, autonomous AI agents, and RAG pipelines. Built with Node.js and React, Flowise allows developers to connect language models, vector databases, memory stores, and custom tools in an intuitive drag-and-drop canvas.

## Core Architectural Pillars

- **Drag-and-Drop Visual Canvas** (`Visual UI`): Connect LLMs, vector stores, tools, and memory nodes visually to build complex agent graphs.
- **LangChain & Multi-Agent Core** (`LangChain`): Built on top of LangChain and LangGraph for powerful agentic execution.
- **REST API & Embedded Chat Widget** (`Deployment`): Deploy built agents as REST APIs or embed them into websites with custom chat widgets.
- **100% Self-Hostable & Air-Gapped** (`Privacy`): Run on private servers with Docker with zero external telemetry.

## 5-Stage Execution Lifecycle

1. **Visual Flow Design** [`Design`]: Developer connects nodes (Model -> Memory -> Vector Store -> Tools) on canvas.
2. **API / Widget Deployment** [`Deploy`]: Flowise saves graph and exposes a REST API endpoint and chat widget.
3. **User Query Ingestion** [`Input`]: User sends message via API or chat widget.
4. **Graph Execution** [`Execution`]: Flowise executes the node pipeline, retrieves vector context, and runs tools.
5. **Response Streaming** [`Delivery`]: Streams generated response back to the client in real time.

## Key Capabilities

- **Visual Agent Orchestration** (`Visual Builder`): Build complex multi-agent workflows without writing boilerplate code.
- **Vector Store & RAG Integration** (`RAG`): Connect to Pinecone, Qdrant, Chroma, Milvus, and PostgreSQL pgvector.
- **Embeddable Web Chat Widget** (`Chat Widget`): Embed customizable chat widgets on any web page with one line of JavaScript.
- **100+ Pre-Built Integrations** (`Integrations`): Connect with OpenAI, Anthropic, Gemini, Hugging Face, Slack, and Zapier.
- **Custom Tool Authoring** (`Custom Tools`): Write custom JavaScript / Python functions and expose them as agent tools.
- **Open Source (Apache 2.0)** (`Open Source`): Over 35,000 GitHub stars and active enterprise adoption.

## Integration & Deployment Topology

Flowise installs via npm (`npm install -g flowise`) or Docker (`docker run -p 3000:3000 flowiseai/flowise`). It connects with all major LLM and vector database providers.

## Production Use Cases

- **Customer Support Chatbots** (`Customer Support`): Build AI support bots connected to company help center documents.
- **Enterprise Internal Search & Q&A** (`Enterprise RAG`): Build RAG search tools over internal Notion wikis and PDF archives.
- **Multi-Tool AI Agents** (`Agentic Tools`): Create agents that query databases, send Slack messages, and generate reports.
- **Rapid AI Prototyping** (`Prototyping`): Prototype complex LLM ideas in minutes without writing backend glue code.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://flowiseai.com](https://flowiseai.com) |
| 📦 GitHub | [https://github.com/FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise) |
| 📚 Documentation | [https://docs.flowiseai.com](https://docs.flowiseai.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
