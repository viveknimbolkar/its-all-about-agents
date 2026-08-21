---
name: Promptfoo
slug: promptfoo
category: Cybersecurity
description: Open-source CLI and library for LLM red teaming, prompt injection testing, and vulnerability evaluation.
creator: Promptfoo Team
frameworks:
  - LLM Red Teaming & Eval Framework
technologies:
  - TypeScript
  - Node.js
  - Red Teaming Probes
  - Multi-LLM
tags:
  - cybersecurity
  - red-teaming
  - prompt-injection
  - evals
  - open-source
status: active
openSource: true
website: https://www.promptfoo.dev
github: https://github.com/promptfoo/promptfoo
documentation: https://www.promptfoo.dev/docs/intro/
featured: true
---

# Promptfoo

> Open-source CLI and library for LLM red teaming, prompt injection testing, and vulnerability evaluation.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Promptfoo Team |
| **Primary Language** | TypeScript |
| **Framework** | LLM Red Teaming & Eval Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `promptfoo` |

## Executive Overview & Architecture

**Promptfoo** is a leading open-source CLI and library for testing, evaluating, and red-teaming LLM applications and security guardrails with over 5,500 GitHub stars. Promptfoo enables developers to test prompt quality, benchmark model latency/cost, and scan for cybersecurity vulnerabilities (OWASP Top 10 for LLMs) in automated CI/CD pipelines.

## Core Architectural Pillars

- **Declarative YAML Test Suite** (`YAML Core`): Define test matrices (prompts, providers, variables, assertions) in clean, version-controlled YAML files.
- **Automated Red-Teaming Engine** (`Red-Teaming`): Generates thousands of adversarial attack inputs (jailbreaks, SQLi, SSRF, PII leaks) against your agent.
- **Deterministic & LLM-as-a-Judge Assertions** (`Assertions`): Evaluate responses using exact match, regex, cosine similarity, Python scripts, and model judges.
- **Open Source (MIT)** (`Open Source`): Over 5,500 GitHub stars and widely adopted across Silicon Valley engineering teams.

## 5-Stage Execution Lifecycle

1. **Test Configuration (`promptfooconfig.yaml`)** [`Config`]: Define prompt templates, model providers, and assertion criteria.
2. **Test Execution (`promptfoo eval`)** [`Execution`]: Executes test matrix across configured providers in parallel.
3. **Assertion Evaluation** [`Evaluation`]: Evaluates pass/fail metrics using regex, similarity, and model judges.
4. **Red-Team Vulnerability Scan** [`Red-Team`]: Generates adversarial jailbreak payloads to probe application defenses.
5. **CLI & Web Report Delivery** [`Delivery`]: Outputs summary table in terminal and opens interactive web evaluation viewer.

## Key Capabilities

- **Automated LLM Red-Teaming** (`Red-Teaming`): Scan applications for OWASP Top 10 for LLMs vulnerabilities in under 5 minutes.
- **Multi-Model Benchmarking** (`Benchmarking`): Compare accuracy, latency, and cost across OpenAI, Claude, Gemini, Groq, and Ollama.
- **CI/CD Security Gating** (`CI/CD`): Fail pull requests in GitHub Actions if prompt evaluations or security assertions fail.
- **Interactive Visual Web Viewer** (`Web Viewer`): Explore evaluation results and side-by-side model outputs in a web UI: `promptfoo view`.
- **RAG & Agent Evaluation** (`RAG Testing`): Test retrieval fidelity, context relevance, and tool calling accuracy.
- **Zero Data Logging** (`Privacy`): Runs 100% locally on your machine with direct-to-provider API calls.

## Integration & Deployment Topology

Promptfoo installs via npm (`npm install -g promptfoo`) or npx (`npx promptfoo eval`). It connects with all major LLMs and GitHub Actions.

## Production Use Cases

- **Continuous LLM Application CI/CD Testing** (`CI/CD`): Run automated evaluation suites on every git push to ensure prompts do not regress in quality.
- **OWASP Top 10 LLM Security Scanning** (`Security`): Scan customer-facing chatbots for prompt injection and data exfiltration vulnerabilities.
- **Model Cost & Latency Optimization** (`FinOps`): Benchmark whether a cheaper model (e.g. Claude 3.5 Haiku) can replace GPT-4o on your prompts.
- **RAG Groundedness & Hallucination Testing** (`RAG Testing`): Assert that generated answers only contain facts present in retrieved context.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.promptfoo.dev](https://www.promptfoo.dev) |
| 📦 GitHub | [https://github.com/promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) |
| 📚 Documentation | [https://www.promptfoo.dev/docs/intro/](https://www.promptfoo.dev/docs/intro/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
