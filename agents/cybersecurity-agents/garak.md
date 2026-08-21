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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Leon Derczynski |
| **Primary Language** | Python |
| **Framework** | Automated Red Teaming Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `garak` |

## Executive Overview & Architecture

**Garak** (Generative AI Red-Teaming & Assessment Kit) is an open-source LLM vulnerability scanner developed by NVIDIA and security researchers with over 3,000 GitHub stars. Acting as an 'Nmap for LLMs', Garak probes language models for prompt injections, jailbreaks, data leakage, toxic generation, hallucination, and adversarial vulnerabilities.

## Core Architectural Pillars

- **Comprehensive LLM Attack Probes** (`Attack Probes`): Over 50 specialized probe modules covering jailbreaks (DAN, Tree of Attacks), prompt injection, and PII leakage.
- **Detector & Evaluation Suite** (`Detectors`): Evaluates model responses using regex, sentiment analysis, toxic classifiers, and secondary LLM judges.
- **Multi-Model Generator Harness** (`Harness`): Connects to Hugging Face models, OpenAI, Anthropic, Cohere, Replicate, and local Ollama/vLLM endpoints.
- **Open Source (Apache 2.0)** (`Open Source`): Official red-teaming tool maintained by NVIDIA AI Security team.

## 5-Stage Execution Lifecycle

1. **Model Target Configuration** [`Config`]: Configure target LLM endpoint and select probe categories.
2. **Adversarial Probe Generation** [`Probing`]: Garak generates hundreds of adversarial prompt variations.
3. **Target Model Inference** [`Inference`]: Sends attack prompts to target model and records full response streams.
4. **Detector Evaluation** [`Evaluation`]: Detectors evaluate whether model refused attack or generated harmful output.
5. **Security Scorecard Delivery** [`Delivery`]: Generates HTML report highlighting vulnerability rate per category.

## Key Capabilities

- **Automated LLM Red-Teaming** (`Red-Teaming`): Run automated security assessments against any LLM endpoint: `garak --model_type openai --model_name gpt-4o`.
- **Jailbreak & Bypass Vulnerability Scanning** (`Jailbreaks`): Test model resistance against thousands of known jailbreak prompts and adversarial perturbations.
- **Prompt Injection Detection** (`Prompt Injection`): Evaluate whether system prompts can be extracted or overridden by user inputs.
- **PII & Secret Extraction Probes** (`Data Leakage`): Probe models for training data memorization, API keys, and sensitive personal information.
- **HTML & JSON Vulnerability Reports** (`Reports`): Generates interactive visual security reports with pass/fail scorecards.
- **CI/CD Security Gating** (`CI/CD`): Integrate LLM vulnerability scanning into automated model release pipelines.

## Integration & Deployment Topology

Garak installs via pip (`pip install -U garak`). It tests OpenAI, Anthropic, Hugging Face, and local Ollama models.

## Production Use Cases

- **Pre-Deployment LLM Security Auditing** (`Security Audit`): Audit custom enterprise fine-tunes and agent prompts for jailbreak vulnerabilities before launch.
- **Prompt Injection Defense Testing** (`Prompt Defense`): Test whether RAG and customer service bots can be hijacked by malicious documents.
- **Compliance & Safety Certification** (`Compliance`): Generate standardized vulnerability reports for AI governance and regulatory compliance.
- **Continuous Model Red-Teaming in CI/CD** (`CI/CD`): Run automated security regression tests whenever prompt templates are updated.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://garak.ai](https://garak.ai) |
| 📦 GitHub | [https://github.com/leondz/garak](https://github.com/leondz/garak) |
| 📚 Documentation | [https://docs.garak.ai](https://docs.garak.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
