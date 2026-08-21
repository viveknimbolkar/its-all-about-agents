---
name: Mastra
slug: mastra
category: Multi Agent Systems
description: The TypeScript-first agentic framework featuring workflows, RAG, tool calling, and local dev server observability.
creator: Mastra AI
frameworks:
  - TypeScript Agent Framework
technologies:
  - TypeScript
  - Node.js
  - Next.js
  - LibSQL / PostgreSQL
tags:
  - multi-agent
  - typescript
  - full-stack
  - observability
  - open-source
status: active
openSource: true
website: https://mastra.ai
github: https://github.com/mastra-ai/mastra
documentation: https://mastra.ai/docs
featured: true
---

# Mastra

> The TypeScript-first agentic framework featuring workflows, RAG, tool calling, and local dev server observability.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi Agent Systems |
| **Creator / Org** | Mastra AI |
| **Primary Language** | TypeScript |
| **Framework** | TypeScript Agent Framework |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `mastra` |

## Executive Overview & Architecture

**Mastra** is an open-source, TypeScript-first AI agent framework developed for modern JavaScript and TypeScript developers. Designed to bring the power of agentic workflows into Next.js, Node.js, and serverless environments, Mastra provides type-safe abstractions for building agents, multi-step workflows, retrieval-augmented generation (RAG), and automated evaluations.

## Core Architectural Pillars

- **TypeScript-First Type Safety** (`TypeScript Core`): Full end-to-end type safety using Zod schemas for tools, agents, workflow inputs, and outputs.
- **Graph-Based Workflows** (`Workflows`): Build branching, looping, and parallel agent workflows with visual step inspection.
- **Integrated Automated Evals** (`Evals`): Built-in evaluation framework to measure agent accuracy, hallucinations, and latency.
- **Local Dev Playground & Studio** (`Dev Studio`): Interactive local development server with visual workflow execution graphs and logs.

## 5-Stage Execution Lifecycle

1. **Agent & Tool Definition** [`Definition`]: Define agents and tools with Zod schemas in TypeScript.
2. **Workflow Graph Assembly** [`Assembly`]: Connect steps and agents into a type-safe Mastra Workflow.
3. **Input Ingestion & Execution** [`Execution`]: Execute workflow with typed input payload.
4. **Tool Calling & Evaluation** [`Validation`]: Agents call tools and intermediate outputs are checked against eval metrics.
5. **Typed Result Output** [`Delivery`]: Returns validated, strongly-typed JSON result to caller.

## Key Capabilities

- **Type-Safe Tool Authoring** (`Type Safety`): Define tools with Zod input/output schemas for compile-time safety.
- **Workflow Graph Engine** (`Workflows`): Chain agents, API calls, and data transforms into robust Directed Acyclic Graphs.
- **Built-In RAG & Vector Stores** (`RAG`): Connect to Pinecone, Qdrant, Chroma, and pgvector with unified document chunking.
- **Automated Agent Evals** (`Evals`): Run automated evaluation suites against LLM outputs to prevent regressions.
- **Next.js & Serverless Ready** (`Serverless`): Deploy agents seamlessly to Vercel, AWS Lambda, or Cloudflare Workers.
- **Open Source (Apache 2.0)** (`Open Source`): Modern TypeScript platform built by veteran developer tools engineers.

## Integration & Deployment Topology

Mastra installs via npm (`npm install @mastra/core`). It connects with OpenAI, Anthropic, Gemini, Groq, and local models.

## Production Use Cases

- **Next.js AI Application Backends** (`Next.js`): Build type-safe agent backends for modern React and Next.js web applications.
- **Automated Data Processing Workflows** (`Data`): Extract, validate, and transform data from external APIs with strict type safety.
- **Automated Model Evaluation & Benchmarking** (`Evals`): Evaluate prompt changes and model upgrades automatically before production deployment.
- **Serverless AI Agents** (`Serverless`): Deploy lightweight, low-latency AI agents to serverless edge infrastructure.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://mastra.ai](https://mastra.ai) |
| 📦 GitHub | [https://github.com/mastra-ai/mastra](https://github.com/mastra-ai/mastra) |
| 📚 Documentation | [https://mastra.ai/docs](https://mastra.ai/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
