---
name: Cortex AI
slug: cortex-ai
category: DevOps
description: Autonomous cloud governance and FinOps agent managing tag enforcement, idle resource cleanup, and AWS/GCP compliance.
creator: Cortex Cloud
frameworks:
  - Cloud Governance Agent
technologies:
  - Python
  - AWS SDK (Boto3)
  - GCP Cloud SDK
  - Terraform
tags:
  - devops
  - finops
  - cloud-governance
  - aws
  - gcp
status: active
openSource: false
website: https://cortex.io
documentation: https://docs.cortex.io
featured: false
---

# Cortex AI

> Autonomous cloud governance and FinOps agent managing tag enforcement, idle resource cleanup, and AWS/GCP compliance.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | DevOps |
| **Creator / Org** | Cortex Cloud |
| **Primary Language** | Python |
| **Framework** | Cloud Governance Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Proprietary / SaaS |
| **Deployment** | Cloud SaaS / API |
| **Status** | Active |
| **Slug** | `cortex-ai` |

## Executive Overview & Architecture

**Cortex AI** (Snowflake Cortex) is Snowflake's fully managed AI and LLM service embedded directly inside the Snowflake Data Cloud. Cortex AI allows enterprise data teams to build AI applications, execute sentiment analysis, translate text, and query unstructured documents using standard SQL functions.

## Core Architectural Pillars

- **SQL-Embedded LLM Functions** (`SQL AI`): Invoke frontier foundation models directly inside SQL queries (`SNOWFLAKE.CORTEX.COMPLETE(...)`).
- **Enterprise Data Governance & Security** (`Governance`): Processes data within Snowflake's secure boundary with zero data egress or third-party sharing.
- **Managed Cortex Search & RAG Service** (`Search RAG`): Fully managed hybrid vector and keyword search service for building internal RAG applications.
- **Multi-Model Frontier Ecosystem** (`Model Hub`): Host and run Claude 3.5, Llama 3, Mistral Large, and Snowflake Arctic models natively.

## 5-Stage Execution Lifecycle

1. **SQL Query / Prompt Ingestion** [`Query`]: Execute SQL query containing Cortex AI functions on enterprise tables.
2. **In-Warehouse Vector Search** [`Retrieval`]: Cortex Search retrieves relevant document chunks within Snowflake data perimeter.
3. **Serverless LLM Inference** [`Inference`]: Snowflake's managed GPU infrastructure executes foundation model inference.
4. **Relational Result Set Assembly** [`Assembly`]: Aggregates AI predictions into standard relational query result columns.
5. **Delivery to Dashboard / App** [`Delivery`]: Streams structured table data directly to BI tool or Streamlit app.

## Key Capabilities

- **SQL-Native LLM Generation** (`SQL LLM`): Call state-of-the-art language models directly in standard SQL SELECT queries.
- **Managed Document RAG (Cortex Search)** (`RAG`): Build scalable semantic search over millions of PDF and text documents in Snowflake.
- **Conversational BI (Cortex Analyst)** (`Conversational BI`): Enable business users to query Snowflake tables in plain English with verified accuracy.
- **Built-In ML Task Functions** (`Built-In AI`): One-line SQL functions for `TRANSLATE`, `SUMMARIZE`, `EXTRACT_ANSWER`, and `SENTIMENT`.
- **Zero Data Egress Security** (`Security`): Keep sensitive enterprise data entirely inside your compliant Snowflake perimeter.
- **Streamlit in Snowflake UI** (`Streamlit`): Build and deploy interactive generative AI applications using Python Streamlit.

## Integration & Deployment Topology

Snowflake Cortex is built directly into Snowflake Data Cloud. It connects with Python, SQL, and Streamlit.

## Production Use Cases

- **Enterprise Conversational BI** (`BI`): Empower non-technical business leaders to query enterprise data warehouses in plain English.
- **Automated Customer Feedback Sentiment Analysis** (`Customer Data`): Process millions of customer support tickets and reviews using one SQL query.
- **Secure Internal Document Search** (`RAG`): Build compliant RAG search over internal corporate contracts and policy PDFs.
- **Automated Multilingual Data Translation** (`Translation`): Translate international customer records across 10+ languages directly inside data tables.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://cortex.io](https://cortex.io) |
| 📚 Documentation | [https://docs.cortex.io](https://docs.cortex.io) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
