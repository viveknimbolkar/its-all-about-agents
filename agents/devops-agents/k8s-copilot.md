---
name: Kubernetes Copilot
slug: k8s-copilot
category: DevOps
description: AI-powered diagnostics and operations CLI for managing, troubleshooting, and auditing Kubernetes clusters.
creator: KubeAI Community
frameworks:
  - Kubernetes Operations Agent
technologies:
  - Go
  - Kubernetes API
  - Helm
  - Kubectl
tags:
  - devops
  - kubernetes
  - k8s
  - cli
  - operations
status: active
openSource: true
website: https://github.com/feiskyer/k8s-copilot
github: https://github.com/feiskyer/k8s-copilot
documentation: https://github.com/feiskyer/k8s-copilot#readme
featured: true
---

# Kubernetes Copilot

> AI-powered diagnostics and operations CLI for managing, troubleshooting, and auditing Kubernetes clusters.

## Overview

Kubernetes Copilot (k8s-copilot) is an open-source command-line assistant written in Go that empowers DevOps engineers and cluster operators. Powered by LLMs and direct Kubernetes API integrations, it diagnoses CrashLoopBackOff pods, audits manifest security postures, generates Helm charts, and recommends resource limit tuning directly in your terminal.

## Capabilities

- ✅ Pod failure diagnostics: analyze pod events, logs, and OOMKilled signals
- ✅ Kubernetes manifest generation and multi-environment Helm templating
- ✅ Security posture auditing checking for privilege escalation and missing network policies
- ✅ Cluster capacity and HPA autoscaling resource recommendation
- ✅ Safe interactive confirmation before executing mutating cluster commands

## Use Cases

- **Triage CrashLoopBackOff Pods**: Quickly diagnose container restart loops and config misconfigurations.
- **Manifest & Helm Generation**: Generate production-ready Kubernetes Deployments, Services, and Ingresses.
- **Cluster Security Hardening**: Identify pods running with root privileges or missing CPU/memory limits.
