---
name: Sourcegraph Cody
slug: cody
category: Coding
description: Enterprise AI coding agent with deep codebase graph intelligence and multi-repo context.
creator: Sourcegraph
frameworks:
  - Enterprise Code Graph Agent
technologies:
  - TypeScript
  - Go
  - Sourcegraph Code Graph
  - LLMs
tags:
  - coding
  - enterprise
  - sourcegraph
  - code-graph
status: active
openSource: true
website: https://sourcegraph.com/cody
github: https://github.com/sourcegraph/cody
documentation: https://sourcegraph.com/docs/cody
featured: true
---

# Sourcegraph Cody

> Enterprise AI coding agent with deep codebase graph intelligence and multi-repo context.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Coding |
| **Creator / Org** | Sourcegraph |
| **Primary Language** | TypeScript |
| **Framework** | Enterprise Code Graph Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `cody` |

## Executive Overview & Architecture

**Sourcegraph Cody** is an enterprise-grade AI coding assistant developed by Sourcegraph that leverages Sourcegraph's massive **Code Graph** search technology. While standard AI assistants are limited to files currently open in your editor, Cody searches and indexes your entire organization's multi-repository codebase to provide deeply contextual answers, code completions, and automated edits.

Cody's superpower is its integration with **Sourcegraph's Code Graph**. Using precise AST search, semantic embeddings, and cross-repository symbol indexing, Cody can find how specific internal APIs, microservice endpoints, or utility functions are used across thousands of enterprise repositories.

Cody supports VS Code, JetBrains IDEs, Neovim, and web interfaces. It features multi-model flexibility (Anthropic Claude 3.7 Sonnet, OpenAI GPT-4o, Google Gemini 2.0, DeepSeek R1), strict enterprise zero-data-retention security guarantees, custom prompt commands, and automated code generation that adheres to enterprise architectural standards.

## Core Architectural Pillars

- **Sourcegraph Multi-Repo Code Graph** (`Code Graph`): Indexes and searches across thousands of enterprise repositories to provide deep architectural context beyond local files.
- **Cross-IDE Enterprise Engine** (`Cross-IDE`): Unified assistant supporting VS Code, JetBrains (IntelliJ, PyCharm, WebStorm), Neovim, and web interfaces.
- **Enterprise Security & Zero Data Retention** (`Security`): Strict SOC-2 compliance, zero-data-retention agreements with LLM providers, and granular repository access controls.
- **Multi-Model Frontier Routing** (`Model Routing`): Switch between Claude 3.7 Sonnet, GPT-4o, Gemini 2.0, and self-hosted models per task.

## 5-Stage Execution Lifecycle

1. **Query Submission & Context Extraction** [`Search`]: Developer submits a prompt; Cody queries Sourcegraph's Code Graph for relevant symbols across repos.
2. **Context Ranking & Reranking** [`Ranking`]: Reranks retrieved code snippets based on proximity, symbol references, and relevance.
3. **LLM Generation** [`Generation`]: Streams code generation or answers from the selected enterprise model.
4. **Inline Diff Preview** [`Preview`]: Renders proposals directly in the editor buffer with visual diff comparison.
5. **Application & Logging** [`Delivery`]: Developer applies changes; audit metrics are logged to the enterprise telemetry dashboard.

## Key Capabilities

- **Multi-Repository Context Retrieval** (`Code Search`): Finds how internal APIs and services are implemented across all company repositories.
- **Intelligent Multi-Line Autocomplete** (`Autocomplete`): Low-latency inline completions informed by your organization's coding conventions.
- **Custom Enterprise Commands** (`Custom Commands`): Create shared team commands for unit testing, documentation, and security reviews.
- **High-Context Sidebar Chat** (`Chat`): Ask complex architectural questions about microservice architectures and legacy codebases.
- **Unit Test Generation** (`Testing`): Generates comprehensive test suites matching company testing frameworks and mock patterns.
- **Codebase Smells & Security Audits** (`Auditing`): Audits code for vulnerabilities, outdated dependencies, and performance bottlenecks.

## Integration & Deployment Topology

Cody is installed as an extension for VS Code, JetBrains IDEs, and Neovim. It connects to Sourcegraph.com (for individuals/open-source) or private Sourcegraph Enterprise instances.

It supports Claude 3.7 Sonnet, GPT-4o, Gemini 2.0, and private self-hosted LLMs via AWS Bedrock and Azure OpenAI.

## Production Use Cases

- **Large-Scale Enterprise Codebase Navigation** (`Onboarding`): Help newly hired engineers navigate massive, distributed microservice architectures in seconds.
- **Internal API & SDK Implementation** (`Integration`): Generate boilerplate client code for internal microservices using real usage examples from other repos.
- **Legacy Code Explanation & Modernization** (`Modernization`): Explain complex, undocumented legacy systems and modernize deprecated function calls.
- **Standardized Unit Test Authoring** (`Testing`): Generate unit tests matching company-specific mocking libraries and assertion styles.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://sourcegraph.com/cody](https://sourcegraph.com/cody) |
| 📦 GitHub | [https://github.com/sourcegraph/cody](https://github.com/sourcegraph/cody) |
| 📚 Documentation | [https://sourcegraph.com/docs/cody](https://sourcegraph.com/docs/cody) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
