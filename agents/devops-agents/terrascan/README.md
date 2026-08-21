---
name: Terrascan Agent
slug: terrascan
category: DevOps
description: Autonomous static code analysis and security compliance agent for Infrastructure as Code.
creator: Tenable
frameworks:
  - Policy-as-Code Agent
technologies:
  - Go
  - OPA Rego
  - Terraform
  - Kubernetes
tags:
  - devops
  - security
  - iac
  - terraform
  - compliance
status: active
openSource: true
website: https://runterrascan.io
github: https://github.com/tenable/terrascan
documentation: https://runterrascan.io/docs
featured: false
---

# Terrascan Agent

> Autonomous static code analysis and security compliance agent for Infrastructure as Code.

## Overview

Terrascan is an open-source static code analysis and compliance agent for Infrastructure as Code (IaC). Powered by 500+ Open Policy Agent (OPA) policies, Terrascan scans Terraform, Kubernetes manifests, Helm charts, and Dockerfiles to detect security vulnerabilities, misconfigurations, and compliance violations before cloud provisioning.

## Capabilities

- ✅ 500+ pre-built security compliance policies (CIS Benchmark, NIST, SOC2, HIPAA)
- ✅ Scans Terraform, CloudFormation, Kubernetes, Helm, and ARM templates
- ✅ Automated Git pre-commit and CI/CD pull request gating
- ✅ Custom policy authoring in Rego
- ✅ JSON, SARIF, and JUnit formatted vulnerability reports

## Use Cases

- **Automated IaC Security Auditing**: Catch open S3 buckets, exposed ports, and privileged pods before deployment.
- **Continuous Compliance Enforcement**: Verify infrastructure definitions against SOC2 and HIPAA baselines.
- **Pull Request Security Gating**: Block merging of pull requests introducing cloud infrastructure risks.
