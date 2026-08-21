---
name: PaperQA
slug: paperqa
category: Research
description: High-accuracy agent for answering scientific questions from academic papers with citations.
creator: FutureHouse
frameworks:
  - Scientific Evidence Agent
technologies:
  - Python
  - Pydantic
  - OpenAI / Anthropic
  - Vector Databases
tags:
  - research
  - science
  - academic
  - rag
  - citations
status: active
openSource: true
website: https://github.com/Future-House/paper-qa
github: https://github.com/Future-House/paper-qa
documentation: https://future-house.github.io/paper-qa/
featured: true
---

# PaperQA

> High-accuracy agent for answering scientific questions from academic papers with citations.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | FutureHouse |
| **Primary Language** | Python |
| **Framework** | Scientific Evidence Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `paperqa` |

## Executive Overview & Architecture

**PaperQA** is an open-source Python library developed by FutureHouse and academic researchers with over 6,000 GitHub stars for high-accuracy scientific literature question answering and RAG over academic papers (PDFs). Unlike generic RAG tools, PaperQA uses full-text paper parsing, citation anchoring, and iterative answer synthesis to ensure zero hallucinated citations.

## Core Architectural Pillars

- **Citation-Anchored Scientific RAG** (`Citation Core`): Parses PDF full text, figures, and references, generating verified in-text citations (e.g. `[Smith et al., 2023]`).
- **Evidence Scoring & Filtering** (`Evidence Filter`): Scores extracted paper excerpts for relevance and filters out irrelevant context before generation.
- **Iterative Multi-Paper Synthesis** (`Synthesis`): Synthesizes evidence from dozens of papers incrementally to build comprehensive answers.
- **PaperQA2 Agentic Literature Search** (`PaperQA2`): Supercharged agent capable of searching bioRxiv, PubMed, and Semantic Scholar autonomously.

## 5-Stage Execution Lifecycle

1. **Paper PDF Ingestion** [`Ingestion`]: Loads and chunks academic PDF papers into local vector store with metadata.
2. **Scientific Question Ingestion** [`Query`]: User enters research question (e.g. 'What is the efficacy of mRNA vaccines in immunocompromised patients?').
3. **Evidence Extraction & Scoring** [`Evidence`]: Retrieves top passages from across all papers and calculates evidence relevance scores.
4. **Iterative Synthesis** [`Synthesis`]: Synthesizes answer incorporating evidence while anchoring every sentence with exact citations.
5. **Answer & Bibliography Delivery** [`Delivery`]: Outputs comprehensive scientific answer with formal academic bibliography.

## Key Capabilities

- **Hallucination-Free Scientific Q&A** (`Accuracy`): Answers complex scientific questions backed strictly by verified citations from uploaded papers.
- **Automated Academic PDF Ingestion** (`PDF Parsing`): Ingests hundreds of PDF papers with automatic title, author, and year metadata extraction.
- **Formal Academic Bibliography** (`Bibliography`): Appends a formal APA/BibTeX reference list to every generated answer.
- **PubMed & Semantic Scholar Search** (`Literature Search`): Automatically finds and downloads relevant open-access papers from scientific databases.
- **Multi-Model Flexibility** (`Models`): Connects with Claude 3.7 Sonnet, GPT-4o, and local models via LiteLLM.
- **Open Source (Apache 2.0)** (`Open Source`): Maintained by FutureHouse AI research institute.

## Integration & Deployment Topology

PaperQA installs via pip (`pip install paper-qa`). It connects with OpenAI, Anthropic, Semantic Scholar, and local LLMs.

## Production Use Cases

- **Biomedical & Clinical Trial Research** (`Biomedical`): Answer clinical questions across hundreds of medical trial papers with zero hallucination.
- **Academic Literature Review Authoring** (`Academic`): Synthesize methodologies and findings across scientific papers for grant proposals.
- **Pharma Drug Discovery Analysis** (`Pharma`): Evaluate drug mechanisms and target interactions from published literature.
- **Materials Science & Engineering Research** (`Engineering`): Extract material properties and experimental recipes from engineering papers.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/Future-House/paper-qa](https://github.com/Future-House/paper-qa) |
| 📦 GitHub | [https://github.com/Future-House/paper-qa](https://github.com/Future-House/paper-qa) |
| 📚 Documentation | [https://future-house.github.io/paper-qa/](https://future-house.github.io/paper-qa/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
