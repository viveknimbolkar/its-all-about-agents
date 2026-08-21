---
name: DuckDB-NSQL
slug: duckdb-nsql
category: Data
description: Specialized 7B open model and agent fine-tuned for high-performance DuckDB SQL generation.
creator: MotherDuck & NumbersStation
frameworks:
  - Specialized SQL Agent
technologies:
  - Python
  - DuckDB
  - PyTorch
  - vLLM
tags:
  - data
  - duckdb
  - sql
  - local
status: active
openSource: true
website: https://motherduck.com
github: https://github.com/NumbersStationAI/DuckDB-NSQL
documentation: https://motherduck.com/blog/duckdb-nsql-text-to-sql-llm/
featured: false
---

# DuckDB-NSQL

> Specialized 7B open model and agent fine-tuned for high-performance DuckDB SQL generation.

## Overview

DuckDB-NSQL is an open-source 7B parameter foundation model and agent fine-tuned specifically for DuckDB SQL syntax by Numbers Station and MotherDuck. It translates natural language questions into fast, in-memory analytical SQL queries optimized for Parquet, CSV, and embedded OLAP databases.

## Capabilities

- ✅ Fine-tuned specifically on DuckDB dialect extensions (UNION BY NAME, ASOF joins)
- ✅ Direct querying of local Parquet, JSON, and CSV files in memory
- ✅ Runs locally on consumer laptops via Ollama and vLLM
- ✅ High accuracy on OLAP analytical aggregations
- ✅ Zero external data egress required for analytics

## Use Cases

- **Local Analytical Inquiries**: Query massive local Parquet and CSV files in natural language.
- **Embedded Analytics in Applications**: Add conversational SQL to desktop applications.
- **Data Lakehouse Exploration**: Query remote S3 Parquet tables with zero data transfer fees.
