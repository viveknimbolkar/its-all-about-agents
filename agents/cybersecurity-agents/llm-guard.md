---
name: LLM-Guard
slug: llm-guard
category: Cybersecurity
description: Open-source comprehensive security toolkit for sanitizing inputs and outputs of Large Language Models.
creator: Protect AI
frameworks:
  - Input/Output Security Scanner
technologies:
  - Python
  - Transformers
  - ONNX Runtime
  - Scikit-Learn
tags:
  - cybersecurity
  - security-scanner
  - sanitization
  - open-source
  - protect-ai
status: active
openSource: true
website: https://llm-guard.com
github: https://github.com/protectai/llm-guard
documentation: https://llm-guard.com/
featured: true
---

# LLM-Guard

> Open-source comprehensive security toolkit for sanitizing inputs and outputs of Large Language Models.

## Overview

LLM-Guard is an open-source security toolkit developed by Protect AI designed to fortify LLM applications. It provides over 30 modular input and output scanners to detect prompt injections, anonymize PII, block toxic language, check token ban lists, and sanitize generated code before runtime execution.

## Capabilities

- ✅ 30+ modular input scanners (prompt injection, PII, toxic language, secrets)
- ✅ 15+ output scanners (hallucinations, sensitive data leaks, malicious code syntax)
- ✅ High-speed local inference optimized with ONNX Runtime
- ✅ Easy integration into LangChain, LlamaIndex, and FastAPI applications
- ✅ Completely open-source with customizable risk thresholds

## Use Cases

- **Real-Time Input Sanitization**: Strip API keys, passwords, and adversarial prompt injection prefixes.
- **Generated Code Safety Scanning**: Audit agent-generated Python and JavaScript snippets for dangerous system calls.
- **PII Anonymization & De-Anonymization**: Replace personal names and emails with synthetic tokens during processing.
