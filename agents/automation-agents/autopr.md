---
name: AutoPR
slug: autopr
category: Automation
description: AI agent triggered by GitHub issues that writes code and creates pull requests automatically.
creator: IRGit
frameworks:
  - GitHub Actions Agent Framework
technologies:
  - Python
  - GitHub Actions
  - OpenAI API
  - Git
tags:
  - automation
  - github-actions
  - pull-requests
  - ci-cd
status: active
openSource: true
website: https://autopr.com
github: https://github.com/irgolic/AutoPR
documentation: https://docs.autopr.com
featured: false
---

# AutoPR

> AI agent triggered by GitHub issues that writes code and creates pull requests automatically.

## Overview

AutoPR is an open-source AI agent designed to run directly inside GitHub Actions workflows. When a GitHub issue is labeled or assigned, AutoPR triggers autonomously: analyzing the problem description, navigating the repository codebase, generating code modifications, and opening a comprehensive draft pull request with detailed explanations.

## Capabilities

- ✅ Native GitHub Actions workflow trigger integration
- ✅ Automated repository indexing and code diff generation
- ✅ Configurable trigger triggers, issue templates, and prompt workflows
- ✅ Zero infrastructure requirement (runs completely in CI runner)
- ✅ Clear pull request summaries with step-by-step reasoning

## Use Cases

- **Automated Bug Resolution**: Automatically draft fixes for clearly defined GitHub issues.
- **Documentation Updates**: Generate doc updates from issue comments and release notes.
- **Boilerplate Generation**: Scaffold new routes and models from feature request issues.
