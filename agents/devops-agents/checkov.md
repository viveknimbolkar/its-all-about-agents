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

## Overview

Checkov is an open-source static code analysis agent for Infrastructure-as-Code (IaC) and software supply chains. It scans Terraform, CloudFormation, Kubernetes, Helm, ARM, and serverless frameworks to detect cloud misconfigurations, privilege escalations, and security compliance violations.

## Capabilities

- ✅ 1,000+ built-in security and compliance policies (CIS, HIPAA, PCI-DSS, SOC2)
- ✅ Scans Terraform, Kubernetes, Helm, CloudFormation, and Dockerfiles
- ✅ Automatic fix suggestions and inline pull request annotations
- ✅ Graph-based dependency and relationship modeling
- ✅ Native pre-commit hook and CI/CD pipeline integration

## Use Cases

- **Automated IaC Security Scanning**: Catch unencrypted databases and exposed ingress routes in CI.
- **Continuous Compliance Validation**: Validate cloud infrastructure against regulatory benchmarks.
- **Supply Chain Security Auditing**: Scan GitHub Actions workflows and container dependencies.
