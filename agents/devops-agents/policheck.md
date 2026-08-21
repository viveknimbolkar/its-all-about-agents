---
name: PoliCheck
slug: policheck
category: DevOps
description: Autonomous cloud IAM and security policy analysis agent that calculates least-privilege permissions and eliminates toxic combinations.
creator: CloudSec Labs
frameworks:
  - Cloud IAM Security Agent
technologies:
  - Python
  - AWS IAM Policy Simulator
  - Graph Neural Networks
  - OPA Rego
tags:
  - devops
  - iam
  - least-privilege
  - cloud-security
  - aws
status: active
openSource: true
website: https://github.com/cloudsec-labs/policheck
github: https://github.com/cloudsec-labs/policheck
documentation: https://github.com/cloudsec-labs/policheck#readme
featured: false
---

# PoliCheck

> Autonomous cloud IAM and security policy analysis agent that calculates least-privilege permissions and eliminates toxic combinations.

## Overview

PoliCheck is an open-source cloud IAM security agent that analyzes complex AWS, GCP, and Azure policy hierarchies. By inspecting actual CloudTrail API usage alongside active IAM policies, PoliCheck identifies unused wildcard permissions, detects privilege escalation paths, and automatically writes minimal, least-privilege IAM policies.

## Capabilities

- ✅ Privilege escalation path detection across complex role-assumption graphs
- ✅ CloudTrail usage vs. policy permission delta calculation
- ✅ Automated generation of minimal least-privilege IAM policy documents
- ✅ Open Policy Agent (OPA) Rego rule verification and CI/CD policy gating
- ✅ Visual permission topology graph mapping user, role, and resource boundaries

## Use Cases

- **Eliminating Over-Permissive Wildcards**: Replace broad `s3:*` or `iam:*` permissions with precise action arrays.
- **Privilege Escalation Prevention**: Find hidden paths where non-admin developers could assume administrator roles.
- **Automated IAM Pull Requests**: Generate least-privilege Terraform IAM policy updates automatically.
