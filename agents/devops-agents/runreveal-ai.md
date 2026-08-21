---
name: RunReveal AI
slug: runreveal-ai
category: DevOps
description: Security log intelligence and threat detection agent that correlates cloud logs and automates SIEM investigations.
creator: RunReveal Inc.
frameworks:
  - Security Log Analysis Agent
technologies:
  - Go
  - ClickHouse
  - CloudTrail / Okta Logs
  - SQL Analytics
tags:
  - devops
  - security-logs
  - siem
  - clickhouse
  - cloudtrail
status: active
openSource: true
website: https://runreveal.com
github: https://github.com/runreveal/runreveal
documentation: https://docs.runreveal.com
featured: false
---

# RunReveal AI

> Security log intelligence and threat detection agent that correlates cloud logs and automates SIEM investigations.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | RunReveal Inc. |
| **Primary Language** | Go |
| **Framework** | Security Log Analysis Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | Terminal CLI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `runreveal-ai` |

## Executive Overview & Architecture

**RunReveal AI** is a modern security data platform and SIEM (Security Information and Event Management) agent built on ClickHouse. RunReveal AI ingests terabytes of cloud logs (AWS CloudTrail, GitHub audit logs, Okta, Kubernetes), detects security anomalies, and investigates security alerts using conversational natural language.

## Core Architectural Pillars

- **ClickHouse-Powered Security Data Lake** (`ClickHouse`): Ultra-fast columnar data warehouse capable of querying billions of log events in milliseconds.
- **Conversational Security Investigation** (`AI Analyst`): Investigate security alerts in plain English without writing complex SQL or regex queries.
- **Multi-Source Security Log Connectors** (`Log Ingestion`): Native ingestion for AWS CloudTrail, GitHub, Okta, Google Workspace, and Duo.
- **Automated Threat Detection Rules** (`Detections`): Pre-built detection rules mapped to the MITRE ATT&CK security matrix.

## 5-Stage Execution Lifecycle

1. **Log Stream Ingestion** [`Ingestion`]: Ingests real-time logs from AWS, GitHub, Okta, and Kubernetes into ClickHouse.
2. **Automated Detection Trigger** [`Detection`]: Detection rule flags suspicious behavior (e.g. unexpected IAM policy change).
3. **AI Incident Investigation** [`Investigation`]: Agent queries historical logs to map user actions, IP addresses, and blast radius.
4. **Summary & Timeline Synthesis** [`Synthesis`]: Synthesizes plain English investigation summary with evidence logs.
5. **Alert Delivery** [`Delivery`]: Sends formatted security alert to Slack channel with investigation report.

## Key Capabilities

- **Natural Language Security Search** (`Investigation`): Ask questions like 'Show all logins from non-US IPs in Okta last night' and get instant results.
- **Billion-Event Sub-Second Queries** (`Speed`): Query massive cloud log archives in milliseconds using ClickHouse backend.
- **Automated Incident Summaries** (`Summaries`): Generates one-paragraph incident summaries explaining the scope of compromised accounts.
- **MITRE ATT&CK Mapped Detections** (`MITRE`): Detect privilege escalation, lateral movement, and data exfiltration techniques.
- **Slack & PagerDuty Alerts** (`Alerts`): Dispatches high-fidelity alerts to security teams with full context.
- **Cost-Effective SIEM Alternative** (`Cost Savings`): Up to 90% cheaper than traditional legacy enterprise SIEM platforms.

## Integration & Deployment Topology

RunReveal is accessible via web platform at `runreveal.com` and API. It connects with AWS CloudTrail, Okta, GitHub, and Slack.

## Production Use Cases

- **Cloud Account Compromise Investigation** (`Investigation`): Trace actions of compromised AWS IAM credentials across CloudTrail in seconds.
- **GitHub Organization Security Auditing** (`Auditing`): Detect unexpected repository permission changes, secret additions, and rogue SSH keys.
- **Okta & Identity Access Monitoring** (`Identity`): Monitor impossible travel logins and suspicious multi-factor authentication fatigue attacks.
- **Modern Cost-Effective SIEM Migration** (`SIEM`): Replace expensive legacy SIEM solutions with a modern, high-speed ClickHouse data lake.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://runreveal.com](https://runreveal.com) |
| 📦 GitHub | [https://github.com/runreveal/runreveal](https://github.com/runreveal/runreveal) |
| 📚 Documentation | [https://docs.runreveal.com](https://docs.runreveal.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
