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

## Overview

RunReveal AI is an open-source security data and log intelligence platform built on top of ClickHouse. It ingests high-volume cloud security telemetry (AWS CloudTrail, GitHub Audit, Okta, Google Workspace), provides autonomous SQL query assistance for threat hunters, and detects credential abuse and suspicious API access in real time.

## Capabilities

- ✅ High-speed log ingestion and real-time SQL analysis powered by ClickHouse
- ✅ Autonomous SQL query generation for security incident investigations
- ✅ Automated threat detection rules for AWS CloudTrail, Okta, and GitHub events
- ✅ Interactive alert correlation and user identity timeline mapping
- ✅ Open-source core with self-hosted Docker and Kubernetes deployment options

## Use Cases

- **Compromised Credential Investigation**: Trace all API actions performed by suspicious AWS IAM roles in seconds.
- **GitHub & Okta Audit Analysis**: Detect suspicious off-hours repository downloads or MFA fatigue attacks.
- **Cost-Effective SIEM Alternative**: Store and query terabytes of security telemetry with high compression ratios.
