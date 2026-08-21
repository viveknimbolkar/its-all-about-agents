---
name: Chatwoot
slug: chatwoot
category: Customer Support
description: Open-source customer engagement platform with AI-powered assistance.
creator: Chatwoot
frameworks:
  - Ruby on Rails
technologies:
  - Ruby
  - React
  - OpenAI
tags:
  - customer-support
  - live-chat
  - helpdesk
  - omnichannel
status: active
openSource: true
website: https://www.chatwoot.com
github: https://github.com/chatwoot/chatwoot
documentation: https://www.chatwoot.com/docs
featured: false
---

# Chatwoot

> Open-source customer engagement platform with AI-powered assistance.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Customer Support |
| **Creator / Org** | Chatwoot |
| **Primary Language** | Ruby |
| **Framework** | Ruby on Rails |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `chatwoot` |

## Executive Overview & Architecture

**Chatwoot** is an open-source, omni-channel customer engagement and support platform with over 20,000 GitHub stars. Built on Ruby on Rails and Vue.js, Chatwoot unifies customer conversations from Website Live Chat, WhatsApp, Instagram, Facebook Messenger, Email, Telegram, and SMS into a single collaborative inbox with AI-assisted replies, auto-summarization, and bot handoff.

## Core Architectural Pillars

- **Omni-Channel Unified Inbox** (`Unified Inbox`): Aggregates messages across Website Chat, WhatsApp, Email, Instagram, Facebook, and Telegram into one dashboard.
- **AI Copilot & Smart Reply Engine** (`AI Copilot`): Generates automated response suggestions, rephrases text tone, and summarizes long customer threads.
- **Bot-to-Human Dynamic Handoff** (`Handoff`): Seamlessly routes conversations from AI chatbots (Rasa, Botpress, Dialogflow) to human agents.
- **100% Self-Hostable & Open Source** (`Open Source`): Over 20,000 GitHub stars with Docker/Kubernetes deployment for complete data sovereignty.

## 5-Stage Execution Lifecycle

1. **Customer Message Ingestion** [`Ingestion`]: Customer messages via website live chat, WhatsApp, or email.
2. **AI Bot Triage** [`Triage`]: Connected AI bot attempts to answer inquiry using knowledge base.
3. **Human Escalation Trigger** [`Escalation`]: If complex, bot assigns ticket to human agent queue and summarizes discussion.
4. **Agent AI Copilot Assistance** [`Copilot`]: Human agent uses AI reply suggestions to draft fast, empathetic response.
5. **Resolution & Customer Satisfaction** [`Delivery`]: Ticket is resolved and automated CSAT survey is sent to customer.

## Key Capabilities

- **Omni-Channel Customer Messaging** (`Omni-Channel`): Manage live chat, WhatsApp, Instagram DMs, email, and SMS in one clean workspace.
- **AI-Powered Response Generation** (`AI Replies`): Draft quick, personalized replies to customer inquiries with one click.
- **Automated Conversation Summarization** (`Summaries`): Summarize multi-day customer support threads into 3 bullet points for agent handoffs.
- **Custom Webhook & Bot Integrations** (`Webhooks`): Connect custom AI agents via webhooks to automate tier-1 customer inquiries.
- **Team Collaboration & Private Notes** (`Collaboration`): Collaborate with team members using internal private notes inside customer tickets.
- **Mobile Apps (iOS & Android)** (`Mobile Apps`): Respond to customer inquiries on the go with native mobile applications.

## Integration & Deployment Topology

Chatwoot deploys via Docker Compose (`docker compose up -d`), Helm, or cloud at `chatwoot.com`. It connects with WhatsApp, Slack, Stripe, and OpenAI.

## Production Use Cases

- **Omni-Channel Customer Support Center** (`Support`): Provide unified customer support across web, email, WhatsApp, and social media.
- **AI-Powered Customer Self-Service** (`Automation`): Automate 70% of routine inquiries with AI bots before escalating to human staff.
- **E-Commerce Customer Inquiries** (`E-Commerce`): Answer order tracking and return policy questions instantly on Shopify stores.
- **Private Self-Hosted Support Desk** (`Privacy`): Deploy a fully private customer support portal for healthcare and financial institutions.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.chatwoot.com](https://www.chatwoot.com) |
| 📦 GitHub | [https://github.com/chatwoot/chatwoot](https://github.com/chatwoot/chatwoot) |
| 📚 Documentation | [https://www.chatwoot.com/docs](https://www.chatwoot.com/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
