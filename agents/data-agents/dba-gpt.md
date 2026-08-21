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

## Overview

DBA-GPT is an open-source autonomous database administration agent that monitors relational databases (PostgreSQL, MySQL, MariaDB). By analyzing `pg_stat_statements`, slow query logs, and execution plans (`EXPLAIN ANALYZE`), DBA-GPT detects performance bottlenecks, generates optimal indexing recommendations, and triages locks and resource contention.

## Capabilities

- ✅ Automated slow query analysis and execution plan bottleneck diagnosis
- ✅ Index recommendation engine minimizing table scans and memory bloat
- ✅ Lock contention, deadlocks, and connection pool exhaustion detection
- ✅ Configuration parameter tuning for buffer pools and shared memory
- ✅ Safe dry-run testing environment before applying schema changes

## Use Cases

- **Autonomous Slow Query Optimization**: Diagnose why specific queries take 10x longer and generate missing indices.
- **Database Health & Capacity Audits**: Triage recurring spikes in CPU, disk IOPS, and lock contention.
- **Automated Schema Migration Review**: Review proposed migration DDL scripts for locking hazards and performance regressions.
