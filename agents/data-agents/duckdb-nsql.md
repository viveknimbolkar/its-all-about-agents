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

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | MotherDuck & NumbersStation |
| **Primary Language** | Python |
| **Framework** | Specialized SQL Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Local / Air-Gapped |
| **Status** | Active |
| **Slug** | `duckdb-nsql` |

## Executive Overview & Architecture

**DuckDB-NSQL** is an open-source 7B parameter Text-to-SQL model developed by MotherDuck and Numbers Station. Specifically fine-tuned for DuckDB SQL syntax, analytical functions, and parquet file querying, DuckDB-NSQL enables fast, local analytics over files and databases.

## Core Architectural Pillars

- **DuckDB-Specialized Fine-Tuning** (`DuckDB Core`): Fine-tuned on thousands of DuckDB SQL examples, window functions, and parquet queries.
- **Local In-Memory Analytical Execution** (`DuckDB`): Executes queries inside ultra-fast DuckDB in-memory database with zero database server setup.
- **Parquet & CSV Direct Querying** (`Parquet`): Queries local and S3 Parquet, CSV, and JSON files directly without ETL loading.
- **Open Weights on Hugging Face** (`Open Weights`): Available under Apache 2.0 license for private local deployment.

## 5-Stage Execution Lifecycle

1. **Query Ingestion** [`Input`]: User enters analytical question about local CSV or Parquet file.
2. **Schema Inspection** [`Schema`]: DuckDB inspects schema of target file (`DESCRIBE SELECT * FROM 'data.parquet'`).
3. **DuckDB-NSQL Inference** [`Inference`]: Model generates optimized DuckDB SQL query.
4. **In-Memory Execution** [`Execution`]: DuckDB executes query in milliseconds.
5. **Data Delivery** [`Delivery`]: Returns query results as dataframe or CSV.

## Key Capabilities

- **DuckDB-Specific Syntax Generation** (`DuckDB SQL`): Generates native DuckDB syntax (e.g. `FROM 'file.parquet'`, `PIVOT`, list comprehensions).
- **Local File Analytics** (`File Analytics`): Query local CSV and Parquet files instantly from natural language prompts.
- **Lightweight 7B Parameter Footprint** (`Efficiency`): Runs on consumer GPUs and Apple Silicon with Ollama or vLLM.
- **Zero Database Infrastructure** (`Embedded`): Pair with DuckDB for complete embedded analytics without server setup.
- **Fast Execution Speed** (`Speed`): Low-latency SQL generation optimized for interactive data exploration.
- **Open Source (Apache 2.0)** (`Open Source`): Created by MotherDuck and Numbers Station.

## Integration & Deployment Topology

DuckDB-NSQL runs via Hugging Face, vLLM, or Ollama. It integrates natively with Python DuckDB (`import duckdb`).

## Production Use Cases

- **Local Parquet & Data Lake Analytics** (`Parquet`): Query massive Parquet datasets on your laptop using natural language.
- **Embedded Desktop Analytics Tools** (`Desktop`): Build desktop analytics tools that query local files with zero server infrastructure.
- **Ad-Hoc Data Exploration** (`Exploration`): Explore unfamiliar CSV datasets without writing boilerplate SQL queries.
- **Edge & Offline Data Analysis** (`Edge`): Run fully functional AI analytics on edge devices and offline laptops.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://motherduck.com](https://motherduck.com) |
| 📦 GitHub | [https://github.com/NumbersStationAI/DuckDB-NSQL](https://github.com/NumbersStationAI/DuckDB-NSQL) |
| 📚 Documentation | [https://motherduck.com/blog/duckdb-nsql-text-to-sql-llm/](https://motherduck.com/blog/duckdb-nsql-text-to-sql-llm/) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
