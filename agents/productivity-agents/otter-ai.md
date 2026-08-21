---
name: Otter.ai
slug: otter-ai
category: Productivity
description: AI meeting assistant that records audio, writes live notes, captures lecture slides, and generates automated meeting summaries.
creator: Otter.ai Inc.
frameworks:
  - Enterprise Speech Intelligence Agent
technologies:
  - Python
  - Deep Learning ASR
  - WebRTC
  - Calendar APIs
tags:
  - productivity
  - transcription
  - speech-to-text
  - meetings
  - education
status: active
openSource: false
website: https://otter.ai
documentation: https://help.otter.ai
featured: true
---

# Otter.ai

> AI meeting assistant that records audio, writes live notes, captures lecture slides, and generates automated meeting summaries.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Productivity |
| **Creator / Org** | Otter.ai Inc. |
| **Primary Language** | Python |
| **Framework** | Enterprise Speech Intelligence Agent |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Voice & Audio Stream |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `otter-ai` |

## Executive Overview & Architecture

**Otter.ai** is a leading AI meeting assistant and automated transcription platform for business teams and education. Otter joins Zoom, Google Meet, and Microsoft Teams meetings to transcribe conversations in real time, capture shared presentation slides, and generate automated meeting summaries with assigned action items.

## Core Architectural Pillars

- **Real-Time Acoustic Diarization Engine** (`Acoustic Core`): Custom speech-to-text models trained on multi-speaker business and academic meetings.
- **OtterPilot Automated Meeting Bot** (`OtterPilot`): Automatically joins scheduled calendar meetings to record and transcribe audio.
- **Automated Slide Capture** (`Slide Capture`): Captures screenshots of shared presentation slides and inserts them into the transcript.
- **Otter AI Chat Assistant** (`Chat AI`): Chat with the AI during or after meetings to ask questions about discussed topics.

## 5-Stage Execution Lifecycle

1. **Calendar Sync & Bot Join** [`Join`]: OtterPilot syncs with Google/Outlook calendar and joins meeting at start time.
2. **Live Audio & Slide Capture** [`Capture`]: Captures audio stream and records shared screen slides in real time.
3. **Real-Time Diarized Transcription** [`Transcription`]: Outputs live transcript with speaker identification and searchable timestamps.
4. **AI Summary Generation** [`Summary`]: Generates structured summary outline and action item list upon call conclusion.
5. **Team Distribution** [`Delivery`]: Sends summary email and syncs notes to connected Slack and CRM integrations.

## Key Capabilities

- **Live Real-Time Transcription** (`Transcription`): Transcribes spoken conversation with speaker tags and live synchronized scrolling.
- **Automated Meeting Summaries** (`Summaries`): Generates 30-second overview summaries with key decisions and takeaways.
- **Automated Slide Insertion** (`Slides`): Captures presentation slides and embeds them in the transcript timeline.
- **Otter AI Meeting Chat** (`Chat`): Ask questions like 'What did Sarah say about the Q3 budget?' during the call.
- **Action Item Assignment** (`Action Items`): Identifies follow-up commitments and assigns them to specific attendees.
- **Slack & Email Auto-Sharing** (`Sharing`): Shares formatted meeting summaries to Slack channels and attendee emails.

## Integration & Deployment Topology

Otter.ai is available via web, iOS, Android, and Chrome extension. It connects with Zoom, Google Meet, Microsoft Teams, Slack, and Google Calendar.

## Production Use Cases

- **Team Standup & Planning Recaps** (`Engineering`): Keep accurate records of engineering standups and sprint planning discussions.
- **Sales Call Summaries & CRM Handoff** (`Sales`): Document sales calls and share customer requirements with account managers.
- **University Lecture Note Taking** (`Education`): Transcribe university lectures and capture whiteboard slides automatically.
- **Executive Board Meeting Minutes** (`Management`): Create auditable meeting minutes with speaker attribution and timestamps.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://otter.ai](https://otter.ai) |
| 📚 Documentation | [https://help.otter.ai](https://help.otter.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
