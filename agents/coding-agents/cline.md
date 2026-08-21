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

## Overview

Cline (formerly Claude Dev) is an open-source autonomous coding agent that runs directly within Visual Studio Code. Unlike simple inline completion tools, Cline possesses deep system-level agency—reading file trees, creating and editing source files, executing shell commands, analyzing compiler errors, and controlling a browser for web testing.

## Capabilities

- ✅ Full filesystem read, create, and search capabilities
- ✅ Interactive terminal execution with user permission safeguards
- ✅ Model Context Protocol (MCP) tool server integration
- ✅ Automated browser testing via Puppeteer
- ✅ Supports Anthropic Claude, OpenAI, OpenRouter, and local models
- ✅ Real-time cost and token tracking

## Use Cases

- **Interactive Pair Programming**: Conversational feature building directly in VS Code.
- **Automated Refactoring**: Multi-file code modernization with automatic lint error fixing.
- **MCP Tool Integration**: Extend capabilities with custom databases and developer tools.
- **Browser-Driven UI Verification**: Automate frontend validation in headless browser.
