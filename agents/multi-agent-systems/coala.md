---
name: CoALA
slug: coala
category: Multi Agent Systems
description: A cognitive architecture framework organizing language agents into working memory, long-term memory, and decision procedures.
creator: Princeton, Stanford & DeepMind
frameworks:
  - Cognitive Agent Architecture
technologies:
  - Python
  - Cognitive Science
  - Episodic / Semantic Memory
tags:
  - multi-agent
  - cognitive-architecture
  - memory
  - research
  - deepmind
status: active
openSource: true
website: https://github.com/ysymyth/awesome-language-agents
github: https://github.com/ysymyth/awesome-language-agents
documentation: https://arxiv.org/abs/2309.02427
featured: false
---

# CoALA

> A cognitive architecture framework organizing language agents into working memory, long-term memory, and decision procedures.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Multi Agent Systems |
| **Creator / Org** | Princeton, Stanford & DeepMind |
| **Primary Language** | Python |
| **Framework** | Cognitive Agent Architecture |
| **Autonomy Tier** | L4 Collaborative |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `coala` |

## Executive Overview & Architecture

**CoALA** (Cognitive Architectures for Language Agents) is a seminal academic framework developed by Princeton, Stanford, and CMU that structures language agents according to classical cognitive architectures. CoALA organizes AI agents with **Working Memory**, **Long-Term Memory** (episodic, semantic, procedural), **Action Spaces** (internal vs external), and **Decision-Making Procedures**.

## Core Architectural Pillars

- **Cognitive Memory Taxonomy** (`Memory Taxonomy`): Structures memory into Working Memory, Episodic Memory (past experiences), Semantic Memory (knowledge), and Procedural Memory (rules).
- **Dual Action Spaces (Internal & External)** (`Action Spaces`): Distinguishes between internal cognitive actions (retrieval, reflection) and external environment actions (tool use).
- **Structured Decision-Making Cycle** (`Decision Cycle`): Cycles through Planning -> Proposal -> Evaluation -> Execution -> Learning phases systematically.
- **Foundational Academic Architecture** (`Foundation`): Standard theoretical framework cited across academic literature for agent design.

## 5-Stage Execution Lifecycle

1. **Working Memory Initialization** [`Init`]: Initializes working context with user goal and environmental state.
2. **Memory Retrieval (Internal Action)** [`Retrieval`]: Queries episodic and semantic memory for relevant past experiences.
3. **Action Proposal & Evaluation** [`Evaluation`]: Generates candidate actions and evaluates them against goal constraints.
4. **External Action Execution** [`Action`]: Executes chosen tool or environment action and observes outcome.
5. **Memory Consolidation (Learning)** [`Learning`]: Stores execution outcome in episodic memory for future reference.

## Key Capabilities

- **Modular Cognitive Architecture** (`Architecture`): Standardized blueprint for building explainable, modular language agents.
- **Episodic & Procedural Memory** (`Memory`): Agents learn from past interactions and refine procedural rules over time.
- **Internal Reflection Loops** (`Reflection`): Executes internal reasoning and self-critique before taking external actions.
- **Explainable Decision Traces** (`Explainability`): Tracks the exact cognitive pathway behind every agent decision.
- **Universal Model Compatibility** (`Universal`): Applicable to any foundation model architecture.
- **Academic Standard** (`Research`): Created by leading AI researchers at Princeton, Stanford, and CMU.

## Integration & Deployment Topology

CoALA is available as an open-source Python framework and reference implementation on GitHub.

## Production Use Cases

- **Cognitive AI Agent Design** (`Cognitive AI`): Design complex, human-like AI agents following established cognitive science principles.
- **Academic Agent Research** (`Research`): Evaluate agent memory retention and reasoning architectures systematically.
- **Long-Horizon Autonomous Planning** (`Planning`): Build agents that maintain coherent plans and learning across multi-day operations.
- **Explainable AI Systems** (`Explainability`): Build auditable AI systems where every decision can be traced to specific memory inputs.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/ysymyth/awesome-language-agents](https://github.com/ysymyth/awesome-language-agents) |
| 📦 GitHub | [https://github.com/ysymyth/awesome-language-agents](https://github.com/ysymyth/awesome-language-agents) |
| 📚 Documentation | [https://arxiv.org/abs/2309.02427](https://arxiv.org/abs/2309.02427) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
