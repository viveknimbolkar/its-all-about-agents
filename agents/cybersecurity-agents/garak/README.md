---
name: Garak
slug: garak
category: Cybersecurity
description: LLM vulnerability scanner and automated red-teaming agent for AI models and applications.
creator: Leon Derczynski
frameworks:
  - Automated Red Teaming Framework
technologies:
  - Python
  - Hugging Face
  - LangChain
  - PyTorch
tags:
  - cybersecurity
  - red-teaming
  - prompt-injection
  - vulnerability-scanner
status: active
openSource: true
website: https://garak.ai
github: https://github.com/leondz/garak
documentation: https://docs.garak.ai
featured: true
---

# Garak

> LLM vulnerability scanner and automated red-teaming agent for AI models and applications.

## Overview

Garak is an open-source vulnerability scanner and automated red-teaming agent for generative AI systems. Analogous to Nmap for network security, Garak probes LLMs, chatbots, and multi-agent pipelines for prompt injection, jailbreaks, data extraction, toxicity, hallucinations, and security flaws.

## Capabilities

- ✅ 100+ automated probe plugins (Jailbreak, DAN, Prompt Injection, Data Leakage)
- ✅ Probes models across Hugging Face, OpenAI, Anthropic, Ollama, Replicate
- ✅ Generates comprehensive HTML and JSON security audit reports
- ✅ Dynamic generator and detector evaluation pipelines
- ✅ Automated CI/CD security regression scanning

## Use Cases

- **Pre-Deployment Model Auditing**: Scan models for safety vulnerabilities before production release.
- **Automated Prompt Injection Testing**: Validate agent system prompt resilience against adversarial attacks.
- **Continuous AI Security Gating**: Enforce vulnerability baselines in automated CI pipelines.
