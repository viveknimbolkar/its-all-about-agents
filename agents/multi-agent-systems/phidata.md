---
name: Phidata (Agno)
slug: phidata
category: Multi-Agent Systems
description: Fast, lightweight framework for building multimodal multi-agent systems with memory and tools.
creator: Phidata Inc.
frameworks:
  - Multimodal Agent Framework
technologies:
  - Python
  - PostgreSQL / PgVector
  - DuckDB
  - FastAPI
tags:
  - multi-agent
  - memory
  - multimodal
  - fast
  - tools
status: active
openSource: true
website: https://agno.com
github: https://github.com/agno-agi/agno
documentation: https://docs.agno.com
featured: true
---

# Phidata (Agno)

> Fast, lightweight framework for building multimodal multi-agent systems with memory and tools.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | Phidata Inc. |
| **Primary Language** | Python |
| **Framework** | Multimodal Agent Framework |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `phidata` |

## Executive Overview & Architecture

**Phidata** (now **Agno**) is an open-source framework for building multi-modal AI agents with memory, knowledge, and tools in pure Python. Designed for speed, simplicity, and production readiness, Phidata enables developers to build agents that can reason over private knowledge stores (RAG), query databases, execute terminal commands, and coordinate with other agents.

## Core Architectural Pillars

- **Pure Python Agent Architecture** (`Python Core`): Clean, object-oriented Python API without bloated abstractions or complex callback chains.
- **Built-In Vector Knowledge Stores** (`Knowledge`): Native vector store connectors for PgVector, Qdrant, Pinecone, LanceDB, and Chroma.
- **Session & User Memory Subsystem** (`Memory`): Automatically persists conversation history and user summaries to PostgreSQL or SQLite.
- **Multi-Modal Agent Teams** (`Teams`): Orchestrate teams of specialized agents with shared memory and structured delegation.

## 5-Stage Execution Lifecycle

1. **Agent Configuration** [`Init`]: Initialize Agent with model, instructions, tools, and knowledge base.
2. **Prompt & Memory Retrieval** [`Context`]: Agent loads conversation history and queries vector knowledge base.
3. **Autonomous Tool Calling** [`Execution`]: Executes Python tools (e.g. YFinance for stock data, SQL for database).
4. **Response Synthesis** [`Synthesis`]: Synthesizes answer incorporating tool data and formats according to schema.
5. **Memory Storage & Delivery** [`Delivery`]: Saves interaction to persistent session database and delivers output.

## Key Capabilities

- **High-Speed Execution** (`Performance`): Fastest Python agent runtime with minimal overhead and sub-millisecond tool dispatching.
- **Rich Toolkit Library** (`Toolkits`): Pre-built tools for DuckDuckGo, Wikipedia, SQL, Shell, GitHub, YFinance, and Slack.
- **Structured Pydantic Outputs** (`Type Safety`): Enforce strict typed JSON outputs using standard Pydantic models.
- **Multi-Modal Reasoning** (`Multimodal`): Process images, audio, video, and text seamlessly in a unified agent interface.
- **Web UI & Monitoring** (`Monitoring`): Built-in agent UI playground and production telemetry tracking.
- **Open Source (MIT)** (`Open Source`): Over 16,000 GitHub stars with active developer community.

## Integration & Deployment Topology

Phidata installs via pip (`pip install phidata` / `pip install agno`). It connects with OpenAI, Anthropic, Gemini, Groq, and local Ollama.

## Production Use Cases

- **Financial Analysis & Stock Intelligence** (`Finance`): Build financial agents that query real-time stock prices, analyze balance sheets, and draft analyst memos.
- **Autonomous Web Research Agents** (`Research`): Deploy agents to search the web, scrape articles, and compile structured research briefs.
- **SQL Database Copilots** (`Database`): Query internal PostgreSQL and MySQL databases using natural language with automatic schema inspection.
- **Multi-Modal Document Processing** (`Document AI`): Extract structured data from scanned invoices, receipts, and charts using vision models.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://agno.com](https://agno.com) |
| 📦 GitHub | [https://github.com/agno-agi/agno](https://github.com/agno-agi/agno) |
| 📚 Documentation | [https://docs.agno.com](https://docs.agno.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
