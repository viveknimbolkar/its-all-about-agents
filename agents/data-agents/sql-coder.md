---
name: SQLCoder
slug: sql-coder
category: Data
description: Specialized open-weights foundation model and agent fine-tuned for complex SQL generation.
creator: Defog.ai
frameworks:
  - Specialized Text-to-SQL Model
technologies:
  - Python
  - PyTorch
  - vLLM
  - PostgreSQL / MySQL
tags:
  - data
  - sql
  - defog
  - open-weights
status: active
openSource: true
website: https://defog.ai
github: https://github.com/defog-ai/sqlcoder
documentation: https://github.com/defog-ai/sqlcoder#readme
featured: false
---

# SQLCoder

> Specialized open-weights foundation model and agent fine-tuned for complex SQL generation.

## Overview

SQLCoder is an open-source state-of-the-art LLM fine-tuned by Defog.ai specifically for translating natural language questions into clean, performant SQL queries. Outperforming general-purpose models like GPT-4 on complex database schema joins and subqueries, SQLCoder can be self-hosted on enterprise hardware for maximum data privacy.

## Capabilities

- ✅ High-accuracy SQL generation on complex joins, aggregations, and window functions
- ✅ Outperforms general LLMs on industry standard sql-eval benchmarks
- ✅ Available in 7B, 15B, and 34B parameter variants for edge and server deployment
- ✅ Fully self-hostable with vLLM, Ollama, and Hugging Face pipelines
- ✅ Supports PostgreSQL, MySQL, Snowflake, BigQuery, and SQLite syntax

## Use Cases

- **Self-Hosted Text-to-SQL Microservices**: Run high-throughput SQL generation inside private VPCs.
- **Natural Language Database Interfaces**: Power conversational search over enterprise data warehouses.
- **Complex Query Optimization**: Convert high-level business questions into optimized SQL scripts.
