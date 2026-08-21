---
name: Papercups
slug: papercups
category: Customer Support
description: Open-source customer messaging platform and AI support copilot.
creator: Papercups Inc.
frameworks:
  - Customer Messaging Agent
technologies:
  - Elixir
  - React
  - TypeScript
  - PostgreSQL
tags:
  - customer-support
  - live-chat
  - messaging
  - open-source
status: active
openSource: true
website: https://papercups.io
github: https://github.com/papercups-io/papercups
documentation: https://docs.papercups.io
featured: false
---

# Papercups

> Open-source customer messaging platform and AI support copilot.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Customer Support |
| **Creator / Org** | Papercups Inc. |
| **Primary Language** | TypeScript |
| **Framework** | Customer Messaging Agent |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `papercups` |

## Executive Overview & Architecture

**Papercups** is an open-source privacy-focused customer messaging platform built on Elixir and React with over 5,000 GitHub stars. Serving as an open-source alternative to Intercom and Zendesk, Papercups provides website live chat widgets, Slack two-way sync, and AI-powered automated replies with 100% data sovereignty.

## Core Architectural Pillars

- **High-Concurrency Elixir/Phoenix Core** (`Elixir Core`): Built on Elixir and Phoenix WebSockets for ultra-low-latency real-time chat messaging.
- **Two-Way Slack Integration** (`Slack Sync`): Reply to website customer chat messages directly from designated Slack channels.
- **AI Automated Reply Agent** (`AI Agent`): Answers customer questions using company documentation and FAQs automatically.
- **100% Self-Hostable (MIT License)** (`Open Source`): Over 5,000 GitHub stars and completely open-source for self-hosting with Docker.

## 5-Stage Execution Lifecycle

1. **Visitor Message in Widget** [`Message`]: Visitor sends message on website live chat widget.
2. **AI Auto-Responder Check** [`AI Check`]: AI agent checks knowledge base and drafts automated reply if FAQ matches.
3. **Slack Channel Mirroring** [`Slack Mirror`]: Creates a dedicated thread in company Slack support channel.
4. **Agent Response in Slack** [`Reply`]: Support engineer replies in Slack thread; message streams to customer in real time.
5. **Resolution & Archival** [`Delivery`]: Ticket is marked resolved and conversation is archived securely in database.

## Key Capabilities

- **Embeddable Website Live Chat** (`Live Chat`): Customizable React chat widget that embeds easily on any website or web app.
- **Two-Way Slack Channel Sync** (`Slack Sync`): Support team answers customer live chats without ever leaving Slack.
- **AI FAQ Auto-Responder** (`Auto-Reply`): Automatically answers repetitive customer questions before notifying human agents.
- **Self-Hostable Docker Setup** (`Self-Hosted`): Deploy on your own servers with Docker Compose for complete data sovereignty.
- **Customer Identity & Event Tracking** (`User Context`): Track user metadata, plan types, and previous page visits inside chat tickets.
- **REST API & Webhooks** (`API`): Integrate customer chat events into internal backend services and CRMs.

## Integration & Deployment Topology

Papercups deploys via Docker Compose or Heroku. It connects with Slack, Google, and OpenAI.

## Production Use Cases

- **Developer SaaS Customer Live Chat** (`Developer Tools`): Provide fast customer live chat on developer tools with support handled in Slack.
- **Privacy-Compliant Support Portal** (`Privacy`): Deploy an on-premises customer support inbox for healthcare and finance.
- **Open-Source Alternative to Intercom** (`Cost Savings`): Eliminate expensive per-seat SaaS chat fees with self-hosted software.
- **Automated Website FAQ Answering** (`Automation`): Provide instant 24/7 answers to routine visitor questions on landing pages.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://papercups.io](https://papercups.io) |
| 📦 GitHub | [https://github.com/papercups-io/papercups](https://github.com/papercups-io/papercups) |
| 📚 Documentation | [https://docs.papercups.io](https://docs.papercups.io) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
