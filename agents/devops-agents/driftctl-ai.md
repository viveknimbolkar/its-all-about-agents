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

## Overview

Driftctl AI is an open-source CLI and automation agent that tracks, measures, and remediates drift between your Infrastructure-as-Code (Terraform, OpenTofu) codebase and your actual live cloud environment. It warns when manual console clicks create unmanaged cloud resources and synthesizes HCL code to bring resources back under GitOps control.

## Capabilities

- ✅ Full cloud resource scanning comparing live state to Terraform state files
- ✅ Identifies out-of-sync, modified, and unmanaged cloud resources
- ✅ Automated HCL code synthesis to import unmanaged assets into Terraform
- ✅ CI/CD pipeline scheduled drift scanning with Slack alerts
- ✅ Support for AWS, Google Cloud, Microsoft Azure, and GitHub resources

## Use Cases

- **Preventing Configuration Drift**: Catch unauthorized console modifications made during midnight fire drills.
- **Importing Legacy Cloud Assets**: Auto-generate Terraform HCL code for resources deployed manually years ago.
- **Continuous GitOps Compliance**: Ensure 100% of live cloud infrastructure is version-controlled in Git.
