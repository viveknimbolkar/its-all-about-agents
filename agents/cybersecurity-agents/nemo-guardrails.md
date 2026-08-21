---
name: NeMo Guardrails
slug: nemo-guardrails
category: Cybersecurity
description: NVIDIA's open-source toolkit for easily adding programmable safety and topical guardrails to LLM applications.
creator: NVIDIA
frameworks:
  - Programmable Safety Guardrails Toolkit
technologies:
  - Python
  - Colang Language
  - FastEmbed
  - NVIDIA NeMo
tags:
  - cybersecurity
  - nvidia
  - guardrails
  - safety
  - colang
status: active
openSource: true
website: https://github.com/NVIDIA/NeMo-Guardrails
github: https://github.com/NVIDIA/NeMo-Guardrails
documentation: https://docs.nvidia.com/nemo/guardrails/
featured: true
---

# NeMo Guardrails

> NVIDIA's open-source toolkit for easily adding programmable safety and topical guardrails to LLM applications.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | NVIDIA |
| **Primary Language** | Python |
| **Framework** | Programmable Safety Guardrails Toolkit |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `nemo-guardrails` |

## Executive Overview & Architecture

**NeMo Guardrails** is an open-source toolkit developed by NVIDIA with over 3,000 GitHub stars for adding programmable safety guardrails to LLM conversational systems. Using Colang (a modeling language for conversational flows), NeMo Guardrails enforces topic boundaries, prevents jailbreaks, validates factuality, and controls execution paths.

## Core Architectural Pillars

- **Colang Conversational Flow Language** (`Colang`): Declarative modeling language for defining allowed dialogue flows, canonical user intents, and bot responses.
- **Tri-Layer Guardrail Architecture** (`Tri-Layer`): Input Rails (prompt validation), Dialog Rails (flow control), and Output Rails (response verification).
- **Self-Check Factuality & Grounding** (`Factuality`): Verifies that generated responses are strictly grounded in reference knowledge context.
- **Open Source (Apache 2.0)** (`Open Source`): Official NVIDIA open-source AI safety and guardrail framework.

## 5-Stage Execution Lifecycle

1. **User Message Ingestion** [`Input`]: User sends message to NeMo Guardrails runtime.
2. **Input Rails Execution** [`Input Rails`]: Checks for jailbreaks, moderation violations, and maps message to canonical Colang intent.
3. **Dialog Rails & Action Execution** [`Dialog Rails`]: Follows defined Colang flow; executes connected Python actions if needed.
4. **LLM Generation & Output Rails** [`Output Rails`]: Generates response and runs self-check factuality and output moderation.
5. **Verified Response Delivery** [`Delivery`]: Returns safe, grounded response to user.

## Key Capabilities

- **Programmable Dialogue Guardrails** (`Dialog Rails`): Enforce that customer support bots stay strictly on-topic and never discuss off-limit topics.
- **Jailbreak & Moderation Defense** (`Moderation`): Block adversarial jailbreak attempts and toxic inputs using programmable rules.
- **Hallucination Self-Checking** (`Self-Checking`): Automatically detects and blocks hallucinated assertions before delivering to users.
- **Action Execution Controls** (`Actions`): Define deterministic Python functions that execute only when specific dialogue criteria are met.
- **Seamless LangChain & LlamaIndex Integration** (`LangChain`): Wrap existing LangChain chains and RAG pipelines with one line of code.
- **Multi-Model Support** (`Models`): Connects with OpenAI, Anthropic, NVIDIA NIM, and local open-source models.

## Integration & Deployment Topology

NeMo Guardrails installs via pip (`pip install nemoguardrails`). It connects with LangChain, LlamaIndex, and all major LLM backends.

## Production Use Cases

- **Enterprise Customer Service Bot Safety** (`Customer Service`): Ensure customer service bots never make unauthorized financial promises or wander off-topic.
- **Hallucination-Free Healthcare Information** (`Healthcare`): Ensure medical advice bots only provide information present in verified clinical guidelines.
- **Financial Advisory Dialogue Control** (`Finance`): Enforce strict compliance disclosures during financial customer conversations.
- **Brand Reputation Protection** (`Brand Protection`): Prevent conversational agents from generating controversial or competitor-endorsing statements.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/NVIDIA/NeMo-Guardrails](https://github.com/NVIDIA/NeMo-Guardrails) |
| 📦 GitHub | [https://github.com/NVIDIA/NeMo-Guardrails](https://github.com/NVIDIA/NeMo-Guardrails) |
| 📚 Documentation | [https://docs.nvidia.com/nemo/guardrails/](https://docs.nvidia.com/nemo/guardrails/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
