---
name: ResearchRabbit
slug: researchrabbit
category: Research
description: The "Spotify for Papers" discovery platform offering interactive citation exploration, author networks, and alerts.
creator: ResearchRabbit Team
frameworks:
  - Collaborative Academic Discovery Assistant
technologies:
  - Python
  - Semantic Scholar API
  - Graph Networks
  - Vector Embeddings
tags:
  - research
  - citation-explorer
  - academic
  - papers
  - literature
status: active
openSource: false
website: https://www.researchrabbit.ai
documentation: https://www.researchrabbit.ai/faq
featured: true
---

# ResearchRabbit

> The "Spotify for Papers" discovery platform offering interactive citation exploration, author networks, and alerts.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Research |
| **Creator / Org** | ResearchRabbit Team |
| **Primary Language** | Python |
| **Framework** | Collaborative Academic Discovery Assistant |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `researchrabbit` |

## Executive Overview & Architecture

**ResearchRabbit** is an AI-powered visual literature exploration platform often described as the 'Spotify for Academic Papers'. ResearchRabbit allows researchers to create visual collections of research papers, generate interactive citation networks, discover related studies, and receive personalized recommendations as new papers are published.

## Core Architectural Pillars

- **Visual Paper Graph & Network Engine** (`Network Graph`): Builds interactive 2D node graphs visualizing citation networks, co-authorships, and institutional affiliations.
- **Collaborative Research Collections** (`Collections`): Organize papers into shared collections with live synchronization with Zotero.
- **Automated Recommendation Engine** (`Recommendations`): Learns researcher interests from saved collections to recommend new relevant papers.
- **Semantic Scholar Bibliographic Core** (`Paper Index`): Indexed across 200M+ academic publications with real-time citation tracking.

## 5-Stage Execution Lifecycle

1. **Collection Creation & Seed Paper Add** [`Collection`]: User creates a collection and adds a few initial seed papers.
2. **Citation Network Graph Building** [`Graph`]: ResearchRabbit maps all interconnected citations and co-authors.
3. **Interactive Canvas Exploration** [`Exploration`]: User explores 'Similar Work', 'Earlier Work', and 'Later Work' branches visually.
4. **Collection Refinement & Zotero Sync** [`Sync`]: Adds relevant papers to collection; automatically syncs to Zotero.
5. **Automated Monitoring Activation** [`Monitoring`]: Monitors scientific databases for newly published papers matching the collection.

## Key Capabilities

- **Interactive Visual Literature Networks** (`Visual Canvas`): Explore citation webs, early work, and later work in an intuitive visual canvas.
- **Author & Co-Authorship Mapping** (`Authors`): Discover top researchers in a field and explore their collaborative networks.
- **Personalized Daily Paper Alerts** (`Alerts`): Receive notifications when new papers matching your collections are published.
- **Two-Way Zotero Synchronization** (`Zotero Sync`): Sync paper collections bidirectionally with your Zotero reference library.
- **One-Click Abstract & PDF Access** (`PDFs`): Read paper abstracts and access open-access PDFs directly in the app.
- **Free for Researchers** (`Academic`): Freely accessible to academic researchers and students worldwide.

## Integration & Deployment Topology

ResearchRabbit is accessible via web at `researchrabbit.ai` and integrates seamlessly with Zotero.

## Production Use Cases

- **Literature Review Scoping** (`Literature Review`): Map out the complete landscape of an unfamiliar research domain in hours.
- **Discovering Emerging Authors & Labs** (`Authors`): Identify leading research groups and prolific authors working on niche problems.
- **Ongoing Dissertation Monitoring** (`PhD`): Track new publications in your doctoral field throughout your PhD studies.
- **Interdisciplinary Research Mapping** (`Interdisciplinary`): Discover how adjacent scientific fields tackle similar research questions.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.researchrabbit.ai](https://www.researchrabbit.ai) |
| 📚 Documentation | [https://www.researchrabbit.ai/faq](https://www.researchrabbit.ai/faq) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
