---
name: K8sGPT
slug: k8sgpt
category: DevOps
description: AI-powered Kubernetes diagnostics that analyzes cluster issues in plain English.
creator: K8sGPT Contributors
frameworks:
  - Custom Framework
technologies:
  - Go
  - Kubernetes
  - OpenAI
tags:
  - devops
  - kubernetes
  - diagnostics
  - cloud
status: active
openSource: true
github: https://github.com/k8sgpt-ai/k8sgpt
documentation: https://docs.k8sgpt.ai
featured: false
---

# K8sGPT

> AI-powered Kubernetes diagnostics that analyzes cluster issues in plain English.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | K8sGPT Contributors |
| **Primary Language** | Go |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `k8sgpt` |

## Executive Overview & Architecture

**K8sGPT** is an open-source CNCF (Cloud Native Computing Foundation) ecosystem tool and agent for scanning Kubernetes clusters, diagnosing runtime anomalies, and explaining complex cluster errors in simple plain English with over 6,000 GitHub stars. K8sGPT extracts deep SRE operational intelligence from Kubernetes error events, pod crash loops, ingress misconfigurations, and PVC failures.

## Core Architectural Pillars

- **Specialized Kubernetes Analyzers** (`Analyzers`): Dedicated analyzers for Pods, Deployments, StatefulSets, Ingress, Services, HPA, and PVCs.
- **AI Remediation & Explanation Engine** (`Remediation`): Translates cryptic Kubernetes error events (OOMKilled, CrashLoopBackOff) into actionable step-by-step fix commands.
- **Custom Analyzer Plugin SDK** (`Plugin SDK`): Extendable plugin system supporting Trivy (vulnerability scanning), Prometheus (alerts), and Kyverno.
- **Open Source (Apache 2.0)** (`Open Source`): CNCF Sandbox project with massive adoption across enterprise DevOps and SRE teams.

## 5-Stage Execution Lifecycle

1. **Cluster Resource Discovery** [`Discovery`]: K8sGPT connects via kubeconfig and scans all cluster namespaces.
2. **Analyzer Error Filtering** [`Filtering`]: Specialized analyzers inspect events, logs, and statuses to detect anomalies.
3. **Error Context Serialization** [`Sanitization`]: Sanitizes sensitive data and formats error details into structured prompts.
4. **AI Diagnostic Inference** [`Inference`]: LLM analyzes root cause and generates remediation instructions.
5. **CLI / Webhook Delivery** [`Delivery`]: Outputs formatted diagnosis in terminal or dispatches webhook alert.

## Key Capabilities

- **Automated Cluster Health Scanning** (`Cluster Health`): Run `k8sgpt analyze --explain` to detect and diagnose all failing cluster resources.
- **Plain English Error Explanations** (`Explainability`): Translates complex Kubernetes log traces into concise human-readable explanations.
- **Actionable `kubectl` Fix Commands** (`Remediation`): Provides exact copy-paste `kubectl` commands to resolve misconfigurations.
- **In-Cluster Kubernetes Operator** (`Operator`): Deploy as an automated in-cluster operator that reports findings to Slack or Prometheus.
- **Multi-Model & Local LLM Support** (`Models`): Connect to OpenAI, Azure OpenAI, Amazon Bedrock, or local Ollama instances.
- **Security & Vulnerability Auditing** (`Security`): Scan container images and manifests for CVEs via Trivy plugin.

## Integration & Deployment Topology

K8sGPT installs via Homebrew (`brew install k8sgpt`), binary release, or Helm chart. It connects with Kubernetes clusters and AI providers.

## Production Use Cases

- **Rapid Incident Triage & On-Call Response** (`Incident Triage`): Diagnose production pod crash loops and service timeouts in seconds during outages.
- **Continuous CI/CD Deployment Verification** (`CI/CD`): Validate that newly deployed Helm releases are healthy and error-free.
- **Kubernetes Educational Assistant** (`Education`): Help junior developers understand why their deployments failed.
- **Automated SRE Slack Alerts** (`Alerts`): Send plain-English cluster failure diagnoses directly to on-call Slack channels.

## Links & Resources

| Resource | Link |
|----------|------|
| 📦 GitHub | [https://github.com/k8sgpt-ai/k8sgpt](https://github.com/k8sgpt-ai/k8sgpt) |
| 📚 Documentation | [https://docs.k8sgpt.ai](https://docs.k8sgpt.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
