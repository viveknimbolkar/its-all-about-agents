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

## Overview

GeneGPT is an open-source biomedical agent developed by researchers at the National Institutes of Health (NIH / NCBI). By augmenting Large Language Models with specialized NCBI Entrez API tool-calling (e.g. BLAST, Gene, PubMed, ClinVar), GeneGPT resolves complex genetic nomenclature, chromosomal locations, and functional annotations accurately without hallucinating biological data.

## Capabilities

- ✅ Direct API tool integration with NCBI databases (Entrez Gene, ClinVar, dbSNP, PubMed)
- ✅ Autonomous genetic sequence alignment and chromosomal coordinate resolution
- ✅ Zero hallucination on gene IDs, SNP references, and disease associations
- ✅ Evaluated on the standardized GeneQA benchmark dataset
- ✅ Standardized Python package for bioinformatics pipelines

## Use Cases

- **Genomic Variant Annotation**: Look up clinical significance and phenotype correlations for specific genetic variants.
- **Biomedical Literature Cross-Referencing**: Connect gene symbols with recent PubMed clinical trial publications.
- **Bioinformatics Tool Orchestration**: Automate repetitive queries across NCBI web database portals.
