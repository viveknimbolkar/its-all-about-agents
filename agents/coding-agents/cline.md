---
name: Cline
slug: cline
category: Coding
description: Autonomous AI coding assistant right in your IDE that creates files, runs commands, and uses a browser.
creator: Cline Bot Inc.
frameworks:
  - Custom Agent Loop
technologies:
  - TypeScript
  - VS Code API
  - Anthropic
  - OpenAI
  - MCP
tags:
  - coding
  - vscode
  - mcp
  - pair-programming
status: active
openSource: true
website: https://cline.bot
github: https://github.com/cline/cline
documentation: https://docs.cline.bot
featured: true
---

# Cline

> Autonomous AI coding assistant right in your IDE that creates files, runs commands, and uses a browser.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Cline Bot Inc. |
| **Primary Language** | TypeScript |
| **Framework** | Custom Agent Loop |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | IDE Extension |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `cline` |

## Executive Overview & Architecture

**Cline** (formerly Claude Dev) is an autonomous, open-source AI coding assistant built directly into Visual Studio Code. Unlike standard sidebar autocomplete extensions, Cline acts as a full-fledged software engineer right in your editor: it can create and edit files, execute terminal commands, view browser previews, and guide complex multi-step development workflows with granular human-in-the-loop approval gates.

Cline's architecture combines deep VS Code Extension Host API integration with an autonomous tool-calling loop. When given a development goal, Cline reads your project tree, inspects source files, formulates a step-by-step execution plan, and requests permission before performing critical actions (such as running shell commands or modifying files). Every code modification is presented in an interactive diff viewer, allowing developers to review changes before accepting them.

A standout capability of Cline is its **integrated browser automation tool**. Cline can launch an embedded headless browser using Puppeteer, navigate local development servers (e.g. localhost:3000), take viewport screenshots, inspect console errors, and interactively debug visual UI bugs directly from visual feedback.

Cline puts users in complete control of their AI provider and spending. It natively supports Anthropic (Claude 3.7 Sonnet), OpenAI, Google Gemini, OpenRouter, AWS Bedrock, and local models via Ollama or LM Studio, while providing real-time token tracking and cost calculations for every session.

## Core Architectural Pillars

- **Autonomous VS Code Extension Host Engine** (`IDE Integration`): Directly accesses the VS Code filesystem, terminal emulator, and virtual document diff providers to perform complex coding operations inside the native IDE.
- **Granular Permission & Security Guardrails** (`Security`): Enforces strict human-in-the-loop confirmation for file writes, terminal executions, and API requests, preventing unintended system mutations.
- **Headless Browser Automation (Puppeteer)** (`Browser Testing`): Launches and controls an interactive browser to test web applications, click elements, capture visual screenshots, and read browser console logs for live UI debugging.
- **Model-Agnostic OpenRouter & Local LLM Support** (`Multi-Model`): Switch seamlessly between Claude 3.7 Sonnet, DeepSeek R1, GPT-4o, and local Ollama models with real-time per-prompt cost calculation.

## 5-Stage Execution Lifecycle

1. **Task Initiation & Context Gathering** [`Planning`]: User submits an objective; Cline inspects the workspace directory and active editor files.
2. **Step-by-Step Action Formulation** [`Reasoning`]: Cline determines the next action (read file, edit file, run terminal command, or launch browser).
3. **Human Approval Gate** [`Approval`]: User reviews the proposed action and diff in the sidebar; grants or rejects permission.
4. **Deterministic Tool Execution** [`Execution`]: Executes the approved tool action and captures standard output, errors, or file diffs.
5. **Verification & Task Completion** [`Delivery`]: Runs tests or browser checks to confirm task resolution and summarizes completed work.

## Key Capabilities

- **Full-Stack Project Scaffolding** (`Scaffolding`): Create complete web apps, database migrations, and configurations from scratch using natural language.
- **Terminal Command Execution** (`Terminal`): Runs build scripts, package managers, and test suites with real-time output monitoring.
- **Interactive Side-by-Side Diffing** (`Diff Review`): Review all file modifications in VS Code's native diff editor before approving patches.
- **Visual UI Bug Debugging** (`Vision AI`): Inspects live browser screenshots to identify layout shifts, styling glitches, and console exceptions.
- **Model Context Protocol (MCP) Support** (`MCP Protocols`): Extend Cline's capabilities by plugging in custom MCP servers (PostgreSQL, GitHub, Slack, Jira).
- **Transparent Token & Cost Tracking** (`Cost Control`): Displays exact prompt tokens, completion tokens, cache reads, and monetary cost per request.

## Integration & Deployment Topology

Cline is distributed directly through the Visual Studio Code Marketplace and Open VSX Registry. It installs with one click in VS Code, Cursor, Windsurf, and VSCodium.

Configuration is simple: users enter their API keys (Anthropic, OpenRouter, OpenAI, DeepSeek) or configure local models via Ollama. It supports custom `.clinerules` files in the project root to enforce team coding standards, linting rules, and preferred framework conventions.

## Production Use Cases

- **Complex Multi-File Refactoring** (`Refactoring`): Update TypeScript types, database schemas, and corresponding UI components across an entire repository.
- **Visual Frontend Development & Verification** (`Frontend`): Build responsive React or Vue interfaces and let Cline verify the visual output in a headless browser.
- **Automated Package & Dependency Upgrades** (`Maintenance`): Upgrade libraries, fix breaking API changes, and verify test suites automatically in the terminal.
- **Database Schema Migrations** (`Database`): Write Prisma, Drizzle, or raw SQL migrations, apply them to local databases, and test queries.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://cline.bot](https://cline.bot) |
| 📦 GitHub | [https://github.com/cline/cline](https://github.com/cline/cline) |
| 📚 Documentation | [https://docs.cline.bot](https://docs.cline.bot) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
