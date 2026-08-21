---
name: Botpress
slug: botpress
category: Customer Support
description: Open-source platform for building AI-powered chatbots and virtual assistants.
creator: Botpress
frameworks:
  - Custom Framework
technologies:
  - TypeScript
  - Node.js
  - React
tags:
  - customer-support
  - chatbot
  - conversational-ai
  - no-code
status: active
openSource: true
website: https://botpress.com
github: https://github.com/botpress/botpress
documentation: https://botpress.com/docs
featured: false
---

# Botpress

> Open-source platform for building AI-powered chatbots and virtual assistants.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Customer Support |
| **Creator / Org** | Botpress |
| **Primary Language** | TypeScript |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `botpress` |

## Executive Overview & Architecture

**Botpress** is a next-generation visual AI agent platform and chatbot builder. Powered by Large Language Models, Botpress allows developers and customer service teams to build autonomous conversational agents that execute workflows, query company knowledge bases via RAG, call external APIs, and resolve customer support tickets across 100+ languages.

## Core Architectural Pillars

- **Visual Node-Based Flow Studio** (`Flow Studio`): Visual drag-and-drop canvas for combining deterministic decision trees with generative AI reasoning.
- **Autonomous Knowledge Base RAG** (`Knowledge Base`): Upload PDFs, URLs, and company wikis to enable instant grounded question answering.
- **Card & API Execution Engine** (`Integrations`): Execute JavaScript code, query REST APIs, and trigger webhooks inside conversation steps.
- **Omni-Channel Hub (WhatsApp / Web / Slack)** (`Omni-Channel`): Deploy bots across Website Chat, WhatsApp, Telegram, Microsoft Teams, and Messenger.

## 5-Stage Execution Lifecycle

1. **User Message Ingestion** [`Input`]: User sends message on website widget, WhatsApp, or Slack.
2. **Intent & Knowledge Retrieval** [`Retrieval`]: Botpress queries knowledge base and checks if message matches visual flow trigger.
3. **Generative Reasoning / Flow Transition** [`Execution`]: Generates conversational answer or executes next visual flow card.
4. **API / Webhook Execution** [`API Call`]: Fetches live data from customer backend (e.g. order tracking).
5. **Rich UI Response** [`Delivery`]: Renders interactive buttons, cards, images, and text to the user.

## Key Capabilities

- **Visual & Generative Hybrid Builder** (`Visual Builder`): Build structured business flows while letting LLMs handle natural conversational variations.
- **Autonomous Knowledge Base Q&A** (`Knowledge Q&A`): Upload product manuals and docs; Botpress answers customer questions with source citations.
- **Custom API & Database Calling** (`API Execution`): Fetch order statuses, update user profiles, and process bookings during live chat.
- **Multilingual Auto-Translation (100+ Languages)** (`Multilingual`): Bots converse naturally in the user's native language with automatic translation.
- **Human Agent Handoff Integration** (`Handoff`): Seamless handoff to Zendesk, Salesforce, Intercom, and Chatwoot.
- **Comprehensive Analytics & Tracing** (`Analytics`): Track conversation drop-offs, user satisfaction, and execution logs in real time.

## Integration & Deployment Topology

Botpress is accessible via cloud platform at `botpress.com`. It connects with WhatsApp, Slack, Zendesk, Intercom, and REST APIs.

## Production Use Cases

- **Tier-1 Customer Support Automation** (`Support`): Automate FAQ resolution, return requests, and account troubleshooting 24/7.
- **E-Commerce Order Tracking & Sales** (`E-Commerce`): Look up order tracking numbers and recommend relevant products during chat.
- **HR & Employee Internal Helpdesk** (`Internal IT`): Answer employee questions about leave policies, insurance, and IT setup.
- **Automated Appointment Scheduling** (`Scheduling`): Collect customer information and book calendar appointments automatically.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://botpress.com](https://botpress.com) |
| 📦 GitHub | [https://github.com/botpress/botpress](https://github.com/botpress/botpress) |
| 📚 Documentation | [https://botpress.com/docs](https://botpress.com/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
