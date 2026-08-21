---
name: Checkov
slug: checkov
category: DevOps
description: Static code analysis agent for Infrastructure-as-Code preventing cloud misconfigurations.
creator: Bridgecrew / Palo Alto Networks
frameworks:
  - Static IaC Security Agent
technologies:
  - Python
  - Terraform
  - CloudFormation
  - Kubernetes
  - Dockerfile
tags:
  - devops
  - security
  - iac
  - compliance
  - prisma
status: active
openSource: true
website: https://www.checkov.io
github: https://github.com/bridgecrewio/checkov
documentation: https://www.checkov.io/1.Welcome/What%20is%20Checkov.html
featured: true
---

# Checkov

> Static code analysis agent for Infrastructure-as-Code preventing cloud misconfigurations.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | Bridgecrew / Palo Alto Networks |
| **Primary Language** | Python |
| **Framework** | Static IaC Security Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `checkov` |

## Executive Overview & Architecture

**Checkov** is an open-source static code analysis and policy-as-code tool for Infrastructure as Code (IaC) developed by Bridgecrew (Palo Alto Networks) with over 6,500 GitHub stars. Checkov scans Terraform, CloudFormation, Kubernetes, Helm, ARM Templates, Bicep, and Dockerfiles for security misconfigurations, compliance violations, and cloud security best practices.

## Core Architectural Pillars

- **Multi-Framework IaC Graph Parser** (`Graph Parser`): Parses Terraform HCL, Kubernetes YAML, Helm charts, CloudFormation, and Dockerfiles into a unified resource graph.
- **1,000+ Built-In Security Policies** (`Policies`): Covers CIS Benchmarks, NIST, HIPAA, PCI-DSS, and SOC-2 cloud security frameworks.
- **AI-Powered Automated Remediation** (`Remediation`): Generates automated pull request code fixes to resolve detected security misconfigurations.
- **Open Source (Apache 2.0)** (`Open Source`): Over 6,500 GitHub stars and downloaded millions of times in CI/CD pipelines.

## 5-Stage Execution Lifecycle

1. **IaC Code Parsing** [`Parsing`]: Parses Terraform/Kubernetes files into abstract syntax tree (AST).
2. **Resource Graph Construction** [`Graph`]: Builds dependency graph of cloud resources and IAM permissions.
3. **Policy Evaluation** [`Evaluation`]: Evaluates 1,000+ security and compliance rules against graph.
4. **AI Remediation Diff Generation** [`Remediation`]: Generates code fixes for failing checks.
5. **CI/CD & CLI Reporting** [`Delivery`]: Outputs pass/fail results to terminal and posts PR review comments.

## Key Capabilities

- **Static IaC Security Scanning** (`IaC Security`): Detect unencrypted S3 buckets, overly permissive IAM policies, and open security groups.
- **Automated Fix PR Generation** (`Auto-Fix`): Generates git diffs that fix security violations automatically.
- **Pre-Commit & CI/CD Gating** (`CI/CD`): Block pull requests with failing security checks in GitHub Actions and GitLab CI.
- **Graph-Based Relationship Analysis** (`Graph Analysis`): Analyzes connections between IAM roles, security groups, and cloud resources.
- **SCA & Container Scanning** (`SCA`): Scans open-source packages and base container images for vulnerabilities.
- **Python SDK & Custom Policies** (`Custom Rules`): Write custom enterprise security policies in simple Python or YAML.

## Integration & Deployment Topology

Checkov installs via pip (`pip install checkov`) or Homebrew (`brew install checkov`). It runs in GitHub Actions, GitLab, and VS Code.

## Production Use Cases

- **Shift-Left Cloud Security in CI/CD** (`Shift-Left`): Prevent security misconfigurations from ever reaching production cloud environments.
- **Automated IaC Security Remediation** (`Remediation`): Automatically fix failing Terraform checks with generated pull requests.
- **SOC-2 & HIPAA Compliance Auditing** (`Compliance`): Audit cloud infrastructure code for mandatory encryption and access controls.
- **Developer IDE Real-Time Linting** (`IDE`): Catch insecure configurations while typing code inside VS Code and IntelliJ.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.checkov.io](https://www.checkov.io) |
| 📦 GitHub | [https://github.com/bridgecrewio/checkov](https://github.com/bridgecrewio/checkov) |
| 📚 Documentation | [https://www.checkov.io/1.Welcome/What%20is%20Checkov.html](https://www.checkov.io/1.Welcome/What%20is%20Checkov.html) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
