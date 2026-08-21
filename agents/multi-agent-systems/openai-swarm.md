---
name: OpenAI Swarm
slug: openai-swarm
category: Multi-Agent Systems
description: Educational and lightweight multi-agent orchestration framework exploring ergonomic coordination patterns.
creator: OpenAI
frameworks:
  - Swarm Coordination Pattern
technologies:
  - Python
  - OpenAI API
  - Function Calling
tags:
  - multi-agent
  - orchestration
  - lightweight
  - routines
status: active
openSource: true
website: https://github.com/openai/swarm
github: https://github.com/openai/swarm
documentation: https://github.com/openai/swarm#readme
featured: false
---

# OpenAI Swarm

> Educational and lightweight multi-agent orchestration framework exploring ergonomic coordination patterns.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi-Agent Systems |
| **Creator / Org** | OpenAI |
| **Primary Language** | Python |
| **Framework** | Swarm Coordination Pattern |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `openai-swarm` |

## Executive Overview & Architecture

**OpenAI Swarm** is an experimental, open-source multi-agent orchestration framework developed by OpenAI Solutions. Swarm explores the developer ergonomics of multi-agent coordination through two fundamental, lightweight primitives: **Agents** and **Handoffs**.

Swarm demonstrates how complex multi-agent architectures can be built without heavy frameworks. In Swarm, an Agent is simply a collection of instructions and tools. An agent can choose to hand off execution to another specialized agent simply by returning that agent from a tool function. This stateless, client-side approach gives developers complete transparency and control over multi-agent handoffs.

## Core Architectural Pillars

- **Lightweight Agent & Handoff Primitives** (`Handoffs`): Built around two minimal primitives: Agents (instructions + tools) and Handoffs (transferring control between agents).
- **Client-Side Stateless Execution** (`Stateless`): No hidden background state or database requirements; execution loop is fully inspectable in Python.
- **Native Function Calling Architecture** (`Function Calling`): Handoffs are executed as standard OpenAI tool calls, keeping prompt overhead minimal.
- **Educational & Production-Ready Simplicity** (`Simplicity`): Written in under 1,000 lines of clean Python to demonstrate core multi-agent patterns.

## 5-Stage Execution Lifecycle

1. **Client Invokes Swarm (`client.run`)** [`Invocation`]: Pass starting agent, user message, and optional context variables.
2. **Agent Evaluates Intent** [`Evaluation`]: Starting agent (e.g. Triage Agent) analyzes user message.
3. **Tool Execution or Handoff** [`Handoff`]: Agent executes a tool or calls a handoff function to transfer to a specialist.
4. **Specialist Agent Reasoning** [`Reasoning`]: Target specialist agent receives context and generates domain-specific answer.
5. **Response Delivery** [`Delivery`]: Returns final response along with updated active agent reference.

## Key Capabilities

- **Seamless Agent Handoffs** (`Handoffs`): Transfer conversation context smoothly from a triage agent to specialized sales or support agents.
- **Context Variable Sharing** (`Variables`): Pass shared session state and user variables seamlessly between coordinating agents.
- **Ultra-Lightweight Footprint** (`Lightweight`): Zero heavy framework dependencies; easy to understand, customize, and maintain.
- **Native OpenAI Tool Calling** (`Tool Calling`): Leverages standard OpenAI Chat Completions API with native tool call schemas.
- **Full Execution Transparency** (`Transparency`): Every agent switch and tool call is visible in the returned response object.
- **Open Source (MIT)** (`Open Source`): Created by OpenAI's solutions engineering team.

## Integration & Deployment Topology

Swarm installs via pip (`pip install git+https://github.com/openai/swarm.git`). It connects directly with OpenAI API keys.

## Production Use Cases

- **Customer Support Triage & Routing** (`Support`): Triage agent classifies customer issues and routes them to specialized billing, technical, or refund agents.
- **E-Commerce Shopping Assistant** (`E-Commerce`): Coordinate product discovery, sizing recommendations, and checkout specialist agents.
- **Airline Booking & Flight Changes** (`Travel`): Handle complex flight search, seat selection, and baggage modification through specialized agents.
- **Educational Multi-Agent Learning** (`Education`): Learn how modern multi-agent systems function under the hood with clean, minimal code.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/openai/swarm](https://github.com/openai/swarm) |
| 📦 GitHub | [https://github.com/openai/swarm](https://github.com/openai/swarm) |
| 📚 Documentation | [https://github.com/openai/swarm#readme](https://github.com/openai/swarm#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
