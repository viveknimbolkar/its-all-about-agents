---
name: Skyvern
slug: skyvern
category: Automation
description: Open-source AI agent automating browser workflows using computer vision and LLMs without brittle code.
creator: Skyvern AI
frameworks:
  - Computer Vision Web Agent
technologies:
  - Python
  - Playwright
  - Computer Vision
  - PostgreSQL
tags:
  - automation
  - browser
  - computer-vision
  - web-scraping
  - open-source
status: active
openSource: true
website: https://skyvern.com
github: https://github.com/Skyvern-AI/skyvern
documentation: https://docs.skyvern.com
featured: true
---

# Skyvern

> Open-source AI agent automating browser workflows using computer vision and LLMs without brittle code.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | Skyvern AI |
| **Primary Language** | Python |
| **Framework** | Computer Vision Web Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `skyvern` |

## Executive Overview & Architecture

**Skyvern** is an open-source browser automation platform that leverages computer vision and LLMs to automate complex browser workflows on websites without needing brittle CSS selectors or custom RPA code. Designed to replace legacy RPA tools, Skyvern handles dynamic layouts, CAPTCHAs, multi-step navigation, and file uploads autonomously.

## Core Architectural Pillars

- **Computer Vision & DOM Layout Engine** (`Vision Core`): Understands websites visually and semantically, enabling automation across completely redesigned pages.
- **Resilient Multi-Step Workflow Engine** (`Workflows`): Plans and executes end-to-end web workflows with automated retry and self-healing error recovery.
- **Automated Form & File Upload Handling** (`Forms`): Supports complex form filling, dropdowns, date pickers, and automated PDF/CSV file uploads.
- **Self-Hostable Docker Deployment** (`Privacy`): Deploy on private cloud infrastructure with full data sovereignty.

## 5-Stage Execution Lifecycle

1. **Task Submission** [`Task`]: User submits task description and starting URL via REST API or UI.
2. **Vision & DOM Parsing** [`Perception`]: Captures screenshot and analyzes page elements with vision models.
3. **Action Selection** [`Planning`]: Determines next browser action (type, click, select, upload).
4. **Browser Execution** [`Execution`]: Executes action with realistic delays and monitors response.
5. **Goal Confirmation** [`Delivery`]: Confirms goal completion and returns extracted data or confirmation.

## Key Capabilities

- **Zero Selector Maintenance** (`Resilience`): Automates web actions without writing or maintaining fragile XPath/CSS selectors.
- **Multi-Step Form Automation** (`Forms`): Fills multi-page forms, handles validation errors, and confirms submissions.
- **Automated File Downloads & Uploads** (`Files`): Uploads documents and downloads generated reports seamlessly.
- **Built-In CAPTCHA & 2FA Handling** (`Auth`): Handles authentication challenges and pauses for human 2FA when required.
- **Interactive Visual Debugger** (`Debugger`): Inspect step-by-step screenshots and execution logs in a web dashboard.
- **Open Source (Apache 2.0)** (`Open Source`): Self-hostable open-source platform with commercial cloud options.

## Integration & Deployment Topology

Skyvern is deployed via Docker Compose (`docker compose up`). It connects with OpenAI, Anthropic, and local vision models.

## Production Use Cases

- **Government Portal Filings** (`Government`): Automate routine compliance filings across state and federal government web portals.
- **Insurance Claim Processing** (`Insurance`): Submit insurance claims and extract status updates across multiple insurance carrier portals.
- **Supplier Invoice Automation** (`Accounting`): Download invoices from supplier portals and upload them into accounting software.
- **E-Commerce Operations** (`E-Commerce`): Manage product listings and update inventory across vendor marketplaces.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://skyvern.com](https://skyvern.com) |
| 📦 GitHub | [https://github.com/Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) |
| 📚 Documentation | [https://docs.skyvern.com](https://docs.skyvern.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
