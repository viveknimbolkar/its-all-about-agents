---
name: Rasa
slug: rasa
category: Customer Support
description: Open-source framework for building contextual AI assistants and chatbots.
creator: Rasa Technologies
frameworks:
  - Rasa
technologies:
  - Python
  - TensorFlow
  - SpaCy
tags:
  - customer-support
  - conversational-ai
  - nlu
  - chatbot
status: active
openSource: true
website: https://rasa.com
github: https://github.com/RasaHQ/rasa
documentation: https://rasa.com/docs
featured: false
---

# Rasa

> Open-source framework for building contextual AI assistants and chatbots.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Customer Support |
| **Creator / Org** | Rasa Technologies |
| **Primary Language** | Python |
| **Framework** | Rasa |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `rasa` |

## Executive Overview & Architecture

**Rasa** is an enterprise-grade open-source conversational AI framework with over 18,000 GitHub stars. Built for mission-critical enterprise deployments, Rasa combines natural language understanding (NLU), dialogue management, and modern generative AI (CALM - Conversational AI with Language Models) to deliver robust, auditable, and secure customer assistants.

## Core Architectural Pillars

- **CALM (Conversational AI with Language Models)** (`CALM Core`): Combines the flexibility of generative LLMs with the deterministic control of business logic flows.
- **Rasa NLU & Entity Extraction Engine** (`NLU Core`): Extracts custom entities, dates, locations, and intents with local machine learning models.
- **Enterprise Privacy & On-Premises Hosting** (`Privacy`): Deploy 100% on-premises or private cloud with zero third-party data transmission.
- **Open Source Python Framework** (`Open Source`): Over 18,000 GitHub stars and deployed by major global banks, telcos, and healthcare providers.

## 5-Stage Execution Lifecycle

1. **Message Ingestion & NLU** [`NLU`]: Parses user utterance, extracts entities, and classifies intent.
2. **Dialogue State Tracking** [`State`]: Tracks conversation history and active business flow state.
3. **CALM Reasoning / Action Selection** [`Reasoning`]: Decides next action or generates conversational response.
4. **Custom Action Execution** [`Execution`]: Calls backend Python action to execute database transaction.
5. **Response Delivery** [`Delivery`]: Sends formatted text, buttons, and carousels back to user.

## Key Capabilities

- **Deterministic Business Logic Control** (`Compliance`): Guarantee that assistants follow strict compliance scripts and regulatory guidelines.
- **Generative Dialogue Understanding** (`CALM`): Handle conversational interruptions, context switches, and digressions smoothly.
- **100% On-Premises Data Security** (`Security`): Run fully air-gapped with local LLMs and private vector stores.
- **Custom Python Actions Server** (`Actions`): Integrate with core banking systems, ERPs, and CRMs using Python action handlers.
- **Interactive Voice & Omni-Channel** (`Omni-Channel`): Deploy across telephony (IVR), web, WhatsApp, and mobile apps.
- **Automated Regression Testing** (`Testing`): Test dialogue flows and entity extraction in automated CI/CD pipelines.

## Integration & Deployment Topology

Rasa installs via pip (`pip install rasa`) or Docker/Kubernetes (Helm). It connects with enterprise backends, WhatsApp, and Twilio.

## Production Use Cases

- **Banking & Financial Customer Service** (`Banking`): Handle account balance lookups, card replacements, and loan applications securely.
- **Telecommunications Account Management** (`Telco`): Automate plan upgrades, billing disputes, and technical troubleshooting.
- **Healthcare Patient Triage & Booking** (`Healthcare`): Triage patient symptoms and schedule doctor appointments with HIPAA compliance.
- **Government Citizen Portals** (`Government`): Provide citizens with verified answers on municipal services and permit filings.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://rasa.com](https://rasa.com) |
| 📦 GitHub | [https://github.com/RasaHQ/rasa](https://github.com/RasaHQ/rasa) |
| 📚 Documentation | [https://rasa.com/docs](https://rasa.com/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
