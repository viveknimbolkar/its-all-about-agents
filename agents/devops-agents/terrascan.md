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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | Tenable |
| **Primary Language** | Go |
| **Framework** | Policy-as-Code Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Docker / Kubernetes |
| **Status** | Active |
| **Slug** | `terrascan` |

## Executive Overview & Architecture

**Terrascan** is an open-source static code analysis and security compliance tool for Infrastructure as Code (IaC) with over 4,500 GitHub stars. Terrascan scans Terraform, Kubernetes manifests, Helm charts, Kustomize, and ARM templates for security vulnerabilities and compliance policy violations before deployment.

## Core Architectural Pillars

- **Open Policy Agent (OPA) Rego Engine** (`OPA Rego`): Uses OPA Rego policies to evaluate security and compliance across 500+ built-in rules.
- **Multi-Framework IaC Support** (`Multi-IaC`): Scans Terraform, Kubernetes YAML, Helm, Kustomize, Dockerfiles, and ARM templates.
- **Extensible Custom Policy SDK** (`Custom Policies`): Write custom enterprise security policies using declarative Rego syntax.
- **Open Source (Apache 2.0)** (`Open Source`): Over 4,500 GitHub stars and maintained as a premier open-source IaC scanner.

## 5-Stage Execution Lifecycle

1. **IaC File Ingestion** [`Ingestion`]: Scans Terraform or Kubernetes directory with `terrascan scan`.
2. **Normalization to JSON** [`Normalization`]: Normalizes diverse IaC formats into a unified JSON resource representation.
3. **OPA Policy Evaluation** [`Evaluation`]: Evaluates Rego security rules against normalized resource JSON.
4. **Violation Scoring** [`Scoring`]: Scores policy violations by severity (High, Medium, Low).
5. **Exit Code & Report Output** [`Delivery`]: Returns non-zero exit code if high-severity violations are found, failing CI/CD pipeline.

## Key Capabilities

- **500+ Built-In Security Policies** (`Policies`): Detect unencrypted storage, public security groups, and privileged Kubernetes pods.
- **Shift-Left CI/CD Gating** (`CI/CD`): Block non-compliant pull requests in GitHub Actions, GitLab CI, and ArgoCD.
- **Kubernetes Admission Controller** (`Admission Webhook`): Deploy as a Kubernetes validating webhook to reject insecure pod deployments at runtime.
- **Multi-Cloud Coverage** (`Multi-Cloud`): Covers AWS, Azure, Google Cloud, and Kubernetes infrastructure.
- **Fast CLI Execution** (`Speed`): Lightweight Go binary that runs in milliseconds with zero dependencies.
- **JSON & JUnit Output** (`Reporting`): Outputs structured JSON and JUnit XML test reports for CI/CD dashboards.

## Integration & Deployment Topology

Terrascan installs via Homebrew (`brew install terrascan`), Go (`go install`), or Docker. It runs in GitHub Actions and Kubernetes.

## Production Use Cases

- **Pre-Deployment Cloud Security Gating** (`Shift-Left`): Block insecure Terraform changes before they can be applied to production AWS accounts.
- **Kubernetes Admission Security** (`Kubernetes`): Prevent developers from deploying containers running as root or with hostPID enabled.
- **CIS Benchmark Cloud Compliance** (`Compliance`): Audit multi-cloud infrastructure code for CIS Benchmark and HIPAA compliance.
- **Automated Pull Request Security Reviews** (`PR Reviews`): Comment on GitHub pull requests with exact lines causing compliance failures.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://runterrascan.io](https://runterrascan.io) |
| 📦 GitHub | [https://github.com/tenable/terrascan](https://github.com/tenable/terrascan) |
| 📚 Documentation | [https://runterrascan.io/docs](https://runterrascan.io/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
