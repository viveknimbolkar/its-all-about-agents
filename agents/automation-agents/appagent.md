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

## Overview

AppAgent is an open-source multimodal agent framework created by Tencent AI Lab designed to operate smartphone applications autonomously. By interacting with Android devices via standard Android Debug Bridge (ADB) touch gestures (tap, swipe, long-press, drag), AppAgent explores smartphone apps autonomously, builds visual knowledge graphs, and executes complex tasks across 50+ mobile apps.

## Capabilities

- ✅ Autonomous exploration phase: discovers UI navigation hierarchies and creates visual element documents
- ✅ Execution phase: executes multi-step mobile tasks based on visual perception and gestures
- ✅ Works directly via Android ADB without requiring root access or app source code modifications
- ✅ Natural gesture emulation: tap, swipe, long-press, scroll, and text typing
- ✅ Tested across dozens of consumer apps (Instagram, Twitter, YouTube, Gmail, Maps)

## Use Cases

- **Mobile App Workflow Automation**: Automate repetitive mobile tasks like posting photos, sending messages, and checking orders.
- **Automated Mobile E2E Testing**: Explore mobile application builds autonomously to detect broken UI navigation flows.
- **Accessibility & Voice Command Navigation**: Convert high-level spoken requests into physical mobile touch actions.
