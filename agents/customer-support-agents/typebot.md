---
name: Typebot
slug: typebot
category: Customer Support
description: Open-source conversational form builder and AI customer engagement agent.
creator: Baptiste Arnaud
frameworks:
  - Visual Flow Builder
technologies:
  - TypeScript
  - Next.js
  - Prisma
  - PostgreSQL
  - OpenAI
tags:
  - customer-support
  - chatbot
  - lead-generation
  - open-source
status: active
openSource: true
website: https://typebot.io
github: https://github.com/baptisteArno/typebot.io
documentation: https://docs.typebot.io
featured: true
---

# Typebot

> Open-source conversational form builder and AI customer engagement agent.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Customer Support |
| **Creator / Org** | Baptiste Arnaud |
| **Primary Language** | TypeScript |
| **Framework** | Visual Flow Builder |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `typebot` |

## Executive Overview & Architecture

**Typebot** is an open-source visual conversational form and chatbot builder with over 7,500 GitHub stars. Built on Next.js and Tailwind CSS, Typebot reimagines traditional lead generation forms and customer surveys into interactive, conversational chat experiences that achieve high conversion rates.

## Core Architectural Pillars

- **Visual Drag-and-Drop Flow Canvas** (`Visual Canvas`): Connect message bubbles, input fields, conditional logic branches, and LLM blocks visually.
- **Generative AI & OpenAI Blocks** (`AI Blocks`): Embed GPT-4o conversational reasoning, knowledge base queries, and text generation directly inside forms.
- **Embeddable Chat Widgets & Popups** (`Embeds`): Embed anywhere via iframe, React component, bubble popup, or full-page landing page.
- **100% Self-Hostable (Docker)** (`Open Source`): Over 7,500 GitHub stars with complete Docker Compose self-hosting setup.

## 5-Stage Execution Lifecycle

1. **Visitor Opens Form** [`Start`]: Visitor loads web page with embedded Typebot chat widget.
2. **Conversational Question Sequence** [`Questions`]: Typebot displays interactive questions, text inputs, date pickers, and buttons.
3. **AI Processing Block** [`AI Processing`]: LLM evaluates visitor answers, scores lead quality, and generates custom responses.
4. **Data Webhook Dispatch** [`Sync`]: Syncs collected lead data to Google Sheets, CRM, or Slack channel.
5. **Booking / Payment Completion** [`Completion`]: Renders Cal.com booking widget or Stripe checkout directly in chat.

## Key Capabilities

- **Conversational Form Building** (`Forms`): Convert boring web forms into engaging, conversational lead-capture chats.
- **AI-Powered Form Logic** (`AI Blocks`): Use LLM blocks to qualify leads, extract structured data, and answer customer questions.
- **Native Integrations (HubSpot, Stripe, Notion)** (`Integrations`): Save form submissions directly into Google Sheets, Notion, HubSpot, and Webhooks.
- **Custom CSS & Theming** (`Theming`): Customize branding, fonts, colors, and avatars to match company aesthetics.
- **Self-Hostable with Docker** (`Self-Hosted`): Deploy on your own VPS with Docker Compose for complete data privacy.
- **High Conversion Analytics** (`Analytics`): Track drop-off rates for every individual question block in real time.

## Integration & Deployment Topology

Typebot is available via cloud at `typebot.io` or self-hosted via Docker. It connects with OpenAI, HubSpot, Google Sheets, and Stripe.

## Production Use Cases

- **High-Converting Lead Generation Forms** (`Lead Gen`): Capture and qualify sales leads through interactive conversational experiences.
- **Customer Onboarding & Surveys** (`Onboarding`): Onboard new SaaS users and collect structured product feedback.
- **Interactive Product Recommendation Quizzes** (`E-Commerce`): Recommend products based on customer preferences in e-commerce stores.
- **Automated Support Ticket Creation** (`Support`): Collect bug reports and screenshots conversationally before creating Jira tickets.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://typebot.io](https://typebot.io) |
| 📦 GitHub | [https://github.com/baptisteArno/typebot.io](https://github.com/baptisteArno/typebot.io) |
| 📚 Documentation | [https://docs.typebot.io](https://docs.typebot.io) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
