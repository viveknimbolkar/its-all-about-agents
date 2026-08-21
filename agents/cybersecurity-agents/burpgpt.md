---
name: BurpGPT
slug: burpgpt
category: Cybersecurity
description: AI-powered Burp Suite extension for enhanced web application security testing.
creator: Alexandre Teyar
frameworks:
  - Burp Suite
technologies:
  - Java
  - Python
  - OpenAI
tags:
  - cybersecurity
  - web-security
  - burp-suite
  - scanning
status: active
openSource: true
github: https://github.com/aress31/burpgpt
featured: false
---

# BurpGPT

> AI-powered Burp Suite extension for enhanced web application security testing.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Alexandre Teyar |
| **Primary Language** | Java |
| **Framework** | Burp Suite |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Web GUI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `burpgpt` |

## Executive Overview & Architecture

**BurpGPT** is an open-source Burp Suite extension that integrates foundation models into web application security testing. BurpGPT intercepts HTTP traffic passing through Burp Suite proxy, analyzes request/response pairs with custom security prompts, and identifies bespoke vulnerabilities, authentication flaws, and business logic bugs.

## Core Architectural Pillars

- **Burp Suite Proxy Integration** (`Burp Extension`): Native Java extension that intercepts live HTTP requests/responses passing through Burp Suite.
- **Customizable Security Prompt Engine** (`Prompt Engine`): Allows security analysts to tailor vulnerability analysis prompts for specific application domains.
- **Business Logic Bug Detection** (`Logic Bugs`): Identifies complex business logic flaws and authorization bypasses that automated scanners miss.
- **Open Source (GPL-3.0)** (`Open Source`): Community-driven Burp Suite AI extension on GitHub.

## 5-Stage Execution Lifecycle

1. **HTTP Request Interception** [`Intercept`]: Burp Suite intercepts HTTP request/response pair from browser.
2. **Scope & Traffic Filtering** [`Filtering`]: BurpGPT checks if endpoint is in-scope and contains dynamic content.
3. **Security Prompt Formatting** [`Prompting`]: Wraps HTTP headers, parameters, and response body into security analysis prompt.
4. **LLM Vulnerability Inference** [`Inference`]: AI analyzes traffic for IDOR, injection, and business logic flaws.
5. **Burp Issue Generation** [`Delivery`]: Creates a new issue entry in Burp Suite with vulnerability description and remediation.

## Key Capabilities

- **Real-Time Traffic Vulnerability Analysis** (`Traffic Analysis`): Analyzes intercepted web traffic in real time as security testers browse target applications.
- **Business Logic Flaw Detection** (`Logic Flaws`): Detects multi-step authorization flaws and price manipulation vulnerabilities.
- **Custom System Prompts** (`Custom Prompts`): Configure specialized prompts to focus on IDOR, SSRF, JWT vulnerabilities, or API misconfigurations.
- **Burp Issue Dashboard Reporting** (`Burp Issues`): Inserts findings directly into Burp Suite's standard Target Issue dashboard.
- **Multi-Model Support** (`Models`): Connects with OpenAI GPT-4o and custom API proxies.
- **Selective Endpoint Filtering** (`Filtering`): Configure scope rules to analyze only in-scope endpoints and ignore static assets.

## Integration & Deployment Topology

BurpGPT installs as a Java extension (.jar) in Burp Suite Professional or Community edition. It connects with OpenAI API keys.

## Production Use Cases

- **Web Application Penetration Testing** (`Pentesting`): Augment human penetration testers with real-time AI analysis of intercepted traffic.
- **API Security & IDOR Auditing** (`API Security`): Identify broken object level authorization (BOLA) and parameter tampering in REST APIs.
- **Business Logic Bug Bounty Hunting** (`Bug Bounty`): Find elusive business logic flaws in bug bounty targets that standard scanners overlook.
- **Security Code & Header Review** (`Header Audit`): Audit server responses for missing security headers, information leaks, and CORS misconfigurations.

## Links & Resources

| Resource | Link |
|----------|------|
| 📦 GitHub | [https://github.com/aress31/burpgpt](https://github.com/aress31/burpgpt) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
