---
name: GeneGPT
slug: genegpt
category: Research
description: Specialized biomedical agent integrating NCBI Web APIs to answer complex genomic and medical questions.
creator: National Center for Biotechnology Information (NCBI / NIH)
frameworks:
  - Biomedical Tool-Augmented Agent
technologies:
  - Python
  - NCBI Entrez APIs
  - BLAST
  - PubMed
tags:
  - research
  - biology
  - genetics
  - genomics
  - ncbi
status: active
openSource: true
website: https://github.com/ncbi/GeneGPT
github: https://github.com/ncbi/GeneGPT
documentation: https://github.com/ncbi/GeneGPT#readme
featured: false
---

# GeneGPT

> Specialized biomedical agent integrating NCBI Web APIs to answer complex genomic and medical questions.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | National Center for Biotechnology Information (NCBI / NIH) |
| **Primary Language** | Python |
| **Framework** | Biomedical Tool-Augmented Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `genegpt` |

## Executive Overview & Architecture

**GeneGPT** is an open-source biomedical agent developed by the National Center for Biotechnology Information (NCBI / NIH). GeneGPT augments language models with access to official NCBI Web APIs (Entrez, BLAST, Gene, PubMed)—enabling accurate, hallucination-free answers to complex genomic, genetic, and biological queries.

## Core Architectural Pillars

- **NCBI Entrez Web API Tool Integration** (`NCBI Core`): Interfaces directly with official National Institutes of Health (NIH) biomedical databases.
- **Genomic Sequence & Gene Search** (`Genomics`): Retrieves accurate gene IDs, nucleotide sequences, chromosomal locations, and homologues.
- **Hallucination-Free Biological Reasoning** (`Accuracy`): Eliminates hallucinated gene identifiers by grounding all answers in live NCBI database lookups.
- **Open Source (MIT)** (`Open Source`): Created by NCBI/NIH computational biology researchers.

## 5-Stage Execution Lifecycle

1. **Genomic Question Ingestion** [`Input`]: User asks complex genomic query (e.g. 'What is the chromosomal location of human BRCA1?').
2. **NCBI API Call Formulation** [`API Call`]: GeneGPT formulates structured Entrez API call (`esearch`, `esummary`).
3. **Database Query Execution** [`Execution`]: Queries live NCBI database and retrieves structured XML/JSON response.
4. **Fact Extraction** [`Extraction`]: Parses official gene ID, chromosome coordinates, and verified gene description.
5. **Grounded Answer Delivery** [`Delivery`]: Presents verified genomic answer with official NCBI Gene links.

## Key Capabilities

- **Accurate Gene & Protein Lookups** (`Genetics`): Query gene nomenclature, official symbols, aliases, and NCBI Gene IDs with 100% precision.
- **Chromosomal Location Mapping** (`Chromosomes`): Locate genomic coordinates and exon-intron boundaries across human and model organisms.
- **PubMed Literature Grounding** (`PubMed`): Fetch verified citations from PubMed for gene disease associations.
- **BLAST Sequence Search** (`BLAST`): Trigger nucleotide and protein BLAST searches via NCBI APIs.
- **Benchmark Top Performer (GeneQA)** (`Benchmarking`): Outperforms standard GPT-4 on the GeneQA genomic benchmark by over 30%.
- **NIH / NCBI Research Standard** (`NIH`): Official academic reference for biomedical agent design.

## Integration & Deployment Topology

GeneGPT installs via Python. It connects with NCBI Entrez APIs and OpenAI.

## Production Use Cases

- **Genomic & Clinical Genetics Research** (`Genetics`): Look up gene functions, disease variants, and chromosomal loci without manual database searches.
- **Biomedical Literature Curation** (`Biocuration`): Automate biological database annotation and entity extraction from literature.
- **Bioinformatics Pipeline Assistance** (`Bioinformatics`): Assist computational biologists in querying NCBI APIs via natural language.
- **Medical Genetics Education** (`Education`): Help medical students and researchers learn genetic mechanisms with verified NIH data.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/ncbi/GeneGPT](https://github.com/ncbi/GeneGPT) |
| 📦 GitHub | [https://github.com/ncbi/GeneGPT](https://github.com/ncbi/GeneGPT) |
| 📚 Documentation | [https://github.com/ncbi/GeneGPT#readme](https://github.com/ncbi/GeneGPT#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
