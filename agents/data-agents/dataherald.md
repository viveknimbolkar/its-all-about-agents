---
name: DataHerald
slug: dataherald
category: Data
description: Natural language to SQL engine for enterprise databases.
creator: DataHerald
frameworks:
  - LangChain
technologies:
  - Python
  - SQL
  - OpenAI
tags:
  - data
  - sql
  - natural-language
  - enterprise
status: active
openSource: true
website: https://www.dataherald.com
github: https://github.com/Dataherald/dataherald
documentation: https://docs.dataherald.com
featured: false
---

# DataHerald

> Natural language to SQL engine for enterprise databases.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | DataHerald |
| **Primary Language** | Python |
| **Framework** | LangChain |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `dataherald` |

## Executive Overview & Architecture

**DataHerald** is an enterprise open-source Text-to-SQL engine and API built for querying relational data warehouses with high precision. DataHerald features few-shot learning from verified SQL queries, automated database schema indexing, and confidence scoring algorithms to prevent hallucinations.

## Core Architectural Pillars

- **Few-Shot Dynamic SQL Retrieval** (`Few-Shot`): Retrieves the most relevant verified SQL query examples from vector memory to guide new query generation.
- **Confidence Scoring Engine** (`Confidence`): Calculates mathematical confidence scores for generated queries before execution.
- **Database Schema Auto-Scanner** (`Catalog`): Continuously scans database catalogs to maintain up-to-date schema definitions and column descriptions.
- **REST API & Admin Console** (`API`): Production-ready REST API for embedding natural language querying into third-party software.

## 5-Stage Execution Lifecycle

1. **Question Ingestion via API** [`API`]: Receives user question and target database ID via REST API.
2. **Few-Shot Context Retrieval** [`Retrieval`]: Retrieves relevant schema tables, column descriptions, and past verified SQL pairs.
3. **SQL Generation & Confidence Evaluation** [`Generation`]: Generates SQL query and calculates confidence score.
4. **Database Execution** [`Execution`]: Executes query on connected data warehouse.
5. **JSON Data Delivery** [`Delivery`]: Returns SQL query, execution results, and confidence score.

## Key Capabilities

- **High-Precision Text-to-SQL** (`Text-to-SQL`): Converts complex natural language queries into accurate SQL.
- **Confidence & Risk Scoring** (`Safety`): Flags low-confidence queries for human review before execution.
- **Continuous Learning from DBA Feedback** (`Learning`): DBA feedback and verified queries are automatically indexed to improve accuracy.
- **Multi-Database Support** (`Databases`): Native connectors for PostgreSQL, MySQL, Snowflake, BigQuery, and SQL Server.
- **REST API & Python SDK** (`SDK`): Easily integrate natural language database querying into enterprise apps.
- **Open Source (Apache 2.0)** (`Open Source`): Enterprise open-source Text-to-SQL platform on GitHub.

## Integration & Deployment Topology

DataHerald deploys via Docker Compose. It connects with major data warehouses and LLM providers.

## Production Use Cases

- **Embedded Product Analytics** (`SaaS`): Embed conversational analytics inside B2B SaaS software.
- **Enterprise BI Chatbots** (`Chatbots`): Deploy internal Slack and Teams bots for conversational database querying.
- **Automated Data Extraction APIs** (`Backend`): Generate structured datasets from natural language requests in backend services.
- **SQL Query Generation Assistance** (`Productivity`): Accelerate query authoring for software developers and business analysts.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://www.dataherald.com](https://www.dataherald.com) |
| 📦 GitHub | [https://github.com/Dataherald/dataherald](https://github.com/Dataherald/dataherald) |
| 📚 Documentation | [https://docs.dataherald.com](https://docs.dataherald.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
