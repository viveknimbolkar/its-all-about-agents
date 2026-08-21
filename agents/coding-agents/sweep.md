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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Sweep AI |
| **Primary Language** | Python |
| **Framework** | GitHub Workflow Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `sweep` |

## Executive Overview & Architecture

**Sweep** is an open-source AI junior developer agent that converts GitHub issues directly into tested pull requests. Rather than functioning as an in-IDE assistant, Sweep acts as an autonomous team member in your GitHub workflow: when you create a bug ticket or feature request on GitHub, Sweep reads the description, searches your codebase, plans the implementation, writes the code, and submits a ready-to-merge Pull Request.

Sweep uses vector search and AST analysis to locate relevant files across your repository. It writes unit tests, formats code according to your repository's linter configuration, and responds to review comments by updating its pull request in real time.

## Core Architectural Pillars

- **GitHub-Native Webhook Architecture** (`GitHub Native`): Listens to GitHub issue creation and PR comment webhooks to trigger autonomous coding workflows.
- **Semantic Codebase Vector Search** (`Vector Search`): Indexes your repository using vector embeddings to find relevant files, symbols, and dependencies.
- **Rule-Based Code Formatting & Linters** (`Rules Engine`): Adheres to project rules (configured in `sweep.yaml`) and runs formatters to match team standards.
- **Interactive PR Review Response** (`Interactive PR`): Maintainers can comment on Sweep's PRs; Sweep reads the feedback and pushes new commits automatically.

## 5-Stage Execution Lifecycle

1. **Issue Created on GitHub** [`Issue`]: A user creates a GitHub issue describing a bug or feature and tags Sweep.
2. **Vector Search & Scoping** [`Search`]: Sweep searches the repository for relevant files and functions matching the issue.
3. **Implementation Planning** [`Planning`]: Creates an atomic step-by-step development plan.
4. **Code Writing & Linting** [`Coding`]: Writes code modifications, generates tests, and runs formatting checks.
5. **Pull Request Created** [`PR Delivery`]: Opens a GitHub Pull Request with a clear description and test checklist.

## Key Capabilities

- **Issue-to-PR Automation** (`PR Automation`): Turns GitHub issue descriptions into working, tested Pull Requests automatically.
- **Interactive Review Iteration** (`Review`): Comment on any line of Sweep's PR to have Sweep update the code and push fixes.
- **Custom Rules Configuration (sweep.yaml)** (`Governance`): Define custom repository guidelines, linting commands, and forbidden libraries.
- **Unit Test Generation** (`Testing`): Writes unit test cases to verify that bug fixes resolve the issue without regressions.
- **Fast Turnaround Time** (`Speed`): Generates draft PRs in 2-3 minutes, accelerating routine maintenance backlogs.
- **Open Source & Self-Hostable** (`Open Source`): MIT-licensed platform deployable as a private GitHub App.

## Integration & Deployment Topology

Sweep installs with one click as a GitHub App from `github.com/apps/sweep-ai`. Configuration is managed via `sweep.yaml` in the repository root.

## Production Use Cases

- **Small Feature Implementations** (`Features`): Implement routine feature requests (new API routes, UI components) directly from GitHub issues.
- **Automated Bug Triage & Fixing** (`Bug Triage`): Turn bug reports into working PRs with reproducible unit tests in minutes.
- **Documentation Updates** (`Docs`): Keep documentation and code comments up to date by assigning tickets to Sweep.
- **Library Version Bumps** (`Maintenance`): Upgrade dependencies and fix breaking API changes across your repository.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://sweep.dev](https://sweep.dev) |
| 📦 GitHub | [https://github.com/sweepai/sweep](https://github.com/sweepai/sweep) |
| 📚 Documentation | [https://docs.sweep.dev](https://docs.sweep.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
