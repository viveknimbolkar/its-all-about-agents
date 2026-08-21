---
name: Elicit
slug: elicit
category: Research
description: AI research assistant that helps find, analyze, and synthesize academic papers.
creator: Ought
frameworks:
  - Custom ML Pipeline
technologies:
  - TypeScript
  - Python
  - Machine Learning
tags:
  - research
  - academic
  - literature-review
  - paper-analysis
status: active
openSource: false
website: https://elicit.com
documentation: https://support.elicit.com
featured: false
---

# Elicit

> AI research assistant that helps find, analyze, and synthesize academic papers.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Ought |
| **Primary Language** | TypeScript |
| **Framework** | Custom ML Pipeline |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `elicit` |

## Executive Overview & Architecture

**Elicit** is an AI research assistant platform designed for researchers, scientists, and analysts. Powered by language models and indexing over 200 million academic papers, Elicit automates literature reviews, extracts structured data from research papers (methodologies, sample sizes, outcomes), and synthesizes findings into customizable comparison matrices.

## Core Architectural Pillars

- **200M+ Academic Paper Semantic Index** (`Paper Index`): Semantic search across Semantic Scholar, PubMed, and arXiv databases for instant paper discovery.
- **Structured Data Extraction Table** (`Data Extraction`): Extracts custom columns (sample size, intervention, outcome, dosage) from papers automatically.
- **Multi-Paper Research Synthesis** (`Synthesis`): Synthesizes high-level consensus summaries across top relevant studies.
- **Strict Citation Verification** (`Verification`): Links every extracted insight directly to the corresponding sentence in the original PDF.

## 5-Stage Execution Lifecycle

1. **Research Question Ingestion** [`Input`]: User enters research question (e.g. 'Does creatine supplementation improve cognitive performance?').
2. **Semantic Literature Search** [`Search`]: Queries 200M+ academic paper database to identify top relevant empirical studies.
3. **Structured Data Extraction** [`Extraction`]: Extracts methodology, sample size, intervention, and key findings from each paper.
4. **Synthesis Across Studies** [`Synthesis`]: Generates high-level summary synthesizing the overall weight of evidence.
5. **Comparison Table Delivery** [`Delivery`]: Outputs interactive comparison table with export options to CSV/BibTeX.

## Key Capabilities

- **Automated Literature Search** (`Search`): Find relevant research papers using natural language questions without Boolean keywords.
- **Custom Column Data Extraction** (`Table Extraction`): Define custom columns (e.g. 'Participant Age', 'Main Result') to extract into comparison tables.
- **Consensus Synthesis Across Papers** (`Consensus`): Summarizes the overall scientific consensus and conflicting findings across studies.
- **Direct PDF Sentence Highlighting** (`Traceability`): Click any table cell to view the exact highlighted sentence in the source PDF.
- **BibTeX & RIS Export** (`Export`): Export paper references to Zotero, Mendeley, and EndNote seamlessly.
- **Systematic Review Acceleration** (`Productivity`): Reduce literature screening time from weeks to hours.

## Integration & Deployment Topology

Elicit is accessible via web at `elicit.com`. It integrates with Zotero, Mendeley, and academic reference managers.

## Production Use Cases

- **Systematic Literature Reviews** (`Systematic Review`): Screen hundreds of papers and extract study parameters for meta-analyses.
- **Clinical Medicine & Healthcare Research** (`Healthcare`): Evaluate clinical trial outcomes and treatment efficacies across published studies.
- **Policy & Economic Impact Analysis** (`Policy`): Assess empirical evidence on public policy and economic interventions.
- **Academic Thesis Literature Scoping** (`Academic`): Help graduate students map the state of research in their thesis domain.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://elicit.com](https://elicit.com) |
| 📚 Documentation | [https://support.elicit.com](https://support.elicit.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
