---
name: LaVague
slug: lavague
category: Automation
description: Open-source Large Action Model (LAM) framework for automating web tasks via natural language.
creator: LaVague AI
frameworks:
  - Large Action Model Framework
technologies:
  - Python
  - Selenium / Playwright
  - World Models
  - Vision LLMs
tags:
  - automation
  - browser
  - lam
  - web-agent
  - open-source
status: active
openSource: true
website: https://lavague.ai
github: https://github.com/lavague-ai/LaVague
documentation: https://docs.lavague.ai
featured: true
---

# LaVague

> Open-source Large Action Model (LAM) framework for automating web tasks via natural language.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | LaVague AI |
| **Primary Language** | Python |
| **Framework** | Large Action Model Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `lavague` |

## Executive Overview & Architecture

**LaVague** is an open-source Large Action Model (LAM) framework designed to turn natural language instructions into reliable web automation code (Selenium, Playwright). Built with a modular architecture that separates world models, action planning, and driver execution, LaVague empowers developers to automate web workflows with complete transparency.

## Core Architectural Pillars

- **Large Action Model (LAM) Architecture** (`LAM Core`): Specialized model pipeline converting high-level user intent into deterministic Python automation code.
- **Driver-Agnostic Code Generation** (`Code Output`): Outputs clean, executable Selenium or Playwright Python scripts that can be inspected and run standalone.
- **Interactive World Model Perception** (`Perception`): Extracts DOM trees and visual screenshots to ground action planning in real-time page structure.
- **Local & Cloud Model Support** (`Multi-Model`): Supports Anthropic, OpenAI, Hugging Face models, and local Ollama inference.

## 5-Stage Execution Lifecycle

1. **Objective Input** [`Prompt`]: User enters a natural language objective (e.g. 'download Q3 financial report').
2. **DOM & Screenshot Extraction** [`Perception`]: Captures current page state and extracts interactive element hierarchy.
3. **Action Code Formulation** [`Generation`]: LAM generates Python Playwright code for the next step.
4. **Driver Execution** [`Execution`]: Executes the generated code in real browser and observes page response.
5. **Verification & Completion** [`Delivery`]: Verifies completion and saves the full executable Python workflow script.

## Key Capabilities

- **Natural Language Web Automation** (`Automation`): Describe web tasks in plain English to generate and execute browser automation scripts.
- **Clean Python Script Export** (`Export`): Exports standalone Playwright/Selenium code ready for integration into existing codebases.
- **Visual & DOM Multi-Modal Reasoning** (`Multi-Modal`): Uses both visual bounding boxes and DOM structure to identify targets accurately.
- **Self-Hostable LAM Engine** (`Self-Hosted`): Deploy on private servers with custom fine-tuned open-source action models.
- **Chrome Extension & CLI** (`Tooling`): Execute workflows directly from command line or record them via Chrome extension.
- **Open Source (Apache 2.0)** (`Open Source`): Transparent open-source framework with active community contributions.

## Integration & Deployment Topology

LaVague installs via pip (`pip install lavague`). It integrates with Playwright, Selenium, and LangChain.

## Production Use Cases

- **Automated Report Downloading** (`Finance`): Navigate financial portals, select date ranges, and download monthly statements automatically.
- **Form Automation & Data Entry** (`RPA`): Automate repetitive data entry into SaaS and ERP systems from CSV files.
- **Automated QA Script Authoring** (`QA`): Convert manual QA test instructions into robust, maintainable Playwright test scripts.
- **Web Intelligence Extraction** (`Scraping`): Extract structured data from multi-page web flows.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://lavague.ai](https://lavague.ai) |
| 📦 GitHub | [https://github.com/lavague-ai/LaVague](https://github.com/lavague-ai/LaVague) |
| 📚 Documentation | [https://docs.lavague.ai](https://docs.lavague.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
