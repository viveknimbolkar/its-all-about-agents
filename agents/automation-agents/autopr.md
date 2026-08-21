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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Automation |
| **Creator / Org** | IRGit |
| **Primary Language** | Python |
| **Framework** | GitHub Actions Agent Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `autopr` |

## Executive Overview & Architecture

**AutoPR** is an open-source GitHub Action AI agent that automatically creates pull requests directly from GitHub issues. When an issue is opened or assigned, AutoPR reads the description, searches the repository, writes the necessary code patches, and submits a ready-to-review Pull Request.

## Core Architectural Pillars

- **GitHub Actions Native Integration** (`GitHub Actions`): Runs entirely within standard GitHub Action runner environments without external servers.
- **Multi-Step Code Planning Engine** (`Planning`): Breaks issue requirements into atomic file modification steps with linter validation.
- **Custom Prompt Workflows** (`Workflows`): Configurable workflow YAML files allowing teams to customize code generation prompts.
- **Automated PR Description & Summary** (`PR Summary`): Generates clear, structured pull request descriptions summarizing all code changes.

## 5-Stage Execution Lifecycle

1. **Issue Trigger** [`Trigger`]: GitHub issue is created or labeled with `autopr`.
2. **Repository Discovery** [`Discovery`]: AutoPR action checks out code and indexes relevant source files.
3. **Patch Generation** [`Coding`]: LLM plans and writes code modifications for targeted files.
4. **Linter Validation** [`Linting`]: Runs project linters and formats code.
5. **Pull Request Creation** [`PR Delivery`]: Pushes git branch and opens a GitHub Pull Request.

## Key Capabilities

- **Issue-to-PR Automation** (`Automation`): Automatically turns GitHub issues into working pull requests.
- **GitHub Action Triggers** (`Triggers`): Triggers on issue creation, label assignment, or manual workflow dispatch.
- **Custom Workflow Configuration** (`Customization`): Customize generation prompts and coding rules in `.github/workflows/autopr.yml`.
- **Multi-Language Support** (`Multi-Language`): Works across Python, JavaScript, TypeScript, Go, and Rust repositories.
- **Test & Linter Checks** (`Quality`): Runs local test and linter commands before opening pull requests.
- **Open Source (Apache 2.0)** (`Open Source`): Self-hostable within your own GitHub organization.

## Integration & Deployment Topology

AutoPR is deployed as a GitHub Action (`uses: irgolic/AutoPR@v1`). It configures with an OpenAI or Anthropic API key stored in GitHub Secrets.

## Production Use Cases

- **Automated Bug Triage** (`Bug Fixing`): Turn incoming bug tickets into draft PRs automatically.
- **Documentation Updates** (`Documentation`): Update READMEs and docs files when documentation issues are opened.
- **Boilerplate Implementation** (`Feature Scaffolding`): Generate boilerplate endpoints and models from feature request issues.
- **Dependency Upgrades** (`Maintenance`): Automate library upgrades across repositories.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://autopr.com](https://autopr.com) |
| 📦 GitHub | [https://github.com/irgolic/AutoPR](https://github.com/irgolic/AutoPR) |
| 📚 Documentation | [https://docs.autopr.com](https://docs.autopr.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
