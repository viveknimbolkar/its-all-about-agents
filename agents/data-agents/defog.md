---
name: Defog
slug: defog
category: Data
description: Open-source enterprise natural language to SQL engine integrating with Snowflake, Postgres, and BigQuery.
creator: Defog.ai
frameworks:
  - Enterprise Text-to-SQL Agent
technologies:
  - Python
  - SQLCoder Models
  - PostgreSQL / Snowflake / BigQuery
  - FastEmbed
tags:
  - data
  - text-to-sql
  - enterprise
  - sqlcoder
  - open-source
status: active
openSource: true
website: https://defog.ai
github: https://github.com/defog-ai/sqlcoder
documentation: https://docs.defog.ai
featured: true
---

# Defog

> Open-source enterprise natural language to SQL engine integrating with Snowflake, Postgres, and BigQuery.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | Defog.ai |
| **Primary Language** | Python |
| **Framework** | Enterprise Text-to-SQL Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `defog` |

## Executive Overview & Architecture

**Defog** is an open-source Text-to-SQL research lab and platform, creator of the renowned **SQLCoder** model family. Defog fine-tunes state-of-the-art open-weights models specifically on SQL generation, achieving accuracy on par with or exceeding GPT-4o while running completely on-premises.

## Core Architectural Pillars

- **SQLCoder Fine-Tuned Model Weights** (`SQLCoder`): State-of-the-art open weights models (SQLCoder-70B, 34B, 7B) trained exclusively on SQL generation.
- **Schema Masking & Data Privacy** (`Privacy`): Never sends underlying database table data to models—only metadata schemas.
- **Dialect-Specific SQL Optimization** (`Dialects`): Generates native SQL syntax for PostgreSQL, MySQL, Snowflake, BigQuery, and Redshift.
- **Self-Hostable On-Premises Engine** (`Self-Hosted`): Deploy on private GPU infrastructure with zero external network traffic.

## 5-Stage Execution Lifecycle

1. **Question & Schema Ingestion** [`Input`]: Receives user question and database DDL schema.
2. **Schema Preprocessing** [`Preprocessing`]: Filters relevant tables and columns to optimize prompt tokens.
3. **SQLCoder Model Inference** [`Inference`]: SQLCoder generates optimized, dialect-specific SQL query.
4. **Syntax Validation** [`Validation`]: Validates SQL syntax and ensures compliance with dialect rules.
5. **SQL Delivery** [`Delivery`]: Returns executable SQL query ready for database execution.

## Key Capabilities

- **Top-Tier SQL Accuracy** (`Accuracy`): Matches and exceeds GPT-4o on standardized Text-to-SQL benchmarks.
- **100% On-Premises Privacy** (`Privacy`): Deploy SQLCoder weights locally with vLLM for total data sovereignty.
- **Complex Join & Subquery Generation** (`Complex SQL`): Handles intricate multi-table joins, window functions, and aggregations.
- **Multi-Dialect Support** (`Dialects`): Supports Postgres, MySQL, Snowflake, BigQuery, Redshift, and Databricks.
- **Open Weights on Hugging Face** (`Open Weights`): Freely downloadable model weights under open research and commercial licenses.
- **Python & TypeScript SDKs** (`SDKs`): Client libraries for integrating Defog into web applications.

## Integration & Deployment Topology

Defog models run via vLLM, Ollama, Hugging Face, or Defog's cloud API.

## Production Use Cases

- **Private Financial & Healthcare Analytics** (`Security`): Query sensitive patient or financial databases on-premises with zero cloud exposure.
- **Automated Data Pipeline Authoring** (`Data Pipelines`): Generate complex SQL transformation scripts for dbt and data pipelines.
- **Self-Service Business Reporting** (`BI`): Enable non-technical employees to generate verified SQL reports.
- **Embedded App Analytics** (`SaaS`): Integrate natural language querying into enterprise B2B applications.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://defog.ai](https://defog.ai) |
| 📦 GitHub | [https://github.com/defog-ai/sqlcoder](https://github.com/defog-ai/sqlcoder) |
| 📚 Documentation | [https://docs.defog.ai](https://docs.defog.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
