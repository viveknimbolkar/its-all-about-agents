---
name: OpenHands
slug: openhands
category: Coding
description: Autonomous AI software developer that can write code, run commands, and browse the web.
creator: All-Hands AI
frameworks:
  - EventStream Architecture
technologies:
  - Python
  - Docker
  - LLMs
  - Bash
  - Playwright
tags:
  - coding
  - software-engineering
  - autonomous
  - docker
  - swe-bench
status: active
openSource: true
website: https://all-hands.dev
github: https://github.com/All-Hands-AI/OpenHands
documentation: https://docs.all-hands.dev
featured: true
---

# OpenHands

> Autonomous AI software developer that can write code, run commands, and browse the web.

## Overview

OpenHands (formerly OpenDevin) is an open-source autonomous software engineering agent that can execute complex programming tasks. Equipped with a secure sandboxed Docker runtime, command-line terminal, file editor, and headless browser, OpenHands navigates real codebases, resolves issues, implements features, and verifies changes with unit tests.

## Capabilities

- ✅ Full terminal, editor, and browser execution environment
- ✅ Sandboxed execution inside isolated Docker containers
- ✅ State-of-the-art SWE-bench benchmark performance
- ✅ Multi-model support across Claude 3.7, GPT-4o, and local models
- ✅ Interactive web GUI and CLI interfaces
- ✅ Enterprise runtime and team workspace integrations

## Architecture

```
User Prompt / Issue
       ↓
OpenHands Controller (EventStream)
 ↙         ↓           ↘
Editor   Terminal   Web Browser
 ↓         ↓           ↓
Code    Commands   Docs & Testing
 ↘         ↓           ↙
  Docker Sandbox Runtime
```

## Workflow

1. **Ingest Task**: Provide an issue description, bug report, or feature spec
2. **Explore Codebase**: Agent searches files, reads docs, and traces logic
3. **Reproduce & Test**: Executes commands and reproduction scripts
4. **Patch & Verify**: Writes code modifications and runs full test suites
5. **Deliver Patch**: Generates a clean git diff or GitHub pull request

## Use Cases

- **Autonomous Issue Resolution**: Automatically resolve GitHub issues and fix production bugs.
- **End-to-End Feature Development**: Implement entire full-stack feature requests from specifications.
- **Continuous CI/CD Remediation**: Triage failed build logs and generate fix pull requests.
- **Codebase Migration & Upgrades**: Refactor legacy packages across large monorepos.

## Setup

```bash
docker run -it --pull=always \
    -e SANDBOX_USER_ID=$(id -u) \
    -e WORKSPACE_BASE=$(pwd) \
    -v /var/run/docker.sock:/var/run/docker.sock \
    -p 3000:3000 \
    docker.all-hands.dev/all-hands-ai/runtime:0.14-nikola
```
