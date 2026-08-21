---
name: Recon-ng AI
slug: recon-ng
category: Cybersecurity
description: Full-featured open-source intelligence (OSINT) reconnaissance and automated footprinting framework.
creator: Tim Tomes
frameworks:
  - OSINT Reconnaissance Framework
technologies:
  - Python
  - SQLite
  - OSINT APIs
  - Web Scraping
tags:
  - cybersecurity
  - osint
  - reconnaissance
  - footprinting
status: active
openSource: true
website: https://github.com/lanmaster53/recon-ng
github: https://github.com/lanmaster53/recon-ng
documentation: https://github.com/lanmaster53/recon-ng/wiki
featured: false
---

# Recon-ng AI

> Full-featured open-source intelligence (OSINT) reconnaissance and automated footprinting framework.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Tim Tomes |
| **Primary Language** | Python |
| **Framework** | OSINT Reconnaissance Framework |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `recon-ng` |

## Executive Overview & Architecture

**Recon-ng AI** is an AI-augmented open-source OSINT (Open Source Intelligence) and web reconnaissance framework based on Recon-ng (with over 3,000 GitHub stars). Designed for ethical hackers and intelligence analysts, Recon-ng AI automates domain enumeration, sub-domain discovery, credential leak correlation, and target attack surface mapping.

## Core Architectural Pillars

- **Modular OSINT Command Framework** (`OSINT Core`): Extensible Python module ecosystem covering DNS reconnaissance, WHOIS lookups, and breach searches.
- **Structured SQLite Knowledge Database** (`Database`): Stores domains, hosts, contacts, credentials, and vulnerabilities in a structured relational database.
- **AI Reconnaissance Analysis Engine** (`AI Analysis`): Correlates disparate OSINT findings to map high-value executive targets and exposed attack surfaces.
- **Open Source (GPL-3.0)** (`Open Source`): Legendary open-source reconnaissance tool on GitHub.

## 5-Stage Execution Lifecycle

1. **Workspace & Target Initialization** [`Init`]: Create workspace and set target domain (`marketplace install all`, `db insert domains`).
2. **OSINT Module Execution** [`Recon`]: Runs modules for DNS brute-forcing, certificate transparency, and WHOIS lookup.
3. **Data Ingestion into SQLite** [`Storage`]: Populates structured database tables with discovered hosts, IPs, and emails.
4. **AI Surface Analysis** [`Analysis`]: LLM analyzes database to identify exposed admin portals, old PHP versions, and high-risk assets.
5. **Executive OSINT Report Delivery** [`Delivery`]: Exports formatted report highlighting discovered attack vectors.

## Key Capabilities

- **Automated Sub-Domain Enumeration** (`Sub-Domains`): Discover hidden sub-domains, staging servers, and cloud endpoints for a target organization.
- **Employee & Contact Discovery** (`Contacts`): Harvest corporate email addresses, names, and social profiles for authorized phishing assessments.
- **Credential Breach Correlation** (`Breaches`): Search public breach datasets for leaked corporate employee passwords.
- **Interactive Metasploit-Style Shell** (`CLI`): Familiar console interface with command auto-completion and workspace management.
- **AI Attack Surface Summaries** (`Summaries`): Generate concise executive summaries of discovered organizational security exposures.
- **HTML & CSV Export** (`Reporting`): Export comprehensive reconnaissance findings to HTML reports and CSV spreadsheets.

## Integration & Deployment Topology

Recon-ng installs via git (`git clone https://github.com/lanmaster53/recon-ng.git`) and runs with `python recon-ng`.

## Production Use Cases

- **External Attack Surface Mapping** (`Attack Surface`): Map all public-facing digital assets and exposed servers owned by an organization.
- **Authorized Red Team Reconnaissance** (`Red Teaming`): Conduct initial reconnaissance phases during authorized penetration testing engagements.
- **Credential Exposure Auditing** (`Credentials`): Audit whether company employee credentials have appeared in public data breaches.
- **Merger & Acquisition Security Due Diligence** (`Due Diligence`): Evaluate the external cyber hygiene and security posture of acquisition targets.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/lanmaster53/recon-ng](https://github.com/lanmaster53/recon-ng) |
| 📦 GitHub | [https://github.com/lanmaster53/recon-ng](https://github.com/lanmaster53/recon-ng) |
| 📚 Documentation | [https://github.com/lanmaster53/recon-ng/wiki](https://github.com/lanmaster53/recon-ng/wiki) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
