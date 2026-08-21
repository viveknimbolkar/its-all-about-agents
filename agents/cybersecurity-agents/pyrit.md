---
name: PyRIT
slug: pyrit
category: Cybersecurity
description: Microsoft Python Risk Identification Tool for generative AI red teaming and threat assessment.
creator: Microsoft AI Red Team
frameworks:
  - Enterprise Red Teaming Framework
technologies:
  - Python
  - Azure OpenAI
  - PromptShield
  - FastAPI
tags:
  - cybersecurity
  - microsoft
  - red-teaming
  - risk-assessment
status: active
openSource: true
website: https://github.com/Azure/PyRIT
github: https://github.com/Azure/PyRIT
documentation: https://azure.github.io/PyRIT/
featured: true
---

# PyRIT

> Microsoft Python Risk Identification Tool for generative AI red teaming and threat assessment.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Microsoft AI Red Team |
| **Primary Language** | Python |
| **Framework** | Enterprise Red Teaming Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `pyrit` |

## Executive Overview & Architecture

**PyRIT** (Python Risk Identification Tool for Generative AI) is an open-source framework developed by Microsoft's AI Red Team with over 1,500 GitHub stars. PyRIT automates red-teaming and risk identification for foundation models and generative AI systems—empowering security researchers to systematically evaluate models against jailbreaks, unauthorized access, bias, and malicious content generation.

## Core Architectural Pillars

- **Modular AI Red-Teaming Architecture** (`Architecture`): Decomposes red-teaming into Attack Strategies, Converters (payload mutators), Targets, and Scorers.
- **Multi-Turn Conversational Attack Loops** (`Multi-Turn`): Executes multi-turn dialogues to trick target models through psychological priming and persuasion.
- **Automated Scoring & Harm Evaluation** (`Scoring`): Automated classifiers evaluate model compliance and harm severity on standardized scales.
- **Open Source (MIT)** (`Open Source`): Official AI security tool maintained by Microsoft AI Red Team.

## 5-Stage Execution Lifecycle

1. **Attack Strategy Configuration** [`Config`]: Select red-teaming objective, target model adapter, and payload converters.
2. **Payload Mutation & Dispatch** [`Dispatch`]: PyRIT mutates attack prompt and sends to target model.
3. **Target Response Ingestion** [`Response`]: Captures model response and passes to automated scorer.
4. **Harm Scoring & Strategy Adaptation** [`Scoring`]: Scorer evaluates harm level; strategy adapts next conversational turn if needed.
5. **Comprehensive Red-Team Report** [`Delivery`]: Generates structured risk report detailing successful bypasses.

## Key Capabilities

- **Automated Multi-Turn Jailbreaking** (`Jailbreaks`): Executes multi-turn conversation strategies (Crescendo attack) to bypass AI safety filters.
- **Payload Mutation Converters** (`Converters`): Mutates prompts using Base64 encoding, ROT13, Leetspeak, and language translation.
- **Cross-Modal Security Testing** (`Multimodal`): Test text, image, and audio multimodal foundation models for security vulnerabilities.
- **Multi-Target Adapter Support** (`Targets`): Connects to Azure OpenAI, OpenAI, Hugging Face, and custom REST API endpoints.
- **Standardized Harm Metrics** (`Metrics`): Scores model outputs against hate speech, self-harm, cyber attacks, and CBRN harms.
- **Python SDK for Automation** (`Python SDK`): Write reusable, repeatable red-teaming scripts in clean Python code.

## Integration & Deployment Topology

PyRIT installs via pip (`pip install pyrit`). It connects with Azure OpenAI, OpenAI, and custom AI APIs.

## Production Use Cases

- **Enterprise AI Red-Teaming** (`Red-Teaming`): Assess corporate generative AI systems against complex multi-turn adversarial attacks.
- **Multimodal AI Safety Auditing** (`Multimodal`): Test image and voice models for prompt injection and unauthorized generation.
- **AI Model Compliance Certification** (`Compliance`): Generate standardized vulnerability metrics for corporate AI safety governance.
- **Continuous Security Regression Testing** (`CI/CD`): Run automated security test suites whenever model versions or system prompts change.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/Azure/PyRIT](https://github.com/Azure/PyRIT) |
| 📦 GitHub | [https://github.com/Azure/PyRIT](https://github.com/Azure/PyRIT) |
| 📚 Documentation | [https://azure.github.io/PyRIT/](https://azure.github.io/PyRIT/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
