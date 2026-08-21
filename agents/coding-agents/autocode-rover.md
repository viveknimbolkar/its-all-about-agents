---
name: AutoCodeRover
slug: autocode-rover
category: Coding
description: Autonomous program improvement and SWE-bench resolving agent developed by NUS researchers.
creator: National University of Singapore (NUS)
frameworks:
  - AST-Driven Autonomous Debugger
technologies:
  - Python
  - Tree-Sitter
  - Abstract Syntax Trees
  - PyTest
tags:
  - coding
  - swe-bench
  - research
  - debugging
  - open-source
status: active
openSource: true
website: https://autocoderover.dev
github: https://github.com/nus-apr/auto-code-rover
documentation: https://github.com/nus-apr/auto-code-rover#readme
featured: false
---

# AutoCodeRover

> Autonomous program improvement and SWE-bench resolving agent developed by NUS researchers.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | National University of Singapore (NUS) |
| **Primary Language** | Python |
| **Framework** | AST-Driven Autonomous Debugger |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `autocode-rover` |

## Executive Overview & Architecture

**AutoCodeRover** is an automated program improvement and software repair agent developed by the Automated Program Repair (APR) research group at the National University of Singapore (NUS). Designed to solve real-world GitHub issues autonomously, AutoCodeRover combines large language models with classical program analysis, Abstract Syntax Tree (AST) symbol indexing, and Spectrum-Based Fault Localization (SBFL).

Unlike purely prompt-based coding agents that guess where bugs are located, AutoCodeRover approaches software repair methodically. It leverages AST parsing to construct a symbol index (classes, methods, functions), searches the project hierarchy using targeted semantic queries, and inspects context at the method and class level rather than raw files.

When test suites or reproduction scripts are available, AutoCodeRover uses Spectrum-Based Fault Localization (SBFL) to calculate mathematical suspicion scores for code statements, guiding the LLM directly to root causes. It achieved top benchmark results on SWE-bench, proving the power of combining program analysis with LLM reasoning.

## Core Architectural Pillars

- **AST Symbol Index & Structure Search** (`AST Index`): Builds a high-level AST index of classes, methods, and functions to search codebases by semantic intent rather than raw grep.
- **Spectrum-Based Fault Localization (SBFL)** (`Fault Localization`): Analyzes test coverage matrices to calculate statistical suspicion scores, narrowing down bug locations scientifically.
- **Two-Phase Scoping & Patching Loop** (`Two-Phase`): Separates context retrieval (Phase 1: locate faulty methods) from patch generation (Phase 2: write minimal valid patches).
- **Deterministic Patch Validation** (`Validation`): Verifies generated patches against test suites to ensure zero regressions in surrounding components.

## 5-Stage Execution Lifecycle

1. **Issue Analysis & Keyword Extraction** [`Extraction`]: Analyzes issue text to extract target function names, class identifiers, and error signatures.
2. **AST Symbol Search & Scoping** [`Scoping`]: Searches the codebase symbol graph to locate relevant class and method definitions.
3. **Fault Localization (SBFL)** [`Localization`]: Runs test suites (if available) to calculate suspicion rankings for identified methods.
4. **Patch Formulation & Iteration** [`Patching`]: LLM crafts minimal patches for the localized methods and verifies syntax validity.
5. **Test Verification & Patch Export** [`Delivery`]: Runs project test suites to confirm the bug is resolved without regressions and exports `.patch` files.

## Key Capabilities

- **Autonomous GitHub Issue Repair** (`Issue Repair`): Resolves real GitHub issue descriptions by automatically navigating code and producing git patches.
- **Method-Level Context Retrieval** (`Token Efficiency`): Extracts specific method and class definitions rather than entire bloated files, maximizing token efficiency.
- **Spectrum-Based Fault Pinpointing** (`Analysis`): Identifies buggy functions using test coverage statistical analysis.
- **SWE-bench Top Performer** (`Benchmarking`): Demonstrated leading academic performance on the SWE-bench benchmark for real GitHub issues.
- **Minimal Patch Generation** (`Clean Diffs`): Produces surgical, human-readable patches that minimize unnecessary line changes.
- **Open Source Research Standard** (`Research`): Fully open-source Python research framework created by NUS Automated Program Repair lab.

## Integration & Deployment Topology

AutoCodeRover is built in Python and runs via `python -m autocoderover.run`. It executes inside Docker containers or local environments.

It integrates with GitHub for issue fetching and supports Anthropic Claude, OpenAI GPT-4o, and custom LLM endpoints.

## Production Use Cases

- **Automated Software Defect Repair** (`Bug Repair`): Point AutoCodeRover at bug tickets to automatically generate verified git patches.
- **Academic Program Repair Research** (`Research`): Evaluate novel fault localization algorithms and LLM prompting strategies on SWE-bench.
- **CI/CD Automated Patch Generation** (`DevOps`): Trigger AutoCodeRover on failing CI builds to generate candidate fixes for developer review.
- **Large-Scale Repository Maintenance** (`Maintenance`): Automate routine bug triage across enterprise open-source software portfolios.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://autocoderover.dev](https://autocoderover.dev) |
| 📦 GitHub | [https://github.com/nus-apr/auto-code-rover](https://github.com/nus-apr/auto-code-rover) |
| 📚 Documentation | [https://github.com/nus-apr/auto-code-rover#readme](https://github.com/nus-apr/auto-code-rover#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
