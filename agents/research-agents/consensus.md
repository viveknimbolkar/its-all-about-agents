---
name: Consensus
slug: consensus
category: Research
description: AI-powered scientific search engine and research assistant finding answers backed by peer-reviewed studies.
creator: Consensus NLP Inc.
frameworks:
  - Scientific Consensus Engine
technologies:
  - Python
  - Semantic Search
  - Semantic Scholar API
  - LLMs
tags:
  - research
  - science
  - academic
  - search
  - evidence
status: active
openSource: false
website: https://consensus.app
documentation: https://help.consensus.app
featured: true
---

# Consensus

> AI-powered scientific search engine and research assistant finding answers backed by peer-reviewed studies.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Consensus NLP Inc. |
| **Primary Language** | Python |
| **Framework** | Scientific Consensus Engine |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | IDE Extension |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `consensus` |

## Executive Overview & Architecture

**Consensus** is an AI academic search engine that uses natural language processing to extract and summarize scientific consensus from over 200 million peer-reviewed research papers. Designed to provide evidence-based answers, Consensus features the **Consensus Meter**—which quantifies the percentage of studies that agree, disagree, or are neutral on controversial research questions.

## Core Architectural Pillars

- **200M+ Peer-Reviewed Paper Index** (`Paper Index`): Searches directly across Semantic Scholar and scientific publisher databases for peer-reviewed studies.
- **Consensus Meter™ Analytical Core** (`Consensus Meter`): Quantifies scientific agreement (Yes / No / Inconclusive) across dozens of published studies.
- **Study Quality & Rigor Metrics** (`Study Quality`): Displays journal impact factors (SJR), study designs (RCT, meta-analysis), and citation counts.
- **Automated Evidence Summarization** (`Summarization`): Generates high-level synthesis paragraphs summarizing top findings with exact study citations.

## 5-Stage Execution Lifecycle

1. **Scientific Question Ingestion** [`Query`]: User enters research question in natural language.
2. **Peer-Reviewed Literature Search** [`Search`]: Searches 200M+ academic paper database for relevant empirical studies.
3. **Study Extraction & Outcome Classification** [`Classification`]: Extracts key conclusions and classifies study outcomes (Yes / No / Neutral).
4. **Consensus Meter Calculation** [`Consensus`]: Calculates overall consensus percentage and study quality weighting.
5. **Answer & Study Cards Delivery** [`Delivery`]: Renders consensus summary, visual meter, and individual study cards.

## Key Capabilities

- **Evidence-Based Question Answering** (`Evidence Q&A`): Ask direct scientific questions (e.g. 'Does zinc reduce the duration of the common cold?').
- **Consensus Meter Percentage Breakdown** (`Consensus Meter`): Visual gauge showing percentage of studies supporting or refuting the premise.
- **Study Design Badges** (`Study Design`): Quickly identify Randomized Controlled Trials (RCTs), Meta-Analyses, and Systematic Reviews.
- **One-Sentence Study Takeaways** (`Takeaways`): Extracts the bottom-line conclusion from every indexed paper.
- **Export to Zotero & CSV** (`Export`): Export paper references and extracted data to reference managers.
- **GPT-4 Grounded Synthesis** (`Synthesis`): Synthesizes multi-study conclusions with zero hallucination.

## Integration & Deployment Topology

Consensus is accessible via web at `consensus.app` and custom ChatGPT plugin.

## Production Use Cases

- **Evidence-Based Health & Nutrition Research** (`Health`): Find scientific consensus on supplements, diets, and medical interventions.
- **Public Policy & Economics Scoping** (`Policy`): Evaluate scientific evidence on educational methods, climate policies, and economic regulations.
- **Academic Literature Scoping** (`Academic`): Quickly discover the dominant scientific consensus when starting new research projects.
- **Science Communication & Fact Checking** (`Fact Checking`): Verify factual claims against peer-reviewed scientific literature.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://consensus.app](https://consensus.app) |
| 📚 Documentation | [https://help.consensus.app](https://help.consensus.app) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
