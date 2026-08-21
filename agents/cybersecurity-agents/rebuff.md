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

## Overview

Rebuff is an open-source prompt injection detection framework that implements a multi-layered defense-in-depth architecture. It combines heuristic filters, vector database similarity search of known attacks, dedicated LLM analyzers, and cryptographic **canary tokens** to catch adversarial prompt injections and data exfiltration attempts.

## Capabilities

- ✅ 4-tier defense shield (heuristics, vector search, LLM analyzer, canary tokens)
- ✅ Canary token injection to detect prompt leakages in real time
- ✅ Shared attack vector database caching known malicious jailbreak templates
- ✅ Lightweight Python and TypeScript client SDKs
- ✅ Sub-second detection pipeline with configurable sensitivity

## Use Cases

- **Agent Prompt Injection Defense**: Protect customer support bots and autonomous agents from user manipulation.
- **Canary Token Leakage Detection**: Detect when system prompts are being stolen or repeated back.
- **Community Attack Signatures**: Automatically benefit from crowdsourced adversarial prompt databases.
