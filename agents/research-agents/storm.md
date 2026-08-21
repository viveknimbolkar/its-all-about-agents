---
name: STORM
slug: storm
category: Research
description: Knowledge curation agent that generates Wikipedia-like articles from scratch.
creator: Stanford OVAL
frameworks:
  - DSPy
technologies:
  - Python
  - OpenAI
tags:
  - research
  - knowledge-synthesis
  - article-generation
  - academic
status: active
openSource: true
github: https://github.com/stanford-oval/storm
documentation: https://github.com/stanford-oval/storm#readme
featured: false
---

# STORM

> Knowledge curation agent that generates Wikipedia-like articles from scratch.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Stanford OVAL |
| **Primary Language** | Python |
| **Framework** | DSPy |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `storm` |

## Executive Overview & Architecture

**STORM** (Synthesis of Topic Outlines through Repeated Multiperspective Questioning) is an open-source autonomous research agent developed by Stanford University's NLP Group with over 15,000 GitHub stars. Designed to generate comprehensive, Wikipedia-style research articles from scratch, STORM simulates **perspective-driven interviews** between simulated experts to uncover diverse angles on complex topics.

## Core Architectural Pillars

- **Multiperspective Questioning Engine** (`Perspectives`): Simulates diverse expert personas who ask probing questions to uncover different angles of a topic.
- **Two-Stage Writing Pipeline** (`Two-Stage`): Stage 1: Pre-writing information gathering via simulated interviews; Stage 2: Full-article synthesis.
- **Curated Citation & Reference Grounding** (`Citations`): Cites every assertion with verified web references and builds comprehensive bibliography sections.
- **Open Source (Apache 2.0)** (`Open Source`): Over 15,000 GitHub stars created by Stanford NLP research team.

## 5-Stage Execution Lifecycle

1. **Topic Ingestion** [`Topic`]: User enters broad research topic (e.g. 'Solid-State Battery Technology').
2. **Perspective Discovery** [`Perspectives`]: STORM identifies diverse stakeholder perspectives (Material Scientist, EV Manufacturer, Policy Maker).
3. **Simulated Expert Interviews** [`Interviews`]: Simulated experts ask probing questions; STORM searches the web to answer them.
4. **Hierarchical Outline Assembly** [`Outlines`]: Synthesizes interview findings into a structured multi-level table of contents.
5. **Full Article Synthesis** [`Delivery`]: Writes full article section by section and appends verified references bibliography.

## Key Capabilities

- **Wikipedia-Quality Article Generation** (`Wikipedia Style`): Produces structured 3,000+ word encyclopedic articles with comprehensive table of contents.
- **Perspective-Driven Interviews** (`Dialogue`): Discovers nuanced sub-topics through simulated expert-to-expert dialogue.
- **Automated Outline Formulation** (`Outlines`): Drafts and refines comprehensive multi-level section outlines.
- **Strict Citation Grounding** (`Citations`): Every paragraph is grounded in retrieved search results with reference footnotes.
- **Interactive Web UI & CLI** (`Web UI`): Explore generated articles in an interactive Wikipedia-like web reader.
- **Multi-Model Support** (`Models`): Supports OpenAI GPT-4o, Claude 3.7 Sonnet, and open-source models.

## Integration & Deployment Topology

STORM installs via pip (`pip install knowledge-storm`). It connects with OpenAI, Anthropic, You.com, and Bing Search.

## Production Use Cases

- **Encyclopedic Knowledge Base Creation** (`Knowledge`): Build comprehensive Wikipedia-style knowledge bases for emerging technical domains.
- **Corporate Industry Landscape Reports** (`Strategy`): Generate detailed market primers and technological overviews for enterprise strategy.
- **Academic Topic Exploration** (`Academic`): Quickly get up to speed on unfamiliar scientific fields with structured overviews.
- **Educational Curriculum Authoring** (`Education`): Draft comprehensive study guides and textbook-style chapter overviews.

## Links & Resources

| Resource | Link |
|----------|------|
| 📦 GitHub | [https://github.com/stanford-oval/storm](https://github.com/stanford-oval/storm) |
| 📚 Documentation | [https://github.com/stanford-oval/storm#readme](https://github.com/stanford-oval/storm#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
