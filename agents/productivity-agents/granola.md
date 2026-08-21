---
name: Granola
slug: granola
category: Productivity
description: The AI notepad for meetings that combines your manual bullet notes with full audio transcripts for tailored summaries.
creator: Granola AI
frameworks:
  - Human-in-the-Loop Meeting Notepad
technologies:
  - TypeScript
  - Electron
  - Whisper Audio Engine
  - Claude / GPT-4
tags:
  - productivity
  - meeting-notes
  - notepad
  - human-in-the-loop
  - macos
status: active
openSource: false
website: https://www.granola.ai
documentation: https://www.granola.ai/faq
featured: true
---

# Granola

> The AI notepad for meetings that combines your manual bullet notes with full audio transcripts for tailored summaries.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Granola AI |
| **Primary Language** | TypeScript |
| **Framework** | Human-in-the-Loop Meeting Notepad |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Voice & Audio Stream |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `granola` |

## Executive Overview & Architecture

**Granola** is an AI-powered notepad and meeting assistant for Mac designed to combine human note-taking with AI intelligence. Unlike passive meeting bots that join calls and produce robotic transcripts, Granola runs locally on your Mac—listening to meeting audio, transcribing conversations, and enhancing your own handwritten notes with AI summaries.

## Core Architectural Pillars

- **Human-in-the-Loop Note Enhancement** (`Hybrid Notes`): Blends developer-typed bullet points with AI-extracted meeting context for customized notes.
- **Local Mac Audio Capture** (`Bot-Free`): Captures system audio directly on macOS without requiring visible bot participants to join the call.
- **Speaker Diarization & Transcription** (`Transcription`): High-accuracy speech-to-text with automatic speaker separation and timestamping.
- **Custom AI Summary Templates** (`Templates`): Customizable templates for 1-on-1s, product design reviews, customer discovery, and sales calls.

## 5-Stage Execution Lifecycle

1. **Meeting Start & Audio Capture** [`Capture`]: Granola starts capturing audio when meeting begins.
2. **Interactive Human Note Taking** [`Notes`]: User jots down brief thoughts and bullet points during the conversation.
3. **Real-Time Diarized Transcription** [`Transcription`]: Transcribes audio and separates speakers in the background.
4. **AI Notes Enhancement** [`Enhancement`]: Enriches user notes with exact facts, decisions, and action items upon call end.
5. **Share & Archive** [`Delivery`]: Exports formatted notes to Slack, Notion, or email with one click.

## Key Capabilities

- **Bot-Free Audio Capture** (`Privacy`): Records system audio cleanly on Mac without awkward external meeting bots.
- **Notes Enrichment** (`Enrichment`): Type short bullet points during call; Granola expands them with exact quotes and context.
- **Customizable Note Templates** (`Templates`): Tailor summaries for sales calls, engineering standups, and interview debriefs.
- **Action Item Extraction** (`Action Items`): Automatically extracts follow-up action items with assigned owners.
- **Searchable Meeting Archive** (`Search`): Fast full-text search across all historical meeting notes and transcripts.
- **Native macOS App** (`macOS Native`): Beautiful native Mac desktop application with keyboard-driven workflow.

## Integration & Deployment Topology

Granola is distributed as a native macOS application. It connects with Google Meet, Zoom, Teams, Slack, and Notion.

## Production Use Cases

- **Executive 1-on-1s & Mentorship** (`Management`): Keep organized records of discussions, feedback, and action items.
- **Product Discovery & User Interviews** (`Product`): Capture customer feedback and pain points without missing subtle details.
- **Engineering Design Reviews** (`Engineering`): Document technical architectural decisions and consensus during design meetings.
- **Sales Call Debriefs** (`Sales`): Capture customer requirements and draft follow-up emails immediately after calls.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.granola.ai](https://www.granola.ai) |
| 📚 Documentation | [https://www.granola.ai/faq](https://www.granola.ai/faq) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
