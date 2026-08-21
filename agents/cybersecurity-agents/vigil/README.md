---
name: Vigil
slug: vigil
category: Cybersecurity
description: Open-source prompt injection detection and LLM security scanning framework.
creator: Deadbits
frameworks:
  - Prompt Injection Scanner
technologies:
  - Python
  - YARA
  - Vector Embeddings
  - Transformers
tags:
  - cybersecurity
  - prompt-injection
  - scanner
  - defense
status: active
openSource: true
website: https://github.com/deadbits/vigil-llm
github: https://github.com/deadbits/vigil-llm
documentation: https://github.com/deadbits/vigil-llm#readme
featured: false
---

# Vigil

> Open-source prompt injection detection and LLM security scanning framework.

## Overview

Vigil is an open-source security scanner and guardrail agent designed to detect prompt injections, jailbreaks, and sensitive data leakage in real time. Combining heuristic rules, YARA signatures, vector similarity scoring, and transformer classification, Vigil protects AI pipelines before inputs reach language models.

## Capabilities

- ✅ Multi-layered prompt injection detection (Signatures, Semantics, Heuristics)
- ✅ YARA rule matching for known jailbreak patterns and payloads
- ✅ Real-time scanning API with ultra-low latency
- ✅ Canary token tracking to detect unauthorized system prompt leakage
- ✅ Webhook alerting and security telemetry logging

## Use Cases

- **Real-Time Input Guardrailing**: Intercept and block adversarial user prompts before LLM inference.
- **Canary Token Monitoring**: Detect if downstream outputs contain leaked system instructions.
- **Security Middleware in AI Gateways**: Protect multi-agent pipelines from untrusted third-party inputs.
