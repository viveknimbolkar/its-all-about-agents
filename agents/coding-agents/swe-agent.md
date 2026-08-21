---
name: SWE-Agent
slug: swe-agent
category: Coding
description: Autonomous software engineering agent that can resolve real GitHub issues by editing codebases.
creator: Princeton NLP Group
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
  - Docker
tags:
  - coding
  - software-engineering
  - github-issues
  - autonomous
status: active
openSource: true
website: https://swe-agent.com
github: https://github.com/princeton-nlp/SWE-agent
documentation: https://swe-agent.com/docs
featured: true
---

# SWE-Agent

> Autonomous software engineering agent that can resolve real GitHub issues by editing codebases.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Princeton NLP Group |
| **Primary Language** | Python |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `swe-agent` |

## Executive Overview & Architecture

**SWE-Agent** is an autonomous software engineering research agent built by Princeton University NLP that resolves real GitHub issues and pull requests directly in standard software repositories. Developed alongside the SWE-bench benchmark, SWE-Agent proved that language models equipped with specialized interfaces can autonomously solve complex software engineering bugs that previously challenged senior human engineers.

The defining breakthrough of SWE-Agent is the **Agent-Computer Interface (ACI)**. The Princeton researchers discovered that giving language models standard, unrestricted bash shells often leads to catastrophic hallucinations, infinite loops, and token overflow. The ACI solves this by providing curated, high-signal tools tailored specifically for LLMs: a syntax-aware file viewer with line-number paging, localized text editors, precise grep utilities, and directory navigation helpers.

SWE-Agent operates inside sandboxed Docker containers. When assigned an issue, it initializes the project environment, clones the repository, navigates through candidate files, writes reproduction test cases, applies targeted code patches, and validates that existing test suites continue to pass without regressions.

SWE-Agent set groundbreaking benchmark records on SWE-bench (solving over 12% to 30%+ of real-world issues from repositories like Django, SymPy, Flask, and Scikit-learn). It serves as both a powerful open-source developer tool and the standard academic baseline for autonomous software engineering research.

## Core Architectural Pillars

- **Agent-Computer Interface (ACI)** (`ACI Design`): A custom command set engineered specifically for LLM cognition, featuring structured file viewing, line-bounded editing, and noise-filtered directory search.
- **Sandboxed Docker Execution Environment** (`Sandboxing`): Isolates the target repository and dependencies inside ephemeral Docker containers to prevent accidental host system mutations during execution.
- **Reproduction-Driven Test Validation** (`Verification`): Autonomously writes reproducible test cases from the issue description to confirm the bug before applying patches and proving fix efficacy.
- **Customizable Action History & Trajectory Logging** (`Auditability`): Logs every command, file inspection, and reasoning token into structured JSON trajectory files for complete replayability and analysis.

## 5-Stage Execution Lifecycle

1. **Container Provisioning & Environment Setup** [`Environment`]: Spins up a Docker container matching the project dependencies and checks out the target repository.
2. **Codebase Search & Root Cause Identification** [`Investigation`]: Uses ACI search commands to find relevant symbols, parse error traces, and inspect suspicious files.
3. **Reproduction Script Authoring** [`Reproduction`]: Writes an isolated script that reproduces the exact bug described in the issue.
4. **Code Patching & Test Verification** [`Resolution`]: Applies targeted code changes and runs the reproduction script and full test suite to verify the fix.
5. **Patch Export & Trajectory Finalization** [`Delivery`]: Generates a clean git patch and outputs the complete decision trajectory for maintainer review.

## Key Capabilities

- **Autonomous GitHub Issue Triage** (`Issue Solving`): Accepts GitHub issue URLs or descriptions and executes end-to-end debugging without human intervention.
- **Syntax-Aware File Navigation** (`Context Management`): Views and navigates large source files with line-indexed windows, preventing token window exhaustion.
- **Reproducible Test Case Creation** (`Testing`): Creates standalone pytest or unittest test cases to verify the presence and resolution of defects.
- **SWE-bench Benchmark Standard** (`Benchmarking`): Serves as the foundational open-source evaluation standard for measuring AI coding capabilities globally.
- **Deterministic Git Patch Generation** (`Git Integration`): Exports clean unified `.patch` files ready for direct application via `git apply` in upstream repos.
- **Configurable Model Backends** (`Extensibility`): Interfaces seamlessly with Anthropic Claude, OpenAI GPT, DeepSeek, and custom HuggingFace endpoints.

## Integration & Deployment Topology

SWE-Agent is written in Python and deployed via Docker. Users can install it locally using `pip install -e .` and execute it with `sweagent-run`.

It integrates directly with GitHub via personal access tokens, allowing it to read open repository issues, clone codebases, and create draft pull requests. SWE-Agent can be deployed in cloud batch runners (AWS ECS, GCP Batch, modal.com) to evaluate thousands of benchmark instances in parallel.

## Production Use Cases

- **Automated Open-Source Issue Triaging** (`Maintenance`): Automatically run SWE-Agent against incoming bug reports to draft working reproduction scripts and proposed fixes.
- **Enterprise Bug Backlog Reduction** (`Productivity`): Deploy batch workers over legacy defect backlogs to resolve long-standing low-priority tickets autonomously.
- **AI Model Evaluation & Benchmarking** (`Evaluation`): Evaluate new foundation models and fine-tuned coding weights against the standardized SWE-bench test suite.
- **CI/CD Auto-Repair Pipelines** (`DevOps`): Trigger SWE-Agent when nightly CI integration tests fail to suggest automated root-cause fixes.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://swe-agent.com](https://swe-agent.com) |
| 📦 GitHub | [https://github.com/princeton-nlp/SWE-agent](https://github.com/princeton-nlp/SWE-agent) |
| 📚 Documentation | [https://swe-agent.com/docs](https://swe-agent.com/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
