---
name: SRE-GPT
slug: sre-gpt
category: DevOps
description: Autonomous Site Reliability Engineering copilot that diagnoses Prometheus, OpenTelemetry, and log anomalies in real time.
creator: SRE Labs
frameworks:
  - Observability Diagnosis Agent
technologies:
  - Python
  - Prometheus
  - OpenTelemetry
  - Grafana / Loki
tags:
  - devops
  - sre
  - observability
  - prometheus
  - logs
status: active
openSource: true
website: https://github.com/cloud-native-toolkit/sre-gpt
github: https://github.com/cloud-native-toolkit/sre-gpt
documentation: https://github.com/cloud-native-toolkit/sre-gpt#readme
featured: false
---

# SRE-GPT

> Autonomous Site Reliability Engineering copilot that diagnoses Prometheus, OpenTelemetry, and log anomalies in real time.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | SRE Labs |
| **Primary Language** | Python |
| **Framework** | Observability Diagnosis Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `sre-gpt` |

## Executive Overview & Architecture

**SRE-GPT** is an autonomous AI Site Reliability Engineer agent designed for proactive system health monitoring, automated root cause analysis, distributed log correlation, and incident remediation across Kubernetes and microservice architectures.

## Core Architectural Pillars

- **Distributed Telemetry Correlation Engine** (`Telemetry Core`): Correlates metrics, logs, and OpenTelemetry distributed traces across microservices.
- **Automated Root Cause Diagnosis** (`Root Cause`): Traces error cascades back to the originating faulty microservice or database.
- **Safe Self-Healing Remediation** (`Self-Healing`): Executes verified remediation playbooks (pod restarts, scale-ups, traffic rerouting) safely.
- **Open Source (Apache 2.0)** (`Open Source`): Open-source autonomous SRE framework.

## 5-Stage Execution Lifecycle

1. **Alert Ingestion** [`Alert`]: Receives Prometheus/Datadog webhook alert on service latency spike.
2. **Telemetry Gathering** [`Telemetry`]: Queries Prometheus metrics, Loki logs, and Tempo distributed traces.
3. **Root Cause Diagnosis** [`Diagnosis`]: LLM analyzes error cascade and identifies origin fault.
4. **Remediation Proposal** [`Remediation`]: Proposes targeted remediation action (e.g. scale deployment to 10 pods).
5. **Execution & Slack Update** [`Delivery`]: Executes fix upon confirmation and posts incident report to Slack.

## Key Capabilities

- **Automated Root Cause Analysis** (`Root Cause`): Pinpoint the exact microservice causing downstream latency spikes and 500 errors.
- **Distributed Trace Analysis** (`Traces`): Analyzes OpenTelemetry traces to identify slow database queries and network bottlenecks.
- **Autonomous Safe Playbook Execution** (`Playbooks`): Executes safe automated remediation steps with operator approval guardrails.
- **Prometheus & Grafana Integration** (`Prometheus`): Ingests Prometheus alertmanager webhooks and Grafana metrics.
- **Multi-Model Support** (`Models`): Connects with OpenAI GPT-4o, Claude, and local models.
- **Post-Mortem Timeline Synthesis** (`Timelines`): Generates chronological incident timelines for engineering retrospectives.

## Integration & Deployment Topology

SRE-GPT deploys via Docker or Kubernetes. It connects with Prometheus, Grafana, OpenTelemetry, and Slack.

## Production Use Cases

- **Automated Microservice Outage Triage** (`Incident Triage`): Trace 500 error cascades across 50 microservices to identify the root cause service in seconds.
- **On-Call SRE Assistant** (`On-Call`): Help on-call engineers troubleshoot unfamiliar systems during 2 AM pages.
- **Automated Remediation of Known Issues** (`Self-Healing`): Safely execute self-healing playbooks for known memory leaks and disk bloat.
- **Post-Mortem & SLO Reporting** (`SLO`): Track SLO burn rates and compile automated retrospective documents.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/cloud-native-toolkit/sre-gpt](https://github.com/cloud-native-toolkit/sre-gpt) |
| 📦 GitHub | [https://github.com/cloud-native-toolkit/sre-gpt](https://github.com/cloud-native-toolkit/sre-gpt) |
| 📚 Documentation | [https://github.com/cloud-native-toolkit/sre-gpt#readme](https://github.com/cloud-native-toolkit/sre-gpt#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
