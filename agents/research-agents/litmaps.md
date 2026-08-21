---
name: Litmaps
slug: litmaps
category: Research
description: Dynamic citation network visualization and literature discovery platform that tracks new relevant publications automatically.
creator: Litmaps Ltd.
frameworks:
  - Dynamic Literature Mapping Agent
technologies:
  - Python
  - CrossRef API
  - Vector Embeddings
  - Citation Networks
tags:
  - research
  - citation-network
  - alerts
  - academic
  - mapping
status: active
openSource: false
website: https://www.litmaps.com
documentation: https://docs.litmaps.com
featured: false
---

# Litmaps

> Dynamic citation network visualization and literature discovery platform that tracks new relevant publications automatically.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Litmaps Ltd. |
| **Primary Language** | Python |
| **Framework** | Dynamic Literature Mapping Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `litmaps` |

## Executive Overview & Architecture

**Litmaps** is an AI-powered literature discovery and citation mapping platform for scientists, medical researchers, and students. Litmaps generates dynamic, interactive visual citation maps that show how research papers connect across time, helping researchers discover related studies, identify seminal papers, and track emerging scientific trends.

## Core Architectural Pillars

- **Chronological Citation Mapping Engine** (`Citation Map`): Visualizes papers across a timeline (X-axis: publication year; Y-axis: citation count) with direct citation lines.
- **Automated Literature Monitoring (Litmaps Monitor)** (`Monitoring`): Monitors scientific databases and sends automated alerts when new papers cite your research library.
- **Semantic Scholar & Crossref Index** (`Paper Index`): Indexed across 200M+ academic papers with real-time citation network graph updates.
- **Zotero & Mendeley Sync** (`Sync`): Seamless two-way sync with Zotero, Mendeley, and EndNote reference managers.

## 5-Stage Execution Lifecycle

1. **Seed Paper / Topic Ingestion** [`Input`]: User enters seed paper title, DOI, or uploads Zotero library collection.
2. **Citation Network Graph Building** [`Graph`]: Litmaps queries citation databases to map all incoming and outgoing citations.
3. **Chronological Timeline Rendering** [`Rendering`]: Renders visual map plotting papers by year and citation impact.
4. **Interactive Exploration** [`Exploration`]: User clicks nodes to inspect abstracts, expand citation branches, and discover related papers.
5. **Export & Monitor** [`Delivery`]: Exports bibliography to Zotero/BibTeX and enables automated monitoring alerts.

## Key Capabilities

- **Interactive Visual Citation Maps** (`Visual Maps`): Visualize citation relationships chronologically to see how scientific ideas evolved.
- **Seminal Paper Discovery** (`Foundational`): Instantly spot the most highly-cited foundational papers in any research field.
- **Automated Literature Alerts** (`Alerts`): Receive alerts when new papers matching your research topics are published.
- **Visual Gap Analysis** (`Gap Analysis`): Identify overlooked papers and emerging sub-fields in your research area.
- **Direct Open-Access PDF Links** (`PDFs`): One-click access to open-access PDF papers via Unpaywall and publisher DOIs.
- **Team Collaboration & Sharing** (`Sharing`): Share interactive research maps with co-authors and lab members via URL.

## Integration & Deployment Topology

Litmaps is accessible via web at `litmaps.com`. It integrates with Zotero, Mendeley, and major academic publishers.

## Production Use Cases

- **Academic Literature Mapping** (`Academic`): Map out the complete history and current frontier of an academic research field.
- **PhD Thesis Literature Review** (`Thesis`): Ensure zero seminal papers are missed in doctoral dissertation literature reviews.
- **Grant Proposal Preparation** (`Grants`): Demonstrate scientific lineage and historical context in research grant applications.
- **Continuous Lab Research Monitoring** (`Monitoring`): Automatically track new publications citing your research laboratory's work.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.litmaps.com](https://www.litmaps.com) |
| 📚 Documentation | [https://docs.litmaps.com](https://docs.litmaps.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
