---
name: UFO
slug: ufo
category: Automation
description: Microsoft's dual-agent UI automation framework for operating Windows OS desktop applications seamlessly.
creator: Microsoft Research
frameworks:
  - Dual-Agent Desktop Automation
technologies:
  - Python
  - Windows UI Automation API
  - GPT-4V
  - PyAutoGUI
tags:
  - automation
  - windows
  - desktop-automation
  - microsoft
  - os-agent
status: active
openSource: true
website: https://github.com/microsoft/UFO
github: https://github.com/microsoft/UFO
documentation: https://github.com/microsoft/UFO#readme
featured: true
---

# UFO

> Microsoft's dual-agent UI automation framework for operating Windows OS desktop applications seamlessly.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | Microsoft Research |
| **Primary Language** | Python |
| **Framework** | Dual-Agent Desktop Automation |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Web GUI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `ufo` |

## Executive Overview & Architecture

**UFO** (UI-Focused Agent) is a pioneering multimodal AI agent developed by Microsoft Research designed to operate and automate native desktop software on Windows OS. By combining visual screen perception with Windows UI Automation (UIA) APIs, UFO can seamlessly interact with Microsoft Office (Word, Excel, PowerPoint), web browsers, media players, and third-party desktop applications.

## Core Architectural Pillars

- **Dual-Agent Coordination (AppAgent & HostAgent)** (`Dual-Agent`): HostAgent navigates the OS window hierarchy while specialized AppAgents handle application-specific UI tasks.
- **Visual & Windows UIA Hybrid Perception** (`Hybrid Perception`): Combines screenshot visual analysis with native Windows UI Automation control trees for robust element targeting.
- **Cross-Application Workflow Chaining** (`Cross-App`): Coordinates tasks spanning multiple desktop applications (e.g. extract data from PDF and paste into Excel).
- **Safe Human-in-the-Loop Safeguards** (`Safety`): Provides interactive confirmation prompts for sensitive operations like file deletions or emails.

## 5-Stage Execution Lifecycle

1. **Instruction Parsing** [`Instruction`]: User gives desktop instruction (e.g. 'highlight negative values in the open Excel sheet').
2. **HostAgent Window Discovery** [`Window`]: HostAgent locates the target application window and brings it to foreground.
3. **AppAgent UI Perception** [`Perception`]: Captures window screenshot and queries Windows UIA tree for element bounding boxes.
4. **Action Dispatch** [`Execution`]: Executes click, keystroke, or menu selection via native Windows input APIs.
5. **Visual Confirmation** [`Completion`]: Inspects window state to verify expected outcome and reports completion.

## Key Capabilities

- **Native Windows Desktop Control** (`Windows Native`): Operates native Win32, WPF, UWP, and Electron desktop applications without browser extensions.
- **Microsoft Office Automation** (`Office`): Automates complex tasks in Excel, Word, and PowerPoint (formatting tables, generating slides).
- **Visual UI Element Grounding** (`Vision`): Identifies buttons, menus, and text fields using multi-modal vision models.
- **Cross-Application Workflows** (`Workflows`): Transfers data seamlessly between disparate desktop applications.
- **Interactive Step Playback** (`Transparency`): Visualizes agent clicks and keystrokes with transparent on-screen indicators.
- **Open Source Research Standard** (`Research`): Maintained by Microsoft Research as the baseline for OS agent research.

## Integration & Deployment Topology

UFO runs on Windows 10/11 with Python (`pip install -r requirements.txt`). It connects with OpenAI GPT-4o, Claude 3.7, and Azure OpenAI.

## Production Use Cases

- **Automated PowerPoint Slide Deck Creation** (`PowerPoint`): Format slides, insert bullet points, align images, and apply themes in PowerPoint.
- **Complex Excel Spreadsheet Formatting** (`Excel`): Apply conditional formatting, insert formulas, and generate pivot tables in Excel.
- **Desktop Application Data Transfer** (`RPA`): Copy customer records from desktop CRM clients into invoicing software.
- **Automated Document Formatting in Word** (`Word`): Apply consistent corporate styling, table of contents, and headers to Word documents.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/microsoft/UFO](https://github.com/microsoft/UFO) |
| 📦 GitHub | [https://github.com/microsoft/UFO](https://github.com/microsoft/UFO) |
| 📚 Documentation | [https://github.com/microsoft/UFO#readme](https://github.com/microsoft/UFO#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
