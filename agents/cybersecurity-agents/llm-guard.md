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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Protect AI |
| **Primary Language** | Python |
| **Framework** | Input/Output Security Scanner |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `llm-guard` |

## Executive Overview & Architecture

**LLM-Guard** is an open-source, high-performance security toolkit and guardrail scanner for LLMs developed by Protect AI with over 2,500 GitHub stars. LLM-Guard provides lightweight, zero-dependency scanners for detecting prompt injections, secrets, PII, toxicity, ban lists, and hallucinated URLs on both input prompts and output responses.

## Core Architectural Pillars

- **Modular Input & Output Scanner Architecture** (`Scanners`): Separate scanner pipelines for sanitizing inputs before LLM inference and auditing outputs before rendering.
- **Zero-Cloud Local Execution** (`Local Core`): Runs 100% locally on CPU/GPU with quantized transformers and regex for zero latency overhead.
- **Comprehensive Threat Coverage** (`Threat Coverage`): Scanners for Prompt Injection, Secrets/API Keys, PII Anonymization, Toxicity, and Gibberish.
- **Open Source (MIT)** (`Open Source`): Over 2,500 GitHub stars and maintained as a leading open-source LLM security library.

## 5-Stage Execution Lifecycle

1. **Input Prompt Ingestion** [`Input`]: User prompt is passed to `scan_prompt(input_scanners, prompt)`.
2. **Input Scanners Evaluation** [`Scan Input`]: Executes PromptInjection, Secrets, and PII scanners; redacts sensitive data.
3. **LLM Generation** [`Inference`]: Sanitized prompt is forwarded to model provider.
4. **Output Scanners Evaluation** [`Scan Output`]: Executes Toxicity, BanList, and URL reachability scanners on output text.
5. **Sanitized Response Delivery** [`Delivery`]: Delivers sanitized output or raises security exception if risk score exceeded.

## Key Capabilities

- **Prompt Injection Detection** (`Injection`): Detects direct and indirect prompt injection attempts with high precision.
- **Automated Secret & Key Redaction** (`Secret Leaks`): Catches accidental leaks of AWS keys, GitHub tokens, and private keys.
- **PII Anonymization & De-Anonymization** (`PII`): Anonymizes names, emails, and phone numbers with placeholders, then restores them safely.
- **Toxicity & Hate Speech Filtering** (`Toxicity`): Filters abusive, toxic, or offensive language in user prompts and responses.
- **Hallucinated URL / Link Scanner** (`URL Check`): Validates that URLs in generated text are reachable and not hallucinated or malicious.
- **Fast Python & REST API Server** (`Deployment`): Install as a Python package or deploy as a Docker microservice.

## Integration & Deployment Topology

LLM-Guard installs via pip (`pip install llm-guard`) or Docker. It integrates with LangChain, LlamaIndex, and FastAPI.

## Production Use Cases

- **Securing Production AI APIs** (`API Security`): Embed input/output sanitization middleware in enterprise generative AI microservices.
- **Preventing Secret & Token Leakage** (`Data Loss`): Ensure developers do not accidentally paste API keys into cloud LLM prompts.
- **Customer Chatbot Brand Protection** (`Brand Protection`): Protect customer service agents from prompt hijacking and inappropriate outputs.
- **Compliant PII Masking** (`Compliance`): Anonymize customer records before sending data to external foundation models.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://llm-guard.com](https://llm-guard.com) |
| 📦 GitHub | [https://github.com/protectai/llm-guard](https://github.com/protectai/llm-guard) |
| 📚 Documentation | [https://llm-guard.com/](https://llm-guard.com/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
