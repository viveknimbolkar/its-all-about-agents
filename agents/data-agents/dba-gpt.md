---
name: DBA-GPT
slug: dba-gpt
category: Data
description: Autonomous database administrator agent for automated query optimization, index tuning, and performance anomaly triage.
creator: Database Intelligence Labs
frameworks:
  - Autonomous Database Administrator Agent
technologies:
  - Python
  - PostgreSQL / MySQL
  - EXPLAIN ANALYZE
  - pg_stat_statements
tags:
  - data
  - database
  - dba
  - performance
  - optimization
status: active
openSource: true
website: https://github.com/eosphoros-ai/DB-GPT
github: https://github.com/eosphoros-ai/DB-GPT
documentation: https://docs.dbgpt.site
featured: false
---

# DBA-GPT

> Autonomous database administrator agent for automated query optimization, index tuning, and performance anomaly triage.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Data |
| **Creator / Org** | Database Intelligence Labs |
| **Primary Language** | Python |
| **Framework** | Autonomous Database Administrator Agent |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `dba-gpt` |

## Executive Overview & Architecture

**DBA-GPT** is an open-source AI database administrator agent designed for automated database monitoring, query optimization, slow query diagnosis, index recommendation, and parameter tuning across PostgreSQL and MySQL databases.

## Core Architectural Pillars

- **Database Telemetry & Metric Collector** (`Telemetry`): Continuously monitors CPU, memory, IOPS, connection pools, and query latency.
- **Slow Query & Execution Plan Analyzer** (`Query Plan`): Parses `EXPLAIN ANALYZE` output to identify sequential scans, missing indexes, and buffer bloat.
- **Automated Index & Tuning Engine** (`Optimization`): Recommends B-Tree/GIN indexes and kernel parameter adjustments.
- **Safe Verification Sandbox** (`Safety`): Simulates index creation and tuning in shadow environments before production deployment.

## 5-Stage Execution Lifecycle

1. **Telemetry Collection** [`Monitoring`]: DBA-GPT collects performance metrics and slow query logs from database.
2. **Execution Plan Analysis** [`Analysis`]: Runs `EXPLAIN ANALYZE` on slow queries to identify bottlenecks.
3. **Optimization Formulation** [`Optimization`]: LLM designs indexing strategy or SQL rewrite recommendation.
4. **Shadow Verification** [`Validation`]: Tests proposed optimization in isolated shadow database to verify speedup.
5. **Actionable Report** [`Delivery`]: Delivers SQL index creation scripts and estimated performance improvement.

## Key Capabilities

- **Automated Slow Query Diagnosis** (`Slow Query`): Analyzes execution plans and pinpoints the exact cause of slow query performance.
- **Smart Index Recommendations** (`Indexing`): Suggests optimal index structures to eliminate sequential table scans.
- **Database Parameter Auto-Tuning** (`Tuning`): Recommends configuration parameter adjustments (shared_buffers, work_mem) for workloads.
- **Real-Time Anomaly Alerts** (`Alerts`): Detects connection spikes, lock contention, and high CPU usage.
- **PostgreSQL & MySQL Support** (`Databases`): Supports PostgreSQL, MySQL, MariaDB, and cloud RDS instances.
- **Open Source (Apache 2.0)** (`Open Source`): Open-source autonomous DBA platform.

## Integration & Deployment Topology

DBA-GPT deploys via Docker or Python. It connects to PostgreSQL and MySQL databases.

## Production Use Cases

- **Automated Slow Query Troubleshooting** (`Troubleshooting`): Diagnose production slow query alerts without hours of manual EXPLAIN plan reading.
- **Database Index Optimization** (`Indexing`): Identify redundant indexes and create missing composite indexes.
- **Cloud RDS Cost Optimization** (`Cost Savings`): Optimize database workloads to reduce required CPU and memory instance sizing.
- **Continuous Database Health Auditing** (`Auditing`): Run automated nightly audits of database configurations and bloat.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT) |
| 📦 GitHub | [https://github.com/eosphoros-ai/DB-GPT](https://github.com/eosphoros-ai/DB-GPT) |
| 📚 Documentation | [https://docs.dbgpt.site](https://docs.dbgpt.site) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
