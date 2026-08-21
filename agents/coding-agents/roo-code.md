---
name: Roo Code
slug: roo-code
category: Coding
description: Community-driven AI coding assistant for VS Code featuring custom modes and MCP integration.
creator: Roo Code Community
frameworks:
  - Custom Agent Loop
technologies:
  - TypeScript
  - VS Code API
  - MCP
  - LLMs
tags:
  - coding
  - vscode
  - mcp
  - custom-modes
status: active
openSource: true
website: https://roocode.com
github: https://github.com/RooVetGit/Roo-Code
documentation: https://docs.roocode.com
featured: false
---

# Roo Code

> Community-driven AI coding assistant for VS Code featuring custom modes and MCP integration.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Roo Code Community |
| **Primary Language** | TypeScript |
| **Framework** | Custom Agent Loop |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | IDE Extension |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `roo-code` |

## Executive Overview & Architecture

**Roo Code** (formerly Roo Clinic) is a popular open-source autonomous coding assistant extension for Visual Studio Code, created as an advanced fork of Cline. Roo Code introduces specialized **Custom Modes**, dynamic system prompts, custom instruction rule sets, and enhanced safety controls to give developers unmatched customization over AI pair programming.

Roo Code's core innovation is its **Custom Modes Engine**. Developers can define distinct personas (e.g. Architect Mode, Code Mode, Ask Mode, Test Mode, Security Audit Mode)—each with its own dedicated system prompt, permitted toolset, and preferred language model. For instance, Architect Mode can be restricted to reading files and designing diagrams, while Code Mode has full permission to write files and run terminal tests.

Roo Code incorporates enhanced token protection mechanisms, multi-model switching (Claude 3.7 Sonnet, DeepSeek R1, GPT-4o, Ollama), Model Context Protocol (MCP) server integration, and live headless browser testing.

## Core Architectural Pillars

- **Custom Personas & Modes Engine** (`Modes Engine`): Configure dedicated agent modes (Architect, Code, Ask, Test, Custom) with role-specific tool permissions and system prompts.
- **VS Code Native Tool Calling** (`IDE Native`): Deep integration with VS Code filesystem, diff editors, terminal processes, and workspace symbols.
- **Anti-Loop Guardrails & Token Safeguards** (`Safeguards`): Active loop-detection algorithms that prevent recursive tool failures and catastrophic token drain.
- **Model Context Protocol (MCP) Hub** (`MCP Hub`): Connect to third-party databases, search engines, and GitHub tools via standardized MCP server integrations.

## 5-Stage Execution Lifecycle

1. **Mode Selection & Goal Entry** [`Mode Selection`]: Developer selects active mode (e.g. Code Mode) and submits a task description.
2. **Workspace Context Discovery** [`Context`]: Roo Code scans the file tree, loads relevant source files, and reviews active mode instructions.
3. **Action Proposal & Approval** [`Approval`]: Proposes file edits or terminal commands; developer reviews and approves actions.
4. **Tool Execution & Feedback** [`Execution`]: Executes tools (file write, terminal command, browser navigation) and monitors stdout/stderr.
5. **Task Verification & Completion** [`Summary`]: Confirms that changes are functional, tests pass, and provides a clear summary.

## Key Capabilities

- **Role-Based Custom Modes** (`Custom Modes`): Switch between Code, Architect, Test, and Ask modes with customized system prompts and tool access.
- **Multi-Model Flexibility** (`Multi-Model`): Seamlessly route between Claude 3.7 Sonnet, DeepSeek R1, GPT-4o, and local Ollama models.
- **Interactive Diff Reviews** (`Diff Review`): Review and approve every file edit in VS Code's side-by-side virtual diff viewer.
- **Browser Automation & Inspection** (`Browser`): Launch headless Chromium to test web apps, click UI elements, and capture screenshots.
- **Custom Rule Files (.roomodes / .clinerules)** (`Governance`): Define workspace-level instructions to enforce team coding standards and architecture rules.
- **Real-Time Cost & Context Tracking** (`Cost Tracking`): Displays exact token counts, cache hits, and session monetary costs in the status bar.

## Integration & Deployment Topology

Roo Code installs with one click from the Visual Studio Code Marketplace and Open VSX Registry.

It supports Anthropic, OpenAI, OpenRouter, DeepSeek, Google Gemini, AWS Bedrock, and local models via Ollama. Configuration is managed via the VS Code settings UI or custom `.roomodes` files.

## Production Use Cases

- **Architectural Planning in Architect Mode** (`Architecture`): Design system architectures and review code structure without risking accidental file edits.
- **Full-Stack Implementation in Code Mode** (`Coding`): Implement end-to-end features, refactor components, and write automated test suites.
- **Automated Test Writing in Test Mode** (`Testing`): Generate comprehensive unit, integration, and end-to-end tests using project test runners.
- **Codebase Q&A in Ask Mode** (`Q&A`): Ask questions about legacy codebases without triggering file modification tool calls.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://roocode.com](https://roocode.com) |
| 📦 GitHub | [https://github.com/RooVetGit/Roo-Code](https://github.com/RooVetGit/Roo-Code) |
| 📚 Documentation | [https://docs.roocode.com](https://docs.roocode.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
