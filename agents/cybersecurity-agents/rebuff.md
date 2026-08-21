---
name: Rebuff
slug: rebuff
category: Cybersecurity
description: Open-source prompt injection detector using multi-layered defense shields, vector databases, and canary tokens.
creator: Rebuff AI
frameworks:
  - Multi-Layer Prompt Injection Shield
technologies:
  - Python
  - TypeScript
  - Vector DB (Pinecone / Qdrant)
  - Canary Tokens
tags:
  - cybersecurity
  - prompt-injection
  - canary-tokens
  - firewall
  - open-source
status: active
openSource: true
website: https://rebuff.ai
github: https://github.com/protectai/rebuff
documentation: https://docs.rebuff.ai
featured: false
---

# Rebuff

> Open-source prompt injection detector using multi-layered defense shields, vector databases, and canary tokens.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Rebuff AI |
| **Primary Language** | Python |
| **Framework** | Multi-Layer Prompt Injection Shield |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `rebuff` |

## Executive Overview & Architecture

**Rebuff** is an open-source prompt injection detection and defense framework with over 1,500 GitHub stars. Rebuff uses a multi-layered defense architecture—combining heuristic heuristics, dedicated LLM classifiers, vector database similarity search of known attack vectors, and canary tokens—to detect and neutralize prompt injection attacks.

## Core Architectural Pillars

- **Multi-Layered Defense-in-Depth Architecture** (`4-Stage Core`): 4-stage defense pipeline: Heuristic Filtering -> LLM Classifiers -> Vector Search -> Canary Tokens.
- **Canary Token Injection & Leak Detection** (`Canary Tokens`): Injects secret canary tokens into prompts; detects if prompt injection leaks the token in output.
- **Vector DB of Known Prompt Injections** (`Vector DB`): Checks incoming prompts against a vector database (Pinecone/Chroma) of known jailbreak embeddings.
- **Open Source (Apache 2.0)** (`Open Source`): Popular open-source prompt injection defense library on GitHub.

## 5-Stage Execution Lifecycle

1. **User Prompt Ingestion** [`Ingestion`]: Prompt enters Rebuff middleware (`rebuff.detect_injection(user_input)`).
2. **Heuristic & Vector DB Check** [`Vector Check`]: Checks for suspicious keywords and compares embeddings against known jailbreak vectors.
3. **LLM Classifier Evaluation** [`Classifier`]: Fast classification model scores probability of prompt injection.
4. **Canary Injection & Output Check** [`Canary Check`]: Injects canary token into system prompt and verifies output does not contain canary.
5. **Pass / Block Decision** [`Delivery`]: Returns injection probability score and safely blocks malicious payloads.

## Key Capabilities

- **Multi-Layered Prompt Injection Detection** (`Injection`): Detects subtle and direct prompt injections before they can alter agent execution.
- **Canary Token Protection** (`Canary`): Guarantees detection of prompt leaks by monitoring for exposed canary strings in responses.
- **Vector Search on Jailbreak Signatures** (`Vector Matching`): Instantly matches incoming text against thousands of known adversarial prompt patterns.
- **Fast Sub-Second Response** (`Low Latency`): Lightweight Python/TypeScript SDK designed for low-latency middleware.
- **TypeScript & Python SDKs** (`SDKs`): Client libraries for Node.js/Next.js and Python web services.
- **Self-Hostable Microservice** (`Self-Hosted`): Deploy as an internal security microservice via Docker.

## Integration & Deployment Topology

Rebuff installs via pip (`pip install rebuff`) or npm (`npm install rebuff`). It connects with Pinecone and OpenAI.

## Production Use Cases

- **Securing Customer Service Chatbots** (`Chatbots`): Prevent users from tricking AI customer support agents into revealing system instructions.
- **RAG Document Ingestion Protection** (`RAG Security`): Detect indirect prompt injections hidden inside uploaded PDF resumes or emails.
- **AI Agent Tool Execution Guarding** (`Agent Safety`): Ensure AI agents do not execute dangerous shell or SQL commands injected by attackers.
- **API Gateway Security Middleware** (`Gateway`): Deploy as a centralized security filter in front of all enterprise AI services.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://rebuff.ai](https://rebuff.ai) |
| 📦 GitHub | [https://github.com/protectai/rebuff](https://github.com/protectai/rebuff) |
| 📚 Documentation | [https://docs.rebuff.ai](https://docs.rebuff.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
