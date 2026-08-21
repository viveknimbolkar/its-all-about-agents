---
name: Vanna.ai
slug: vanna
category: Data
description: Open-source Python RAG framework for SQL generation, database chat, and automated data visualization.
creator: Vanna.ai
frameworks:
  - Text-to-SQL RAG Engine
technologies:
  - Python
  - PostgreSQL / Snowflake / BigQuery
  - ChromaDB / Pinecone
  - Plotly
tags:
  - data
  - sql
  - text-to-sql
  - database
  - rag
status: active
openSource: true
website: https://vanna.ai
github: https://github.com/vanna-ai/vanna
documentation: https://vanna.ai/docs
featured: true
---

# Vanna.ai

> Open-source Python RAG framework for SQL generation, database chat, and automated data visualization.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | Vanna.ai |
| **Primary Language** | Python |
| **Framework** | Text-to-SQL RAG Engine |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `vanna` |

## Executive Overview & Architecture

**Vanna.ai** is an open-source, RAG-based AI framework for accurate SQL generation against relational databases and data warehouses with over 10,000 GitHub stars. Unlike generic LLMs that hallucinate table names and invalid SQL joins, Vanna trains a specialized vector index on your database schema (DDL statements, documentation, queries, and question-SQL pairs)—enabling precision Text-to-SQL generation with zero schema hallucination.

## Core Architectural Pillars

- **RAG-Based Schema Context Engine** (`RAG Core`): Indexes DDLs, documentation, and verified SQL pairs into Chroma/Qdrant/Pinecone to ground SQL generation in real database schemas.
- **Deterministic SQL Execution & Self-Correction** (`Execution`): Executes generated queries against live databases; captures SQL syntax/type errors and auto-corrects queries iteratively.
- **Database & Warehouse Connectors** (`Connectors`): Native connectors for Snowflake, BigQuery, PostgreSQL, MySQL, DuckDB, Oracle, and ClickHouse.
- **Open Source Python Package** (`Open Source`): Over 10,000 GitHub stars and deployed in enterprise BI dashboards worldwide.

## 5-Stage Execution Lifecycle

1. **Question Ingestion** [`Input`]: User enters natural language business query.
2. **Schema Context Retrieval** [`Retrieval`]: Queries vector database for relevant DDLs, docs, and similar SQL queries.
3. **SQL Generation** [`Generation`]: LLM crafts database-specific SQL query adhering to schema constraints.
4. **Query Execution** [`Execution`]: Executes SQL query against connected database and checks for errors.
5. **Data & Chart Output** [`Delivery`]: Returns data table and interactive Plotly chart visualization.

## Key Capabilities

- **Accurate Text-to-SQL** (`Text-to-SQL`): Converts natural language business questions into complex, multi-join SQL queries.
- **Continuous Learning Loop** (`Learning`): Saves verified question-SQL pairs back into vector storage to improve accuracy over time.
- **Automated Data Visualization** (`Plotting`): Generates interactive Plotly charts directly from executed query results.
- **Self-Hostable & Air-Gapped** (`Privacy`): Deploy on-premises with local Ollama models and private vector stores.
- **Web UI & Slack Bot Integration** (`Integrations`): Built-in Streamlit/Flask web UI and Slack/Teams bot connectors.
- **Model-Agnostic LLM Routing** (`Models`): Supports OpenAI, Anthropic, Google Gemini, and local open-source models.

## Integration & Deployment Topology

Vanna installs via pip (`pip install vanna`). It connects with Snowflake, BigQuery, Postgres, MySQL, and major LLMs.

## Production Use Cases

- **Self-Service Business Intelligence** (`BI`): Empower non-technical teams to query company databases using plain English.
- **Automated Executive Reporting** (`Reporting`): Generate daily revenue, churn, and conversion charts directly from data warehouses.
- **Complex SQL Query Optimization** (`SQL Tuning`): Translate legacy SQL queries into optimized, modern dialect equivalents.
- **Embedded Analytics in SaaS** (`SaaS`): Embed natural language data exploration directly inside customer-facing web apps.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://vanna.ai](https://vanna.ai) |
| 📦 GitHub | [https://github.com/vanna-ai/vanna](https://github.com/vanna-ai/vanna) |
| 📚 Documentation | [https://vanna.ai/docs](https://vanna.ai/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
