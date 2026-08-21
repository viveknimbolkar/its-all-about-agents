---
name: AppAgent
slug: appagent
category: Automation
description: Multimodal agent framework by Tencent that operates smartphone smartphone apps through natural touch gestures and visual exploration.
creator: Tencent AI Lab
frameworks:
  - Mobile Multimodal Agent
technologies:
  - Python
  - Android ADB
  - GPT-4V
  - Coordinate Touch Emulation
tags:
  - automation
  - mobile-agent
  - android
  - touch-gestures
  - tencent
status: active
openSource: true
website: https://appagent-official.github.io/
github: https://github.com/mnotgod96/AppAgent
documentation: https://appagent-official.github.io/
featured: true
---

# AppAgent

> Multimodal agent framework by Tencent that operates smartphone smartphone apps through natural touch gestures and visual exploration.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | Tencent AI Lab |
| **Primary Language** | Python |
| **Framework** | Mobile Multimodal Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `appagent` |

## Executive Overview & Architecture

**AppAgent** is an open-source multimodal smartphone application agent developed by Tencent AI Lab. Designed to operate native mobile apps (Android) like a human, AppAgent uses vision-language models to perceive the phone screen, recognize app UI elements, and execute touch gestures (tap, swipe, drag, long press) via Android Debug Bridge (ADB).

## Core Architectural Pillars

- **Multimodal Screen Perception** (`Vision Engine`): Analyzes high-resolution phone screenshots to recognize buttons, icons, and text fields.
- **Autonomous Exploration Phase** (`Exploration`): Autonomously interacts with unfamiliar apps to discover navigation flows and build documentation.
- **Gesture-Based Execution (ADB)** (`ADB Control`): Executes precise touch gestures (tap, swipe, scroll, type) via standard Android Debug Bridge.
- **Cross-App Task Orchestration** (`Cross-App`): Coordinates tasks spanning multiple mobile apps (e.g. edit a photo and share to Instagram).

## 5-Stage Execution Lifecycle

1. **Task Ingestion** [`Goal`]: User enters mobile goal (e.g. 'send $20 to John on Cash App').
2. **Screen Capture via ADB** [`Capture`]: Captures Android screen and generates numbered visual element overlay.
3. **Multimodal Action Decision** [`Reasoning`]: Vision model decides next touch gesture (tap button #4, swipe left).
4. **ADB Gesture Dispatch** [`Execution`]: Dispatches touch or swipe command to Android device.
5. **Goal Verification** [`Completion`]: Inspects screen to confirm expected app state and completes task.

## Key Capabilities

- **Native Mobile App Control** (`Mobile Control`): Operates any Android application (social media, maps, e-commerce, banking) autonomously.
- **Self-Learning Exploration Mode** (`Self-Learning`): Explores new apps to learn their UI hierarchy and generate reusable action manuals.
- **Precise Touch Coordinates** (`Gestures`): Maps visual intent into exact pixel tap and swipe coordinates.
- **Visual Element Grounding** (`Visual Tags`): Overlays numbered visual tags on interactive mobile UI elements.
- **Cross-Platform Emulator Support** (`Emulators`): Runs on real Android hardware or emulators (Android Studio, BlueStacks).
- **Open Source (Apache 2.0)** (`Open Source`): Created and maintained by Tencent AI Lab.

## Integration & Deployment Topology

AppAgent is built in Python and requires Android Debug Bridge (ADB). It connects with GPT-4V and Claude 3.7.

## Production Use Cases

- **Automated Mobile App Testing** (`Mobile QA`): Execute comprehensive user flow tests on Android applications autonomously.
- **Automated Social Media Management** (`Social Media`): Create, edit, and post content across native mobile social media apps.
- **Mobile Task Automation** (`Personal AI`): Automate daily mobile tasks like booking rides, ordering food, or checking messages.
- **Mobile Accessibility** (`Accessibility`): Help users with motor impairments operate smartphone apps through voice or text.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://appagent-official.github.io/](https://appagent-official.github.io/) |
| 📦 GitHub | [https://github.com/mnotgod96/AppAgent](https://github.com/mnotgod96/AppAgent) |
| 📚 Documentation | [https://appagent-official.github.io/](https://appagent-official.github.io/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
