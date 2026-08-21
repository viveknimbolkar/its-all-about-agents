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

## Overview

UFO is an open-source UI automation agent created by Microsoft Research designed to operate seamlessly across Windows OS desktop applications. Employing a **Dual-Agent Architecture** (HostAgent for global application coordination, and AppAgent for in-app GUI manipulation), UFO automates tasks across Word, Excel, PowerPoint, Outlook, and web browsers.

## Capabilities

- ✅ Dual-agent design: App selection & global planning + fine-grained UI action execution
- ✅ Integration with native Windows UI Automation (UIA) APIs and Win32 controls
- ✅ Cross-application workflow orchestration (e.g. extract from Excel, format in Word, email in Outlook)
- ✅ Visual screenshot perception with coordinate mouse and keyboard control
- ✅ Interactive human-in-the-loop takeover and safety intervention

## Use Cases

- **Office Suite Workflow Automation**: Automate end-to-end data processing across Excel spreadsheets and PowerPoint presentations.
- **Enterprise Desktop RPA**: Perform administrative tasks across legacy Windows desktop software without APIs.
- **Automated Desktop Testing**: Validate native Windows application UIs through realistic user interaction simulations.
