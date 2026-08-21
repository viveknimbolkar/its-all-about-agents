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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | Microsoft Research |
| **Primary Language** | Python |
| **Framework** | Vision Screen Parsing Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Web GUI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `omniparser` |

## Executive Overview & Architecture

**OmniParser** is a screen parsing vision model developed by Microsoft Research that converts raw user interface screenshots into structured, clickable bounding boxes and semantic element descriptions. Designed to serve as the visual perceptual layer for UI agents, OmniParser allows general-purpose language models (GPT-4o, Claude 3.7) to interact with any GUI without access to underlying HTML or accessibility trees.

## Core Architectural Pillars

- **Fine-Tuned YOLOv8 Icon & Widget Detector** (`Detection`): Detects all interactive buttons, text fields, icons, and menus on any desktop, mobile, or web screen.
- **BLIP-2 / Florence-2 Captioning Model** (`Captioning`): Generates precise semantic descriptions of detected icons and UI widgets.
- **Coordinate Grounding & Box Annotation** (`Grounding`): Overlays numbered bounding box labels directly onto screenshots for reliable LLM action grounding.
- **Platform-Agnostic GUI Compatibility** (`Universal`): Works across macOS, Windows, Linux, Android, iOS, and canvas-rendered web apps identically.

## 5-Stage Execution Lifecycle

1. **Screenshot Ingestion** [`Input`]: Receives raw screenshot image from operating system or browser.
2. **Interactable Region Detection** [`Detection`]: YOLO detector identifies all interactive bounding boxes and coordinates.
3. **Semantic Icon Captioning** [`Captioning`]: Florence-2 model generates concise textual descriptions for all icon widgets.
4. **Annotated Image Generation** [`Annotation`]: Overlays numbered visual labels onto the screenshot.
5. **Structured JSON Output** [`Delivery`]: Returns bounding box coordinates, label IDs, and text descriptions to the agent.

## Key Capabilities

- **Universal GUI Element Detection** (`Detection`): Accurately detects UI elements even on canvas-rendered games and legacy desktop software.
- **Semantic Icon Captioning** (`Captioning`): Identifies icon meanings (e.g. 'search magnifying glass', 'trash can', 'settings gear').
- **Clean Visual Grounding Overlays** (`Overlays`): Produces annotated images with numbered boxes for accurate LLM clicking.
- **High-Speed Local Inference** (`Performance`): Runs locally on consumer NVIDIA GPUs or Apple Silicon with fast inference times.
- **Open Weights on Hugging Face** (`Open Weights`): Freely downloadable model weights under MIT license.
- **Seamless Integration with OS Agents** (`Agent Backbone`): Serves as the visual backbone for UFO, OpenClaw, and mobile agents.

## Integration & Deployment Topology

OmniParser is available on Hugging Face and GitHub. It runs via PyTorch (`python omniparser.py`) and can be hosted as an internal microservice.

## Production Use Cases

- **Visual Desktop Agent Perception** (`OS Agents`): Empower OS automation agents to navigate legacy desktop software with zero accessibility APIs.
- **Mobile App Testing & Automation** (`Mobile`): Detect UI buttons on iOS and Android simulators for automated mobile testing.
- **Canvas & WebGL App Interaction** (`Web Canvas`): Automate complex web applications rendered entirely inside HTML5 canvas elements.
- **Automated UI Accessibility Auditing** (`Accessibility`): Scan user interfaces to identify missing labels and poorly contrasted interactive widgets.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/microsoft/OmniParser](https://github.com/microsoft/OmniParser) |
| 📦 GitHub | [https://github.com/microsoft/OmniParser](https://github.com/microsoft/OmniParser) |
| 📚 Documentation | [https://github.com/microsoft/OmniParser#readme](https://github.com/microsoft/OmniParser#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
