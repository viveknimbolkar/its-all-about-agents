---
name: Sweep
slug: sweep
category: Coding
description: AI junior developer agent that turns bug reports and feature requests into tested pull requests.
creator: Sweep AI
frameworks:
  - GitHub Workflow Agent
technologies:
  - Python
  - GitHub Actions
  - Tree-Sitter
  - OpenAI API
tags:
  - coding
  - github-actions
  - pull-requests
  - bug-fixing
status: active
openSource: true
website: https://sweep.dev
github: https://github.com/sweepai/sweep
documentation: https://docs.sweep.dev
featured: true
---

# Sweep

> AI junior developer agent that turns bug reports and feature requests into tested pull requests.

## Overview

Sweep is an open-source AI junior developer agent that operates directly on your GitHub repository. When an issue is filed, Sweep searches your codebase using tree-sitter AST queries, generates code modifications, runs CI test suites, and opens a clean pull request with automated unit tests.

## Capabilities

- ✅ Triggered natively from GitHub issues and pull request comments
- ✅ Repository-wide semantic code search using AST chunking
- ✅ Multi-turn PR iteration via pull request comment instructions
- ✅ Continuous integration linting and unit test evaluation
- ✅ Automated branch and PR lifecycle management

## Use Cases

- **Triage & Fix Small Bugs**: Turn clearly described GitHub issues into tested pull requests.
- **Refactoring & Documentation**: Generate docstrings, type annotations, and unit tests automatically.
- **Dependency Upgrades**: Modernize deprecated library methods across repositories.
