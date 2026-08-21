---
name: Connected Papers
slug: connected-papers
category: Research
description: Visual literature mapping tool that builds interactive co-citation and bibliographic coupling graphs of academic fields.
creator: Connected Papers Team
frameworks:
  - Academic Graph Visualization Agent
technologies:
  - Python
  - Semantic Scholar API
  - Graph Clustering
  - D3.js
tags:
  - research
  - citation-graph
  - papers
  - academic
  - visualization
status: active
openSource: false
website: https://www.connectedpapers.com
documentation: https://www.connectedpapers.com/about
featured: false
---

# Connected Papers

> Visual literature mapping tool that builds interactive co-citation and bibliographic coupling graphs of academic fields.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Connected Papers Team |
| **Primary Language** | Python |
| **Framework** | Academic Graph Visualization Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `connected-papers` |

## Executive Overview & Architecture

**Connected Papers** is a visual exploration tool for researchers and scientists that builds interactive visual graphs of academic papers. By analyzing co-citation and bibliographic coupling across millions of papers, Connected Papers lets researchers discover seminal works, recent breakthroughs, and related research fields without needing keyword search.

## Core Architectural Pillars

- **Bibliographic Coupling & Co-Citation Graph** (`Graph Core`): Calculates similarity based on citation overlap rather than simple text keywords, finding conceptually similar papers.
- **Force-Directed Visual Cluster Map** (`Visualization`): Visual node graph where node size represents citation count and proximity represents similarity.
- **Prior Works & Derivative Works Discovery** (`Discovery`): Identifies foundational prior papers and recent derivative works in one click.
- **Semantic Scholar & Crossref Integration** (`Registries`): Connected to major academic bibliographic registries with real-time citation tracking.

## 5-Stage Execution Lifecycle

1. **Origin Paper Selection** [`Input`]: User enters paper title, DOI, or arXiv URL.
2. **Bibliographic Similarity Analysis** [`Analysis`]: Analyzes co-citation and bibliographic coupling matrices.
3. **Graph Layout Calculation** [`Graph Layout`]: Computes 2D force-directed layout with clustered nodes.
4. **Interactive Graph Rendering** [`Rendering`]: Renders interactive graph where node size indicates citations.
5. **Prior & Derivative Works Exploration** [`Exploration`]: User explores seminal prior works and recent derivative papers.

## Key Capabilities

- **Visual Research Graph Mapping** (`Visual Graphs`): Explore related academic papers in an interactive 2D visual cluster graph.
- **Seminal Prior Works Identification** (`Prior Works`): Find the foundational papers that all papers in the cluster cite.
- **Recent Derivative Works Discovery** (`Derivative Works`): Find recent breakthroughs and follow-up studies that build on the origin paper.
- **Zero Keyword Guessing** (`Co-Citation`): Discovers relevant papers even if authors used completely different terminology.
- **One-Click PDF & DOI Links** (`PDF Links`): Direct links to open-access PDFs, publisher pages, and Semantic Scholar.
- **Zotero & Mendeley Export** (`Export`): Save graphs and export bibliographies to reference managers.

## Integration & Deployment Topology

Connected Papers is accessible via web at `connectedpapers.com` and integrates with Zotero.

## Production Use Cases

- **Academic Literature Exploration** (`Academic`): Map out an entire academic research field starting from a single seed paper.
- **Finding Seminal Foundational Papers** (`Foundational`): Discover the foundational theoretical papers cited across an entire domain.
- **Tracking Recent Breakthroughs** (`Breakthroughs`): Find the latest follow-up papers published in the last 12 months.
- **Interdisciplinary Research Discovery** (`Interdisciplinary`): Discover research in adjacent disciplines studying the same fundamental problem.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.connectedpapers.com](https://www.connectedpapers.com) |
| 📚 Documentation | [https://www.connectedpapers.com/about](https://www.connectedpapers.com/about) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
