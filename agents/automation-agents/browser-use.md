---
name: Browser-Use
slug: browser-use
category: Automation
description: Open-source AI agent that makes websites accessible for language models through headless browsers.
creator: Browser-Use Community
frameworks:
  - Playwright Browser Agent
technologies:
  - Python
  - Playwright
  - Vision LLMs
  - LangChain
tags:
  - automation
  - browser
  - web-scraping
  - playwright
  - vision
status: active
openSource: true
website: https://browser-use.com
github: https://github.com/browser-use/browser-use
documentation: https://docs.browser-use.com
featured: true
---

# Browser-Use

> Open-source AI agent that makes websites accessible for language models through headless browsers.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | Browser-Use Community |
| **Primary Language** | Python |
| **Framework** | Playwright Browser Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `browser-use` |

## Executive Overview & Architecture

**Browser-Use** is the leading open-source web browsing automation library for AI agents. With over 110,000 GitHub stars, Browser-Use connects foundation models (Claude 3.7 Sonnet, GPT-4o, DeepSeek R1) with Playwright and Chromium to autonomously navigate complex websites, fill out interactive multi-step forms, click dynamic elements, extract structured data, and solve CAPTCHAs.

The core breakthrough of Browser-Use is its **Hybrid Vision-DOM Tree Parser**. Standard web scrapers fail on modern dynamic single-page applications (SPAs) due to obfuscated CSS classes and shadow DOM boundaries. Browser-Use solves this by extracting interactive DOM elements, computing their exact bounding box coordinates, assigning visible visual index tags, and providing both high-resolution viewport screenshots and clean HTML trees to the vision language model.

Browser-Use supports persistent browser sessions, cookie storage, multi-tab coordination, custom stealth modes to avoid bot detection, and integration with cloud browser infrastructure (Browserbase, Steel, Browserless).

## Core Architectural Pillars

- **Hybrid Vision-DOM Coordinate Parser** (`Vision DOM`): Extracts interactive DOM elements, assigns numbered visual bounding boxes, and pairs screenshots with filtered HTML for accurate click detection.
- **Playwright-Backed Sandboxed Execution** (`Playwright`): Drives real Chromium instances with support for custom user agents, proxy rotation, cookie persistence, and multi-tab workflows.
- **Anti-Bot Evasion & Stealth Subsystem** (`Stealth`): Bypasses Cloudflare, human verification checks, and fingerprinting through automated mouse bezier curves and canvas spoofing.
- **Multi-Model Vision Routing** (`Vision LLMs`): Supports Anthropic Claude 3.7 Sonnet, OpenAI GPT-4o, Google Gemini 2.0 Flash, and local vision models via Ollama.

## 5-Stage Execution Lifecycle

1. **Goal Scoping & Browser Launch** [`Launch`]: Agent initializes Playwright Chromium and navigates to the target start URL.
2. **DOM Extraction & Vision Tagging** [`Perception`]: Captures high-res viewport screenshot and injects numbered coordinate badges on interactive elements.
3. **Multi-Modal Action Planning** [`Reasoning`]: Vision model analyzes screenshot, reads page text, and decides the next action (click #14, type 'query', scroll).
4. **Deterministic Action Execution** [`Action`]: Playwright executes the click, keystroke, or navigation with human-like mouse movement delays.
5. **Goal Verification & Data Return** [`Delivery`]: Validates task completion against page state and returns structured JSON results to the user.

## Key Capabilities

- **Autonomous Form Filling & Navigation** (`Form Filling`): Navigates multi-step checkout flows, booking forms, and SaaS portals from natural language instructions.
- **Visual Element Indexing** (`Vision Tagging`): Overlays numbered badges on all clickable buttons, links, and inputs for error-free tool invocation.
- **Multi-Tab & Window Management** (`Multi-Tab`): Opens, switches, and coordinates data extraction across multiple simultaneous browser tabs.
- **Structured JSON Data Extraction** (`Extraction`): Extracts unstructured web page content into typed Pydantic models with automated schema validation.
- **Persistent Session Cookies & Auth** (`Auth State`): Saves login sessions and authenticated cookies to automate password-protected enterprise workflows.
- **Cloud Browser Grid Support** (`Cloud Scale`): Runs locally or scales to thousands of concurrent headless sessions on Browserbase and Steel.

## Integration & Deployment Topology

Browser-Use installs via pip (`pip install browser-use`) and requires `playwright install`. It connects with Anthropic, OpenAI, Gemini, and LangChain ecosystem tools.

## Production Use Cases

- **Automated E-Commerce & Travel Booking** (`E-Commerce`): Search airline flights, compare pricing across 5 websites, and auto-fill checkout forms.
- **Enterprise Web Portal Data Entry** (`RPA`): Automate repetitive data transfers between legacy web ERPs, CRMs, and internal portals.
- **Competitive Market Research Scraping** (`Scraping`): Scrape dynamic pricing tables, product catalogs, and financial reports from protected websites.
- **End-to-End Web App UI Testing** (`Testing`): Autonomously test user sign-up flows, form validations, and interactive web widgets.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://browser-use.com](https://browser-use.com) |
| 📦 GitHub | [https://github.com/browser-use/browser-use](https://github.com/browser-use/browser-use) |
| 📚 Documentation | [https://docs.browser-use.com](https://docs.browser-use.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
