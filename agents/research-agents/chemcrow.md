---
name: ChemCrow
slug: chemcrow
category: Research
description: Chemistry and drug discovery AI agent integrating 18+ computational tools.
creator: Andrew White Lab
frameworks:
  - Scientific Tool Agent
technologies:
  - Python
  - RDKit
  - LangChain
  - PubChem
tags:
  - research
  - chemistry
  - drug-discovery
  - science
status: active
openSource: true
website: https://github.com/ur-whitelab/chemcrow-public
github: https://github.com/ur-whitelab/chemcrow-public
documentation: https://github.com/ur-whitelab/chemcrow-public#readme
featured: false
---

# ChemCrow

> Chemistry and drug discovery AI agent integrating 18+ computational tools.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | Andrew White Lab |
| **Primary Language** | Python |
| **Framework** | Scientific Tool Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `chemcrow` |

## Executive Overview & Architecture

**ChemCrow** is an open-source chemistry and molecular synthesis agent developed by researchers at EPFL and University of Rochester with over 1,500 GitHub stars. By connecting language models to 18 specialized chemistry tools (RDKit, IBM RXN, LitSearch, PubChem), ChemCrow can plan organic syntheses, search chemical literature, calculate molecular properties, and evaluate safety protocols.

## Core Architectural Pillars

- **18 Specialized Chemistry Expert Tools** (`Chemistry Tools`): Integrates RDKit (cheminformatics), IBM RXN (reaction prediction), PubChem (compound lookup), and LitSearch.
- **Organic Synthesis Planning Engine** (`Synthesis`): Designs retrosynthetic routes to synthesize target molecules from commercially available starting materials.
- **Safety & Chemical Weapon Guardrails** (`Safety Guardrails`): Built-in safety classifiers that detect and refuse synthesis of chemical weapons, explosives, and controlled toxins.
- **Open Source (MIT)** (`Open Source`): Published in Nature Machine Intelligence and available on GitHub.

## 5-Stage Execution Lifecycle

1. **Synthesis Request Ingestion** [`Input`]: User enters target molecule name or SMILES string (e.g. 'plan synthesis of paracetamol').
2. **Safety Protocol Check** [`Safety`]: Safety classifier verifies molecule is not a controlled toxin or chemical weapon.
3. **Tool-Augmented Retrosynthesis** [`Planning`]: Calls IBM RXN and RDKit tools to identify starting materials and reaction steps.
4. **Condition & Reagent Optimization** [`Optimization`]: Searches PubChem and literature for optimal solvents, catalysts, and temperatures.
5. **Step-by-Step Synthesis Protocol** [`Delivery`]: Delivers complete laboratory synthesis protocol with GHS safety warnings.

## Key Capabilities

- **Autonomous Retrosynthetic Planning** (`Retrosynthesis`): Proposes multi-step organic reaction pathways to synthesize complex target molecules.
- **Molecular Property Calculation (RDKit)** (`RDKit`): Computes LogP, molecular weight, topological polar surface area (TPSA), and QED drug-likeness.
- **Reaction Outcome Prediction (IBM RXN)** (`Reaction AI`): Predicts major products and yields of organic reactions using neural reaction models.
- **Chemical Safety Verification** (`Safety`): Evaluates explosive hazards, toxicity, and GHS safety classifications for all reagents.
- **Literature Search & SMILES Parsing** (`PubChem`): Searches PubChem and scientific papers for verified synthesis protocols.
- **Research Standard in AI Chemistry** (`Research`): The premier open-source benchmark for chemical reasoning agents.

## Integration & Deployment Topology

ChemCrow installs via pip (`pip install chemcrow`). It connects with OpenAI and chemistry API services.

## Production Use Cases

- **Pharmaceutical Drug Lead Synthesis** (`Pharma`): Design laboratory synthesis routes for novel drug-like candidate molecules.
- **Chemical Laboratory Safety Auditing** (`Safety`): Verify safety risks, incompatibility warnings, and protective gear for experiments.
- **Cheminformatics & Property Screening** (`Cheminformatics`): Screen thousands of SMILES strings for drug-likeness and physicochemical properties.
- **Organic Chemistry Education** (`Education`): Help chemistry students understand organic reaction mechanisms and retrosynthetic analysis.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/ur-whitelab/chemcrow-public](https://github.com/ur-whitelab/chemcrow-public) |
| 📦 GitHub | [https://github.com/ur-whitelab/chemcrow-public](https://github.com/ur-whitelab/chemcrow-public) |
| 📚 Documentation | [https://github.com/ur-whitelab/chemcrow-public#readme](https://github.com/ur-whitelab/chemcrow-public#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
