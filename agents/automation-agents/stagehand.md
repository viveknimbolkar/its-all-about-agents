---
name: Stagehand
slug: stagehand
category: Automation
description: Modular AI web automation framework built on Playwright by Browserbase for reliable browser agent workflows.
creator: Browserbase
frameworks:
  - Playwright AI SDK
technologies:
  - TypeScript
  - Playwright
  - Browserbase
  - Vision LLMs
tags:
  - automation
  - browser
  - playwright
  - scraping
  - browserbase
status: active
openSource: true
website: https://stagehand.dev
github: https://github.com/browserbase/stagehand
documentation: https://docs.stagehand.dev
featured: true
---

# Stagehand

> Modular AI web automation framework built on Playwright by Browserbase for reliable browser agent workflows.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | Browserbase |
| **Primary Language** | TypeScript |
| **Framework** | Playwright AI SDK |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Headless Browser |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `stagehand` |

## Executive Overview & Architecture

**Stagehand** is an open-source AI web browsing framework created by Browserbase that allows developers to automate complex browser interactions using natural language. Built on top of Playwright, Stagehand simplifies web automation down to three core agentic primitives: `page.act()`, `page.extract()`, and `page.observe()`.

Traditional browser automation scripts break constantly when web developers change button class names or alter DOM layouts. Stagehand replaces brittle CSS selectors with AI-driven visual and semantic understanding. When you call `page.act("click the sign up button")`, Stagehand uses vision models to locate the button and execute the click regardless of underlying HTML changes.

Stagehand integrates natively with Browserbase cloud browser grid, Anthropic Claude 3.7 Sonnet, OpenAI GPT-4o, and local Playwright instances.

## Core Architectural Pillars

- **Three-Primitive Agentic API (Act, Extract, Observe)** (`API Design`): Simplifies all web automation to `page.act()` (execute action), `page.extract()` (typed data), and `page.observe()` (discover actions).
- **Semantic DOM & Vision Locators** (`Locators`): Uses multi-modal models to understand page layout and find buttons semantically without brittle XPath/CSS selectors.
- **Playwright Integration with Self-Healing** (`Playwright`): Runs on standard Playwright Page objects with automatic error recovery and retry logic on dynamic web pages.
- **Zod Schema Type Safety** (`Type Safety`): Ensures that extracted web data strictly conforms to developer-defined TypeScript/Zod schemas.

## 5-Stage Execution Lifecycle

1. **Stagehand Initialization** [`Init`]: Developer initializes Stagehand with LLM API keys and opens target website via Playwright.
2. **DOM & Visual Capture** [`Capture`]: Stagehand captures DOM accessibility tree and high-res viewport screenshot.
3. **Semantic Intent Resolution** [`Mapping`]: LLM maps the natural language command (e.g. 'click checkout') to the exact DOM element.
4. **Playwright Execution** [`Execution`]: Executes click, fill, or scroll with realistic mouse movements and event triggers.
5. **State Confirmation** [`Validation`]: Validates that page state changed appropriately and returns execution results.

## Key Capabilities

- **Natural Language Browser Actions (`page.act`)** (`Actions`): Instruct the browser in plain English: 'search for laptops under $1000 and click the first result'.
- **Structured Schema Extraction (`page.extract`)** (`Extraction`): Extract typed arrays and objects from web pages using Zod validation schemas.
- **Action Discovery (`page.observe`)** (`Observation`): Returns a list of all possible interactive actions available on the current webpage.
- **Zero CSS Selector Maintenance** (`Resilience`): Eliminates broken automation scripts caused by redesigns or obfuscated class names.
- **Browserbase Cloud Browser Support** (`Cloud Scale`): Seamlessly run on scalable, managed headless browsers with captcha solving and session replay.
- **Multi-Model Support** (`Multi-Model`): Use Claude 3.7 Sonnet, GPT-4o, or custom fine-tuned vision models for fast execution.

## Integration & Deployment Topology

Stagehand is distributed as an npm package (`npm install @browserbasehq/stagehand`). It runs on Node.js and TypeScript, connecting with Anthropic, OpenAI, and Browserbase.

## Production Use Cases

- **Resilient Web Scraping** (`Scraping`): Scrape e-commerce prices and inventory without worrying about website layout redesigns.
- **Automated Web App QA Testing** (`QA Testing`): Write readable end-to-end tests using plain English instructions rather than fragile selectors.
- **Autonomous Form Submissions** (`RPA`): Automate government, enterprise, and supplier portal data submissions.
- **AI Assistant Web Navigation** (`Agent Tools`): Give autonomous AI agents reliable, high-level browser control capabilities.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://stagehand.dev](https://stagehand.dev) |
| 📦 GitHub | [https://github.com/browserbase/stagehand](https://github.com/browserbase/stagehand) |
| 📚 Documentation | [https://docs.stagehand.dev](https://docs.stagehand.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
