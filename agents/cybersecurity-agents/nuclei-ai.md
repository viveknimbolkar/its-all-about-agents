---
name: Nuclei AI
slug: nuclei-ai
category: Cybersecurity
description: Fast and customizable vulnerability scanner agent powered by community YAML templates.
creator: ProjectDiscovery
frameworks:
  - Template-Based Security Scanner
technologies:
  - Go
  - YAML
  - HTTP / TCP
  - Threat Intelligence
tags:
  - cybersecurity
  - vulnerability-scanner
  - projectdiscovery
  - bug-bounty
status: active
openSource: true
website: https://projectdiscovery.io
github: https://github.com/projectdiscovery/nuclei
documentation: https://docs.projectdiscovery.io/tools/nuclei/
featured: true
---

# Nuclei AI

> Fast and customizable vulnerability scanner agent powered by community YAML templates.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | ProjectDiscovery |
| **Primary Language** | Go |
| **Framework** | Template-Based Security Scanner |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `nuclei-ai` |

## Executive Overview & Architecture

**Nuclei AI** is an intelligent extension of ProjectDiscovery's renowned open-source vulnerability scanner **Nuclei** (with over 19,000 GitHub stars). Nuclei AI uses machine learning and language models to assist security researchers in synthesizing YAML vulnerability templates, clustering scan results, and diagnosing complex zero-day CVEs.

## Core Architectural Pillars

- **YAML-Based Vulnerability Template Core** (`YAML Core`): Executes thousands of community-curated vulnerability templates across HTTP, DNS, TCP, and SSL protocols.
- **AI Template Synthesis Engine** (`AI Synthesis`): Translates security advisory write-ups and CVE descriptions into valid, executable Nuclei YAML templates.
- **Massive Asynchronous Network Engine** (`Performance`): Scans thousands of hosts per minute with high-performance Go asynchronous networking.
- **Open Source (MIT)** (`Open Source`): Over 19,000 GitHub stars and the global standard for vulnerability scanning.

## 5-Stage Execution Lifecycle

1. **Target & Template Selection** [`Config`]: Select target domains and configure Nuclei template categories.
2. **Asynchronous Packet Dispatch** [`Scanning`]: Nuclei dispatches high-speed asynchronous requests across target hosts.
3. **Matcher & Extractor Evaluation** [`Matching`]: Evaluates regex matchers, status codes, and response bodies.
4. **AI Finding Triage & Verification** [`Verification`]: AI evaluates matched responses to filter out benign anomalies and confirm true positives.
5. **JSON & Markdown Report Delivery** [`Delivery`]: Outputs structured vulnerability report with reproduction steps.

## Key Capabilities

- **Automated CVE Template Generation** (`Template Gen`): Convert CVE proof-of-concepts into standardized Nuclei YAML templates in seconds.
- **High-Speed Asynchronous Scanning** (`Speed`): Scan thousands of web assets across entire organization IP ranges rapidly.
- **Protocol-Agnostic Coverage** (`Protocols`): Scan HTTP, DNS, TCP, SSL, WebSocket, and Headless Browser attack vectors.
- **Automated Scan Result Triage** (`Triage`): AI clusters and ranks scan findings to eliminate false positives.
- **Extensible Community Template Hub** (`Templates`): Access over 7,000 community-contributed vulnerability templates.
- **CI/CD & Cloud Pipeline Integration** (`CI/CD`): Run automated vulnerability scans in GitHub Actions and DevSecOps pipelines.

## Integration & Deployment Topology

Nuclei installs via Homebrew (`brew install nuclei`), Go (`go install`), or binary. It integrates with GitHub Actions, Jira, and Slack.

## Production Use Cases

- **Attack Surface Management (ASM)** (`ASM`): Continuously scan enterprise public-facing web infrastructure for newly released CVEs.
- **Rapid Zero-Day CVE Response** (`Zero-Day`): Generate and deploy a Nuclei template within minutes of a zero-day vulnerability announcement.
- **Bug Bounty Asset Reconnaissance** (`Bug Bounty`): Scan bug bounty program scopes for known misconfigurations and exposed panels.
- **DevSecOps Pre-Production Scanning** (`DevSecOps`): Scan staging environments before promoting code changes to production.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://projectdiscovery.io](https://projectdiscovery.io) |
| 📦 GitHub | [https://github.com/projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei) |
| 📚 Documentation | [https://docs.projectdiscovery.io/tools/nuclei/](https://docs.projectdiscovery.io/tools/nuclei/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
