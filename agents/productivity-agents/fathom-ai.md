---
name: Fathom AI
slug: fathom-ai
category: Productivity
description: Free AI meeting assistant that records, transcribes, highlights, and summarizes Zoom, Google Meet, and Teams calls.
creator: Fathom Inc.
frameworks:
  - Video Meeting Copilot Agent
technologies:
  - TypeScript
  - Zoom / Google Meet SDK
  - Whisper Transcription
  - CRM Integrations
tags:
  - productivity
  - meetings
  - transcription
  - zoom
  - crm
status: active
openSource: false
website: https://fathom.video
documentation: https://fathom.video/docs
featured: true
---

# Fathom AI

> Free AI meeting assistant that records, transcribes, highlights, and summarizes Zoom, Google Meet, and Teams calls.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Fathom Inc. |
| **Primary Language** | TypeScript |
| **Framework** | Video Meeting Copilot Agent |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `fathom-ai` |

## Executive Overview & Architecture

**Fathom AI** is an autonomous AI meeting assistant designed for Zoom, Google Meet, and Microsoft Teams. Fathom records, transcribes, highlights, and summarizes video meetings in real time, automatically syncing structured meeting notes, action items, and call transcripts into CRMs like Salesforce and HubSpot.

## Core Architectural Pillars

- **Real-Time Meeting Capture & Bot Gateway** (`Meeting Bot`): Joins Zoom, Google Meet, and Teams calls with automated recording and high-fidelity audio capture.
- **Speaker-Diarized Real-Time Transcription** (`Transcription`): Transcribes multi-speaker conversations with high accuracy and speaker identification.
- **Action Item & CRM Sync Engine** (`CRM Sync`): Extracts action items, next steps, and automatically updates CRM deal records and contacts.
- **Enterprise Privacy & Security** (`Security`): SOC-2 Type II certified with end-to-end encryption and compliance controls.

## 5-Stage Execution Lifecycle

1. **Meeting Bot Joins Call** [`Join`]: Fathom bot joins scheduled video meeting upon participant entry.
2. **Live Audio Capture & Diarization** [`Capture`]: Captures audio streams and separates speaker voices in real time.
3. **Real-Time Transcription** [`Transcription`]: Generates synchronized transcript with speaker tags and timestamps.
4. **AI Summary & Action Item Extraction** [`Summary`]: Synthesizes meeting highlights, decisions, and action items upon call end.
5. **CRM & Slack Synchronization** [`Delivery`]: Updates CRM deal records and shares summary to Slack channel.

## Key Capabilities

- **Automated Meeting Summaries** (`Summaries`): Generates structured summaries with action items, key decisions, and timestamps.
- **One-Click CRM Auto-Sync** (`CRM`): Syncs meeting notes and call logs into Salesforce, HubSpot, and Close automatically.
- **One-Click Call Highlights** (`Highlights`): Click to generate instant shareable video clips of key meeting moments.
- **Multi-Language Transcription** (`Languages`): Supports high-accuracy transcription in 28+ languages.
- **Slack & Email Distribution** (`Distribution`): Automatically sends formatted meeting recaps to attendees and Slack channels.
- **Interactive Meeting Search** (`Search`): Search across all company call transcripts by keyword, speaker, or topic.

## Integration & Deployment Topology

Fathom installs as an app for Zoom, Google Meet, and Teams. It connects natively with Salesforce, HubSpot, Slack, and Notion.

## Production Use Cases

- **Sales Call Qualification & Note Taking** (`Sales`): Eliminate manual note taking during customer sales calls and automate CRM updates.
- **Executive & Team Meeting Recaps** (`Management`): Distribute actionable meeting summaries and assign follow-up tasks automatically.
- **User Research & Customer Interviews** (`Product`): Extract customer pain points and share video highlight reels with product teams.
- **Remote Team Asynchronous Updates** (`Productivity`): Allow team members to review 30-minute meetings in 2 minutes of reading.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://fathom.video](https://fathom.video) |
| 📚 Documentation | [https://fathom.video/docs](https://fathom.video/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
