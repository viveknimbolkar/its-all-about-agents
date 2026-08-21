---
name: OmniParser
slug: omniparser
category: Automation
description: Microsoft's vision-based screen parsing agent that converts user interface screenshots into structured, actionable UI elements.
creator: Microsoft Research
frameworks:
  - Vision Screen Parsing Agent
technologies:
  - Python
  - YOLOv8 / Florence-2
  - Bounding Box Parsing
  - Vision LLMs
tags:
  - automation
  - screen-parsing
  - computer-vision
  - microsoft
  - gui-agent
status: active
openSource: true
website: https://github.com/microsoft/OmniParser
github: https://github.com/microsoft/OmniParser
documentation: https://github.com/microsoft/OmniParser#readme
featured: true
---

# OmniParser

> Microsoft's vision-based screen parsing agent that converts user interface screenshots into structured, actionable UI elements.

## Overview

OmniParser is an open-source screen parsing agent created by Microsoft Research. Designed to bridge the perception gap for GUI agents, OmniParser analyzes arbitrary UI screenshots (web browsers, mobile apps, desktop software) to detect interactable icons, buttons, and text fields, producing structured bounding boxes and functional descriptions that vision models can accurately click.

## Capabilities

- ✅ Fine-tuned icon and interactable UI element detector (YOLOv8-based)
- ✅ Fine-tuned icon description model generating functional semantics (Florence-2)
- ✅ Converts raw pixel screenshots into structured Set-of-Mark numbered elements
- ✅ Dramatically boosts GPT-4V and Claude 3.5 Sonnet GUI action prediction accuracy
- ✅ Universal compatibility across Windows, macOS, Android, iOS, and web interfaces

## Use Cases

- **GUI Automation Perception Layer**: Feed structured bounding boxes to autonomous desktop and web agents.
- **Mobile & Desktop RPA**: Operate complex enterprise desktop software lacking accessibility tree APIs.
- **Visual UI Testing**: Automatically verify that interactable buttons and forms render in clickable screen positions.
