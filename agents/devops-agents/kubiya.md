---
name: Kubiya
slug: kubiya
category: DevOps
description: Conversational AI teammate for DevOps and Platform Engineering automating cloud workflows.
creator: Kubiya.ai
frameworks:
  - Generative DevOps Agent
technologies:
  - Python
  - Kubernetes
  - Terraform
  - AWS / GCP
  - Slack API
tags:
  - devops
  - kubernetes
  - platform-engineering
  - cloud
status: active
openSource: true
website: https://kubiya.ai
github: https://github.com/kubiya-ai/kubiya-core
documentation: https://docs.kubiya.ai
featured: true
---

# Kubiya

> Conversational AI teammate for DevOps and Platform Engineering automating cloud workflows.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | Kubiya.ai |
| **Primary Language** | Python |
| **Framework** | Generative DevOps Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `kubiya` |

## Executive Overview & Architecture

**Kubiya** is an AI agent platform for DevOps and Platform Engineering that creates conversational AI teammates capable of executing complex DevOps workflows in Slack. Kubiya agents connect to Kubernetes, Terraform, AWS, GitHub, and Jira—enabling developers to request infrastructure, deploy services, and manage permissions through conversational chat with built-in human approval guardrails.

## Core Architectural Pillars

- **Slack-Native Conversational Interface** (`Slack Native`): Developers interact with AI DevOps teammates directly in dedicated Slack and Teams channels.
- **DevOps Toolchain Integration Fabric** (`Tool Fabric`): Native execution runners for Kubernetes, Terraform, AWS, GitHub, Jira, and Datadog.
- **Human-in-the-Loop Approval Workflows** (`Approval Gate`): Requires manager or tech lead interactive button approval before executing privileged operations.
- **Role-Based Access Control & Audit Log** (`Governance`): Enforces strict RBAC and maintains full audit logs of every executed command.

## 5-Stage Execution Lifecycle

1. **Slack Request Ingestion** [`Request`]: Developer messages Kubiya agent in Slack (e.g. '@devops-bot spin up a staging Postgres DB').
2. **Intent & Permission Validation** [`Validation`]: Agent parses intent, checks user permissions, and plans required tool calls.
3. **Manager Approval Gate (if required)** [`Approval`]: Posts interactive approval card to manager Slack channel.
4. **DevOps Runner Execution** [`Execution`]: Executes Terraform/Kubernetes runner in secure container environment.
5. **Slack Confirmation & Audit Log** [`Delivery`]: Replies to developer with connection credentials and logs event to audit store.

## Key Capabilities

- **Conversational Infrastructure Provisioning** (`Self-Service`): Request ephemeral test environments or database instances in Slack with plain text.
- **Automated Kubernetes Pod & Log Triage** (`Kubernetes`): Ask agent to fetch pod logs, restart deployments, or diagnose crash loops in chat.
- **Interactive Slack Approval Gates** (`Approvals`): Senior engineers approve destructive operations with a single button click in Slack.
- **Temporary Access Management** (`JIT Access`): Grant time-bound, just-in-time access to production environments with automatic expiration.
- **Automated Incident Escalation** (`Incident`): Create Jira tickets, launch incident Slack channels, and page on-call engineers.
- **Custom Agent Tool Authoring** (`Extensibility`): Build custom company DevOps tools using Python and Bash scripts.

## Integration & Deployment Topology

Kubiya connects with Slack, Microsoft Teams, Kubernetes, Terraform, AWS, GitHub, Jira, and PagerDuty.

## Production Use Cases

- **Self-Service Developer Platform Engineering** (`Platform Eng`): Enable software developers to provision environments without waiting on DevOps tickets.
- **Just-In-Time Production Access** (`Access Control`): Grant temporary 1-hour database access with automated Slack manager approvals.
- **Rapid Incident Response & Troubleshooting** (`Incident Response`): Check logs and restart failing microservices directly from on-call Slack channels.
- **Automated CI/CD Release Triggers** (`CI/CD`): Trigger and monitor production deployments directly from team chat.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://kubiya.ai](https://kubiya.ai) |
| 📦 GitHub | [https://github.com/kubiya-ai/kubiya-core](https://github.com/kubiya-ai/kubiya-core) |
| 📚 Documentation | [https://docs.kubiya.ai](https://docs.kubiya.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
