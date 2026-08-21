---
name: WrenAI
slug: wrenai
category: Data
description: Open-source SQL AI agent with semantic modeling and business intelligence visualization.
creator: Canner Inc.
frameworks:
  - Semantic Data Agent
technologies:
  - Python
  - TypeScript
  - DuckDB
  - Relational Databases
tags:
  - data
  - sql
  - bi
  - analytics
status: active
openSource: true
website: https://getwren.ai
github: https://github.com/Canner/WrenAI
documentation: https://docs.getwren.ai
featured: false
---

# WrenAI

> Open-source SQL AI agent with semantic modeling and business intelligence visualization.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | Canner Inc. |
| **Primary Language** | Python |
| **Framework** | Semantic Data Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `wrenai` |

## Executive Overview & Architecture

**WrenAI** is an open-source SQL AI Agent and Semantic Engine for data analytics. Built to solve the limitations of standard Text-to-SQL tools that misunderstand business logic, WrenAI introduces a **Semantic Modeling Layer** (Wren Engine) that maps complex business definitions, metrics, and relationships—ensuring that generated SQL queries accurately reflect real enterprise KPIs.

## Core Architectural Pillars

- **Semantic Modeling Engine (MDL)** (`Semantic Core`): Declarative modeling language that defines business metrics, calculations, and relationships for LLMs.
- **Multi-Engine SQL Generation** (`Multi-Engine`): Generates dialect-specific SQL for DuckDB, Snowflake, BigQuery, PostgreSQL, and MySQL.
- **Interactive Verification & SQL Explanations** (`Explainability`): Explains generated SQL queries in plain English before execution.
- **Open Source (Apache 2.0)** (`Open Source`): Over 5,000 GitHub stars with active data engineering community.

## 5-Stage Execution Lifecycle

1. **Semantic Model Configuration** [`Modeling`]: Define table relationships, dimensions, and business metrics in WrenAI UI.
2. **Natural Language Question** [`Query`]: User asks business analytics question in web portal.
3. **Semantic Context Resolution** [`Resolution`]: Wren Engine maps question to defined business metrics and calculates joins.
4. **SQL Generation & Validation** [`Execution`]: Synthesizes optimized SQL query and executes against database.
5. **Chart & Data Delivery** [`Delivery`]: Renders data table, interactive chart, and plain English explanation.

## Key Capabilities

- **Business-Grounded Text-to-SQL** (`Text-to-SQL`): Generates SQL matching defined business KPIs and complex metric definitions.
- **Semantic Data Modeling UI** (`Modeling`): Visually model table relationships, custom metrics, and dimension hierarchies.
- **Plain English SQL Explanations** (`Explainability`): Explains how queries were constructed step-by-step for complete user confidence.
- **Automated Chart Visualization** (`Visualization`): Renders interactive visualization charts from query results.
- **Self-Hostable Docker Deployment** (`Self-Hosted`): Deploy on private servers with Docker Compose for total data privacy.
- **Multi-Model Support** (`Models`): Connects with OpenAI, Anthropic Claude, and local Ollama models.

## Integration & Deployment Topology

WrenAI deploys via Docker Compose (`docker compose up -d`). It connects with Snowflake, BigQuery, Postgres, MySQL, and DuckDB.

## Production Use Cases

- **Enterprise Self-Service Analytics** (`BI`): Allow marketing and finance teams to query complex enterprise metrics reliably.
- **Standardized Metric Governance** (`Governance`): Ensure that 'Monthly Active Users' and 'ARR' are calculated identically across all queries.
- **Automated Executive Reporting** (`Reporting`): Generate daily KPI briefings and charts directly from corporate data warehouses.
- **Data Warehouse Query Acceleration** (`Analytics`): Speed up SQL query writing for senior data analysts and analytics engineers.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://getwren.ai](https://getwren.ai) |
| 📦 GitHub | [https://github.com/Canner/WrenAI](https://github.com/Canner/WrenAI) |
| 📚 Documentation | [https://docs.getwren.ai](https://docs.getwren.ai) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
