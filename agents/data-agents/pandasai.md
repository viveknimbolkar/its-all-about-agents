---
name: PandasAI
slug: pandasai
category: Data
description: Chat with your data using natural language — query DataFrames conversationally.
creator: Gabriele Venturi
frameworks:
  - Custom Framework
technologies:
  - Python
  - Pandas
  - OpenAI
tags:
  - data
  - pandas
  - natural-language
  - analytics
status: active
openSource: true
website: https://pandas-ai.com
github: https://github.com/sinaptik-ai/pandas-ai
documentation: https://docs.pandas-ai.com
featured: false
---

# PandasAI

> Chat with your data using natural language — query DataFrames conversationally.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | Gabriele Venturi |
| **Primary Language** | Python |
| **Framework** | Autonomous Core |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `pandasai` |

## Executive Overview & Architecture

**PandasAI** is an open-source conversational data analysis library that brings generative AI capabilities to standard pandas DataFrames with over 12,000 GitHub stars. PandasAI allows data scientists, analysts, and business users to interact with datasets using plain English—generating statistical summaries, conversational insights, data cleaning steps, and interactive visualization charts.

## Core Architectural Pillars

- **Conversational DataFrame API** (`DataFrame Core`): Wraps pandas and polars DataFrames into conversational objects that execute natural language queries.
- **Sandboxed Code Execution Engine** (`Execution`): Generates and executes Python/pandas code in isolated environments with automatic error correction.
- **Automated Data Visualization Engine** (`Plotting`): Generates Matplotlib, Seaborn, and Plotly charts automatically based on query requirements.
- **Multi-Source Data Connectors** (`Connectors`): Connects to CSV, Excel, PostgreSQL, MySQL, Snowflake, BigQuery, and Databricks.

## 5-Stage Execution Lifecycle

1. **DataFrame Initialization** [`Init`]: Load dataset into `SmartDataframe(df, config=...)`.
2. **Query Ingestion** [`Query`]: User enters natural language analytical query (`df.chat('plot sales by region')`).
3. **Python Code Generation** [`Generation`]: LLM generates precise pandas/matplotlib Python code.
4. **Sandboxed Code Execution** [`Execution`]: Executes pandas code on local dataframe; auto-fixes code if exceptions occur.
5. **Result / Chart Display** [`Delivery`]: Returns numerical answer, updated dataframe, or interactive chart.

## Key Capabilities

- **Natural Language Data Querying** (`NLP`): Ask questions like 'What was the average revenue per customer in Q3?' on DataFrames.
- **Automated Chart Generation** (`Visualization`): Generates line graphs, bar charts, heatmaps, and scatter plots automatically.
- **Data Cleaning & Imputation** (`Data Cleaning`): Identify missing values, handle outliers, and normalize columns with plain English prompts.
- **Privacy-Preserving Schema Mode** (`Privacy`): Sends only dataframe column schemas to LLMs—ensuring sensitive raw data never leaves your server.
- **Multi-DataFrame Joins** (`Joins`): Join, merge, and analyze relationships across multiple datasets simultaneously.
- **Open Source (MIT)** (`Open Source`): Over 12,000 GitHub stars with active data science adoption.

## Integration & Deployment Topology

PandasAI installs via pip (`pip install pandasai`). It connects with OpenAI, Anthropic, Gemini, and local Ollama models.

## Production Use Cases

- **Interactive Exploratory Data Analysis (EDA)** (`Data Science`): Accelerate exploratory data analysis and hypothesis testing on new datasets.
- **Automated Executive Dashboards** (`Reporting`): Generate ad-hoc charts and metric summaries for executive presentations.
- **Data Cleaning & Transformation** (`Data Prep`): Clean messy survey data, standardize phone numbers, and handle missing values.
- **Embedded Business Intelligence** (`BI`): Embed conversational data querying directly inside internal company web portals.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://pandas-ai.com](https://pandas-ai.com) |
| 📦 GitHub | [https://github.com/sinaptik-ai/pandas-ai](https://github.com/sinaptik-ai/pandas-ai) |
| 📚 Documentation | [https://docs.pandas-ai.com](https://docs.pandas-ai.com) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
