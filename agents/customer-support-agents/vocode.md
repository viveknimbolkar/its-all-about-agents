---
name: Vocode
slug: vocode
category: Customer Support
description: Open-source framework for building voice-based LLM agents with telephony and web integrations.
creator: Vocode
frameworks:
  - Voice Orchestration Engine
technologies:
  - Python
  - TypeScript
  - Twilio
  - WebSockets
  - Whisper
tags:
  - customer-support
  - voice
  - telephony
  - call-center
status: active
openSource: true
website: https://vocode.dev
github: https://github.com/vocodedev/vocode-python
documentation: https://docs.vocode.dev
featured: false
---

# Vocode

> Open-source framework for building voice-based LLM agents with telephony and web integrations.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Customer Support |
| **Creator / Org** | Vocode |
| **Primary Language** | Python |
| **Framework** | Voice Orchestration Engine |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Voice & Audio Stream |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `vocode` |

## Executive Overview & Architecture

**Vocode** is an open-source Python and TypeScript library for building voice-based conversational AI applications with over 4,500 GitHub stars. Vocode unifies Speech-to-Text (Deepgram, Whisper), LLM reasoning (OpenAI, Anthropic), and Text-to-Speech (ElevenLabs, Cartesia, PlayHT) into an ultra-low-latency real-time voice pipeline.

## Core Architectural Pillars

- **Real-Time WebSocket Audio Pipeline** (`Audio Engine`): Asynchronous streaming audio pipeline handling bidirectional audio streaming and sub-second turns.
- **Pluggable STT / LLM / TTS Synthesizers** (`Synthesizers`): Swap between Deepgram/Whisper (STT), GPT-4o/Claude (LLM), and ElevenLabs/Cartesia (TTS) seamlessly.
- **Telephony Inbound & Outbound Gateway** (`Telephony`): Connect voice agents directly to telephone phone numbers via Twilio and Vonage.
- **Open Source (MIT)** (`Open Source`): Over 4,500 GitHub stars and deployed in enterprise call centers.

## 5-Stage Execution Lifecycle

1. **Audio Stream Ingestion** [`Audio In`]: Microphone/phone stream sends PCM audio chunks over WebSocket.
2. **Real-Time Speech-to-Text** [`STT`]: Deepgram transcribes speech with instant endpoint detection.
3. **Streaming LLM Generation** [`LLM`]: LLM streams response tokens and executes tools if needed.
4. **Streaming Text-to-Speech** [`TTS`]: ElevenLabs/Cartesia converts tokens into streaming audio chunks in real time.
5. **Audio Playback to User** [`Playback`]: Streams synthesized voice to user speaker; monitors for interruptions.

## Key Capabilities

- **Sub-Second Voice Response Latency** (`Low Latency`): Deliver natural, conversational voice turn-taking with sub-500ms latency.
- **Inbound & Outbound Phone Calls** (`Phone Calls`): Make automated outbound calls and receive customer inbound calls with Twilio.
- **Dynamic Interruption Handling** (`Interruption`): Agent stops speaking instantly when the human user speaks mid-sentence.
- **Custom Function & Tool Calling** (`Tool Calling`): Agent can look up customer accounts, schedule appointments, and query databases.
- **Web & Mobile SDKs** (`SDKs`): Deploy voice agents in React web apps, iOS, Android, and telephone lines.
- **Self-Hostable Python Backend** (`Self-Hosted`): Deploy on private servers with Docker for complete audio data privacy.

## Integration & Deployment Topology

Vocode installs via pip (`pip install vocode`) or npm (`npm install vocode`). It connects with Twilio, Deepgram, ElevenLabs, and OpenAI.

## Production Use Cases

- **Automated Phone Customer Support** (`Support`): Handle tier-1 phone inquiries, order status lookups, and account verifications automatically.
- **Outbound Appointment Reminders** (`Healthcare`): Call patients and clients to confirm or reschedule upcoming appointments.
- **Interactive AI Voice Companions** (`Voice AI`): Build interactive conversational voice companions for language learning and gaming.
- **Lead Qualification Phone Calls** (`Sales`): Qualify inbound sales leads over the phone and book discovery calls.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://vocode.dev](https://vocode.dev) |
| 📦 GitHub | [https://github.com/vocodedev/vocode-python](https://github.com/vocodedev/vocode-python) |
| 📚 Documentation | [https://docs.vocode.dev](https://docs.vocode.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
