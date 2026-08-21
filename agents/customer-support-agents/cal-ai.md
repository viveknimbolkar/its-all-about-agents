---
name: Cal.ai
slug: cal-ai
category: Customer Support
description: Open-source AI scheduling assistant that books, reschedules, and manages meetings conversationally.
creator: Cal.com Inc.
frameworks:
  - Conversational Scheduling Agent
technologies:
  - TypeScript
  - Next.js
  - Prisma
  - Cal.com API
  - OpenAI
tags:
  - customer-support
  - scheduling
  - calendar
  - open-source
status: active
openSource: true
website: https://cal.ai
github: https://github.com/calcom/cal.com
documentation: https://cal.com/docs
featured: true
---

# Cal.ai

> Open-source AI scheduling assistant that books, reschedules, and manages meetings conversationally.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Customer Support |
| **Creator / Org** | Cal.com Inc. |
| **Primary Language** | TypeScript |
| **Framework** | Conversational Scheduling Agent |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `cal-ai` |

## Executive Overview & Architecture

**Cal.ai** is the autonomous AI scheduling assistant and email agent built on top of **Cal.com** (the open-source scheduling infrastructure with over 32,000 GitHub stars). Cal.ai reads incoming emails, checks your real-time calendar availability, negotiates meeting times with attendees conversationally, and books confirmed calendar invites automatically.

## Core Architectural Pillars

- **Cal.com Scheduling Infrastructure Core** (`Cal.com Core`): Direct integration with Cal.com booking engine, timezone converters, and buffer rules.
- **Conversational Email Negotiation Engine** (`Email Engine`): Parses meeting requests, checks calendar availability, and drafts natural email responses.
- **Multi-Calendar Availability Sync** (`Calendar Sync`): Checks Google Calendar, Outlook, Apple Calendar, and team availability across timezones.
- **Open Source (AGPL-3.0 / Commercial)** (`Open Source`): Built on Cal.com's open-source scheduling ecosystem.

## 5-Stage Execution Lifecycle

1. **Email Ingestion / Forward** [`Ingestion`]: User forwards scheduling email thread to Cal.ai assistant.
2. **Calendar Availability Inspection** [`Calendar Check`]: Cal.ai checks connected Google/Outlook calendars for open slots matching duration.
3. **Email Response Drafting** [`Drafting`]: Drafts natural email offering 2-3 optimal meeting slots in the attendee's timezone.
4. **Attendee Confirmation** [`Confirmation`]: Attendee replies choosing a preferred time slot.
5. **Calendar Invite & Video Link Delivery** [`Delivery`]: Books confirmed event on both calendars with Google Meet / Zoom link.

## Key Capabilities

- **Autonomous Email Scheduling** (`Email AI`): Forward an email thread or cc `ai@cal.com` to have Cal.ai handle booking conversationally.
- **Timezone & Conflict Resolution** (`Timezones`): Handles complex multi-party timezone conversions and calendar conflicts smoothly.
- **Natural Language Availability Queries** (`Availability`): Ask 'When am I free for a 30-minute coffee chat next Thursday?' in plain English.
- **Automated Calendar Invite Creation** (`Calendar`): Creates confirmed calendar events with Zoom/Google Meet video links automatically.
- **Personalized Meeting Buffers & Rules** (`Preferences`): Respects your minimum notice periods, buffer times, and working hours.
- **Phone Voice Scheduling** (`Voice AI`): Also supports voice call scheduling via phone number integration.

## Integration & Deployment Topology

Cal.ai is accessible via `cal.com/ai`, email (`ai@cal.com`), and Cal.com API. It connects with Google Calendar, Outlook, Zoom, and Google Meet.

## Production Use Cases

- **Executive Assistant Scheduling** (`Executive`): Eliminate email back-and-forth by letting Cal.ai coordinate meeting times automatically.
- **Sales Meeting Coordination** (`Sales`): Schedule prospect discovery calls immediately without requiring manual link clicking.
- **Recruiting Interview Coordination** (`Recruiting`): Coordinate multi-stage candidate interviews across diverse team member schedules.
- **Ad-Hoc Calendar Availability Queries** (`Productivity`): Ask conversational questions about your schedule via WhatsApp or email.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://cal.ai](https://cal.ai) |
| 📦 GitHub | [https://github.com/calcom/cal.com](https://github.com/calcom/cal.com) |
| 📚 Documentation | [https://cal.com/docs](https://cal.com/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
