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

## Overview

SRE-GPT is an open-source Site Reliability Engineering copilot designed to accelerate mean time to resolution (MTTR). By ingesting Prometheus metrics, OpenTelemetry distributed traces, and Loki/Elastic log streams, SRE-GPT correlates anomalous spikes with recent git deployments, identifies the underlying service bottleneck, and suggests remediation runbooks.

## Capabilities

- ✅ Automated PromQL metric query generation and spike correlation
- ✅ Distributed trace root-cause path analysis across microservices
- ✅ Log pattern clustering isolating error stack traces from healthy noise
- ✅ Deployment diff cross-referencing linking latency spikes to recent commits
- ✅ Runbook suggestion and shell remediation command synthesis

## Use Cases

- **Autonomous Production Alert Diagnosis**: Pinpoint the microservice causing upstream HTTP 502/504 cascades.
- **Log Anomaly Clustering**: Identify novel error signatures appearing after canary deployments.
- **Automated Runbook Execution**: Execute safe diagnostic scripts and health checks automatically during alerts.
