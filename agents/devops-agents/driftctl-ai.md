---
name: Driftctl AI
slug: driftctl-ai
category: DevOps
description: Open-source cloud infrastructure drift detection and auto-remediation agent for Terraform and OpenTofu.
creator: Cloudskiff / Snyk
frameworks:
  - Infrastructure Drift Detection Agent
technologies:
  - Go
  - Terraform / OpenTofu
  - AWS / GCP / Azure SDKs
  - GitOps
tags:
  - devops
  - terraform
  - drift-detection
  - opentofu
  - gitops
status: active
openSource: true
website: https://driftctl.com
github: https://github.com/snyk/driftctl
documentation: https://docs.driftctl.com
featured: false
---

# Driftctl AI

> Open-source cloud infrastructure drift detection and auto-remediation agent for Terraform and OpenTofu.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | Cloudskiff / Snyk |
| **Primary Language** | Go |
| **Framework** | Infrastructure Drift Detection Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `driftctl-ai` |

## Executive Overview & Architecture

**Driftctl AI** is an open-source cloud infrastructure drift detection and remediation agent. Driftctl AI scans live cloud environments (AWS, GCP, Azure) to detect untracked resources and discrepancies ('infrastructure drift') between live infrastructure and Terraform state files—generating automated Terraform code to bring them into alignment.

## Core Architectural Pillars

- **Deep Cloud-to-IaC Drift Scanner** (`Drift Scanner`): Compares live AWS/GCP/Azure API resources against Terraform `.tfstate` state files.
- **Automated Terraform Code Generator** (`IaC Gen`): Generates exact HCL code for unmanaged and drifted cloud resources.
- **CI/CD Scheduled Drift Monitoring** (`Monitoring`): Runs on recurring cron schedules in GitHub Actions to catch out-of-band console changes.
- **Open Source (Apache 2.0)** (`Open Source`): Adopted across enterprise cloud platform teams.

## 5-Stage Execution Lifecycle

1. **Cloud Account & State Scanning** [`Scan`]: Reads Terraform state files and queries live cloud provider APIs.
2. **Discrepancy Calculation** [`Comparison`]: Identifies drifted attributes, missing resources, and unmanaged assets.
3. **AI Terraform HCL Synthesis** [`Synthesis`]: Generates matching Terraform HCL code to capture unmanaged resources.
4. **Import Script Generation** [`Import`]: Generates `terraform import` command blocks.
5. **Pull Request & Report Delivery** [`Delivery`]: Creates a pull request with new Terraform code to resolve drift.

## Key Capabilities

- **Automated Infrastructure Drift Detection** (`Drift Detection`): Detect manual changes made in cloud web consoles that bypass version control.
- **Auto-Generate Terraform HCL** (`Terraform Gen`): Generates Terraform resource blocks for undocumented cloud assets.
- **State Import Automation** (`State Import`): Generates `terraform import` command scripts to bring resources into state files.
- **Multi-Cloud Coverage** (`Multi-Cloud`): Scans AWS EC2, S3, IAM, VPCs, and Google Cloud resources.
- **Slack & PagerDuty Alerts** (`Alerts`): Alerts DevOps teams immediately when unauthorized drift is detected.
- **Security Risk Reduction** (`Security`): Eliminates forgotten, unmanaged cloud resources that create security risks.

## Integration & Deployment Topology

Driftctl installs via CLI or Docker. It connects with AWS, GCP, Azure, and Terraform Cloud.

## Production Use Cases

- **Preventing Cloud Configuration Drift** (`Governance`): Ensure that production cloud environments always match Git version control.
- **Documenting Legacy Cloud Infrastructure** (`Migration`): Generate Terraform code for cloud environments created manually years ago.
- **Security & Compliance Auditing** (`Security`): Detect unauthorized security group changes or public S3 bucket modifications.
- **Cloud Cost Control** (`FinOps`): Discover orphaned and forgotten cloud resources consuming unnecessary budget.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://driftctl.com](https://driftctl.com) |
| 📦 GitHub | [https://github.com/snyk/driftctl](https://github.com/snyk/driftctl) |
| 📚 Documentation | [https://docs.driftctl.com](https://docs.driftctl.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
