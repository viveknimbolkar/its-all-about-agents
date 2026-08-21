import type { AgentExtendedInfo } from "./types";

export const dataResearchAgentsRegistry: Record<string, AgentExtendedInfo> = {
  "vanna": {
  "longDescription": "**Vanna.ai** is an open-source, RAG-based AI framework for accurate SQL generation against relational databases and data warehouses with over 10,000 GitHub stars. Unlike generic LLMs that hallucinate table names and invalid SQL joins, Vanna trains a specialized vector index on your database schema (DDL statements, documentation, queries, and question-SQL pairs)—enabling precision Text-to-SQL generation with zero schema hallucination.",
  "architecturePillars": [
    {
      "title": "RAG-Based Schema Context Engine",
      "description": "Indexes DDLs, documentation, and verified SQL pairs into Chroma/Qdrant/Pinecone to ground SQL generation in real database schemas.",
      "badge": "RAG Core"
    },
    {
      "title": "Deterministic SQL Execution & Self-Correction",
      "description": "Executes generated queries against live databases; captures SQL syntax/type errors and auto-corrects queries iteratively.",
      "badge": "Execution"
    },
    {
      "title": "Database & Warehouse Connectors",
      "description": "Native connectors for Snowflake, BigQuery, PostgreSQL, MySQL, DuckDB, Oracle, and ClickHouse.",
      "badge": "Connectors"
    },
    {
      "title": "Open Source Python Package",
      "description": "Over 10,000 GitHub stars and deployed in enterprise BI dashboards worldwide.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Accurate Text-to-SQL",
      "description": "Converts natural language business questions into complex, multi-join SQL queries.",
      "tag": "Text-to-SQL"
    },
    {
      "title": "Continuous Learning Loop",
      "description": "Saves verified question-SQL pairs back into vector storage to improve accuracy over time.",
      "tag": "Learning"
    },
    {
      "title": "Automated Data Visualization",
      "description": "Generates interactive Plotly charts directly from executed query results.",
      "tag": "Plotting"
    },
    {
      "title": "Self-Hostable & Air-Gapped",
      "description": "Deploy on-premises with local Ollama models and private vector stores.",
      "tag": "Privacy"
    },
    {
      "title": "Web UI & Slack Bot Integration",
      "description": "Built-in Streamlit/Flask web UI and Slack/Teams bot connectors.",
      "tag": "Integrations"
    },
    {
      "title": "Model-Agnostic LLM Routing",
      "description": "Supports OpenAI, Anthropic, Google Gemini, and local open-source models.",
      "tag": "Models"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Question Ingestion",
      "description": "User enters natural language business query.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Schema Context Retrieval",
      "description": "Queries vector database for relevant DDLs, docs, and similar SQL queries.",
      "badge": "Retrieval"
    },
    {
      "step": 3,
      "title": "SQL Generation",
      "description": "LLM crafts database-specific SQL query adhering to schema constraints.",
      "badge": "Generation"
    },
    {
      "step": 4,
      "title": "Query Execution",
      "description": "Executes SQL query against connected database and checks for errors.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Data & Chart Output",
      "description": "Returns data table and interactive Plotly chart visualization.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Vanna installs via pip (`pip install vanna`). It connects with Snowflake, BigQuery, Postgres, MySQL, and major LLMs.",
  "useCases": [
    {
      "title": "Self-Service Business Intelligence",
      "description": "Empower non-technical teams to query company databases using plain English.",
      "badge": "BI"
    },
    {
      "title": "Automated Executive Reporting",
      "description": "Generate daily revenue, churn, and conversion charts directly from data warehouses.",
      "badge": "Reporting"
    },
    {
      "title": "Complex SQL Query Optimization",
      "description": "Translate legacy SQL queries into optimized, modern dialect equivalents.",
      "badge": "SQL Tuning"
    },
    {
      "title": "Embedded Analytics in SaaS",
      "description": "Embed natural language data exploration directly inside customer-facing web apps.",
      "badge": "SaaS"
    }
  ]
},
  "open-interpreter": {
  "longDescription": "**Open Interpreter** is an open-source, local-first autonomous code execution and computer interface agent with over 56,000 GitHub stars. Operating directly in your terminal or via the lightweight 01 hardware, OpenInterpreter allows language models to run Python, JavaScript, Shell, and AppleScript code locally on your computer—letting you analyze data, manipulate files, control desktop apps, and automate workflows.",
  "architecturePillars": [
    {
      "title": "Local Subprocess Execution Engine",
      "description": "Executes generated Python, JS, and Bash code directly inside local terminal subprocesses with live streaming.",
      "badge": "Execution Core"
    },
    {
      "title": "Interactive Computer Vision & GUI Control",
      "description": "Uses vision models (OSWorld protocol) to view screens, click coordinates, and control desktop applications.",
      "badge": "Computer API"
    },
    {
      "title": "Local & Offline Model Support",
      "description": "Runs completely offline with local Ollama, LM Studio, or llama.cpp models for total data sovereignty.",
      "badge": "Privacy"
    },
    {
      "title": "01 Light Open-Hardware Protocol",
      "description": "Supports dedicated voice-first open-source hardware devices for ambient computer control.",
      "badge": "Hardware"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Local Code Execution",
      "description": "Runs Python, JavaScript, and Bash scripts directly on your local machine with user confirmation.",
      "tag": "Local Code"
    },
    {
      "title": "Data Analysis & Visualization",
      "description": "Cleans large datasets, executes statistical models, and plots charts locally.",
      "tag": "Analytics"
    },
    {
      "title": "File & Media Manipulation",
      "description": "Convert, crop, edit, and batch-process video, audio, PDFs, and images.",
      "tag": "Media"
    },
    {
      "title": "Desktop Application Automation",
      "description": "Control browser windows, spreadsheets, and system settings via OS automation.",
      "tag": "OS Control"
    },
    {
      "title": "Safe Human-in-the-Loop Confirmation",
      "description": "Asks for confirmation before executing shell commands or code modifications.",
      "tag": "Safety"
    },
    {
      "title": "Open Source (AGPL-3.0)",
      "description": "Over 56,000 GitHub stars and one of the fastest-growing AI developer tools.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "User Command Ingestion",
      "description": "User enters natural language command in terminal or voice interface.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Code Synthesis",
      "description": "LLM writes Python, JS, or Bash code to accomplish the objective.",
      "badge": "Synthesis"
    },
    {
      "step": 3,
      "title": "User Approval Gate",
      "description": "Displays proposed code and requests execution confirmation.",
      "badge": "Approval"
    },
    {
      "step": 4,
      "title": "Local Subprocess Execution",
      "description": "Runs code locally, streaming stdout, stderr, and output plots in real time.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Result Synthesis",
      "description": "Summarizes execution output and verifies task completion.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Open Interpreter installs via pip (`pip install open-interpreter`) and launches with `interpreter`. It connects with OpenAI, Anthropic, and local Ollama.",
  "useCases": [
    {
      "title": "Local Data Analytics & Charting",
      "description": "Analyze gigabyte-scale CSV files locally without uploading private data to the cloud.",
      "badge": "Data"
    },
    {
      "title": "Automated Batch Video & Audio Editing",
      "description": "Use ffmpeg via natural language to trim, convert, and compress hundreds of video files.",
      "badge": "Media"
    },
    {
      "title": "Browser & Desktop Task Automation",
      "description": "Automate repetitive data transfers between Excel spreadsheets and web portals.",
      "badge": "RPA"
    },
    {
      "title": "Developer Scripting & Environment Setup",
      "description": "Automate complex development environment configuration and package installations.",
      "badge": "DevOps"
    }
  ]
},
  "pandasai": {
  "longDescription": "**PandasAI** is an open-source conversational data analysis library that brings generative AI capabilities to standard pandas DataFrames with over 12,000 GitHub stars. PandasAI allows data scientists, analysts, and business users to interact with datasets using plain English—generating statistical summaries, conversational insights, data cleaning steps, and interactive visualization charts.",
  "architecturePillars": [
    {
      "title": "Conversational DataFrame API",
      "description": "Wraps pandas and polars DataFrames into conversational objects that execute natural language queries.",
      "badge": "DataFrame Core"
    },
    {
      "title": "Sandboxed Code Execution Engine",
      "description": "Generates and executes Python/pandas code in isolated environments with automatic error correction.",
      "badge": "Execution"
    },
    {
      "title": "Automated Data Visualization Engine",
      "description": "Generates Matplotlib, Seaborn, and Plotly charts automatically based on query requirements.",
      "badge": "Plotting"
    },
    {
      "title": "Multi-Source Data Connectors",
      "description": "Connects to CSV, Excel, PostgreSQL, MySQL, Snowflake, BigQuery, and Databricks.",
      "badge": "Connectors"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Natural Language Data Querying",
      "description": "Ask questions like 'What was the average revenue per customer in Q3?' on DataFrames.",
      "tag": "NLP"
    },
    {
      "title": "Automated Chart Generation",
      "description": "Generates line graphs, bar charts, heatmaps, and scatter plots automatically.",
      "tag": "Visualization"
    },
    {
      "title": "Data Cleaning & Imputation",
      "description": "Identify missing values, handle outliers, and normalize columns with plain English prompts.",
      "tag": "Data Cleaning"
    },
    {
      "title": "Privacy-Preserving Schema Mode",
      "description": "Sends only dataframe column schemas to LLMs—ensuring sensitive raw data never leaves your server.",
      "tag": "Privacy"
    },
    {
      "title": "Multi-DataFrame Joins",
      "description": "Join, merge, and analyze relationships across multiple datasets simultaneously.",
      "tag": "Joins"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Over 12,000 GitHub stars with active data science adoption.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "DataFrame Initialization",
      "description": "Load dataset into `SmartDataframe(df, config=...)`.",
      "badge": "Init"
    },
    {
      "step": 2,
      "title": "Query Ingestion",
      "description": "User enters natural language analytical query (`df.chat('plot sales by region')`).",
      "badge": "Query"
    },
    {
      "step": 3,
      "title": "Python Code Generation",
      "description": "LLM generates precise pandas/matplotlib Python code.",
      "badge": "Generation"
    },
    {
      "step": 4,
      "title": "Sandboxed Code Execution",
      "description": "Executes pandas code on local dataframe; auto-fixes code if exceptions occur.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Result / Chart Display",
      "description": "Returns numerical answer, updated dataframe, or interactive chart.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "PandasAI installs via pip (`pip install pandasai`). It connects with OpenAI, Anthropic, Gemini, and local Ollama models.",
  "useCases": [
    {
      "title": "Interactive Exploratory Data Analysis (EDA)",
      "description": "Accelerate exploratory data analysis and hypothesis testing on new datasets.",
      "badge": "Data Science"
    },
    {
      "title": "Automated Executive Dashboards",
      "description": "Generate ad-hoc charts and metric summaries for executive presentations.",
      "badge": "Reporting"
    },
    {
      "title": "Data Cleaning & Transformation",
      "description": "Clean messy survey data, standardize phone numbers, and handle missing values.",
      "badge": "Data Prep"
    },
    {
      "title": "Embedded Business Intelligence",
      "description": "Embed conversational data querying directly inside internal company web portals.",
      "badge": "BI"
    }
  ]
},
  "db-gpt": {
  "longDescription": "**DB-GPT** is an open-source AI-native data application development framework with multi-agent orchestration and multi-model management, with over 15,000 GitHub stars. Built around the concept of Data-Driven Multi-Agents, DB-GPT enables developers to build intelligent database agents, text-to-SQL engines, RAG pipelines, and automated business intelligence dashboards with complete data privacy.",
  "architecturePillars": [
    {
      "title": "Data-Driven Multi-Agent Framework (AWEL)",
      "description": "Agentic Workflow Expression Language for orchestrating multi-agent database reasoning.",
      "badge": "AWEL Core"
    },
    {
      "title": "Multi-Model & Private LLM Management",
      "description": "Unified gateway supporting private on-premises models (vLLM, Ollama, FastChat) and cloud APIs.",
      "badge": "Model Hub"
    },
    {
      "title": "Multi-Source Database Knowledge Graph",
      "description": "Indexes relational databases, data warehouses, vector stores, and unstructured documents.",
      "badge": "Data Graph"
    },
    {
      "title": "100% On-Premises Privacy & Security",
      "description": "Deploy on private GPU clusters with zero external cloud dependencies.",
      "badge": "Privacy"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Text-to-SQL & Chat-with-Data",
      "description": "Query SQL databases, data warehouses, and Excel sheets with natural language.",
      "tag": "Text-to-SQL"
    },
    {
      "title": "Automated BI Dashboard Generation",
      "description": "Generates dynamic interactive analytics dashboards from database queries.",
      "tag": "BI Dashboards"
    },
    {
      "title": "Agentic Workflow Studio",
      "description": "Build complex multi-agent data analysis pipelines using visual or Python AWEL flows.",
      "tag": "Workflows"
    },
    {
      "title": "Multi-Vector Database Connectors",
      "description": "Connects with Milvus, Chroma, Qdrant, PgVector, and OceanBase.",
      "tag": "Vector DB"
    },
    {
      "title": "Enterprise RBAC & Security",
      "description": "Role-based permissions, data masking, and encrypted connection vaults.",
      "tag": "Enterprise"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Over 15,000 GitHub stars and widely adopted in enterprise data teams.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Data Source Connection",
      "description": "Connect relational database (Postgres, MySQL, Oracle) to DB-GPT.",
      "badge": "Connect"
    },
    {
      "step": 2,
      "title": "Schema Indexing & Graph Mapping",
      "description": "Extracts table schemas, foreign keys, and column comments into semantic graph.",
      "badge": "Indexing"
    },
    {
      "step": 3,
      "title": "Natural Language Query Ingestion",
      "description": "User asks data question via web UI or API.",
      "badge": "Query"
    },
    {
      "step": 4,
      "title": "Multi-Agent SQL & Python Execution",
      "description": "Agents generate SQL, execute query, and run statistical analysis.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Dashboard & Chart Rendering",
      "description": "Renders data tables, metrics cards, and interactive visualization charts.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "DB-GPT deploys via Docker or Python (`pip install dbgpt`). It connects with all major SQL databases and model providers.",
  "useCases": [
    {
      "title": "Enterprise Database Copilots",
      "description": "Provide business analysts with private conversational querying over enterprise data lakes.",
      "badge": "Enterprise BI"
    },
    {
      "title": "Automated Financial Analysis",
      "description": "Query transactional databases to generate daily revenue and risk summaries.",
      "badge": "Finance"
    },
    {
      "title": "Database Health & Performance Tuning",
      "description": "Analyze slow query logs and recommend indexing strategies.",
      "badge": "DBA"
    },
    {
      "title": "Private On-Premises RAG",
      "description": "Deploy secure RAG search over internal corporate document repositories.",
      "badge": "RAG"
    }
  ]
},
  "mindsdb": {
  "longDescription": "**MindsDB** is an open-source platform that connects enterprise data sources with AI models directly inside the database engine. With over 26,000 GitHub stars, MindsDB allows developers to build AI agents, RAG systems, and predictive models using standard SQL statements—treating LLMs and AI workflows as standard database tables and views.",
  "architecturePillars": [
    {
      "title": "AI-as-a-Table Database Architecture",
      "description": "Exposes AI models, embedding engines, and agent workflows as virtual database tables queryable via SQL.",
      "badge": "SQL Native"
    },
    {
      "title": "100+ Enterprise Data Integrations",
      "description": "Native connectors for PostgreSQL, MySQL, Snowflake, MongoDB, Kafka, Salesforce, and S3.",
      "badge": "Connectors"
    },
    {
      "title": "Autonomous Real-Time AI Agents",
      "description": "Build continuous AI agents that trigger actions when database records change.",
      "badge": "Real-Time"
    },
    {
      "title": "Model Hub & Gateway",
      "description": "Connects with OpenAI, Anthropic, Hugging Face, LangChain, and local LLMs.",
      "badge": "Model Hub"
    }
  ],
  "keyCapabilities": [
    {
      "title": "SQL-Native AI Model Deployment",
      "description": "Create and train AI models using standard SQL: `CREATE MODEL my_model PREDICT target...`.",
      "tag": "SQL AI"
    },
    {
      "title": "Automated Knowledge Base RAG",
      "description": "Create semantic search indexes and query unstructured text using SQL statements.",
      "tag": "RAG"
    },
    {
      "title": "Real-Time Event Triggers",
      "description": "Trigger AI agent reasoning automatically when new rows are inserted into databases.",
      "tag": "Event Triggers"
    },
    {
      "title": "Multi-Model Flexibility",
      "description": "Call OpenAI, Claude, Llama 3, and custom models inside SQL SELECT queries.",
      "tag": "Models"
    },
    {
      "title": "Enterprise Scalability",
      "description": "Deploy on Kubernetes with horizontal auto-scaling and Redis caching.",
      "tag": "Enterprise"
    },
    {
      "title": "Open Source (GPL-3.0)",
      "description": "Over 26,000 GitHub stars with massive global deployment.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Database & Model Connection",
      "description": "Connect enterprise database and configure LLM handler via SQL.",
      "badge": "Connect"
    },
    {
      "step": 2,
      "title": "SQL Query Ingestion",
      "description": "Execute SQL query joining live data tables with virtual AI model tables.",
      "badge": "Query"
    },
    {
      "step": 3,
      "title": "Batch LLM Inference",
      "description": "MindsDB batches prompts and streams inference across selected models.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "Result Joining & Transformation",
      "description": "Joins AI predictions back into the relational query result set.",
      "badge": "Join"
    },
    {
      "step": 5,
      "title": "Standard SQL Output",
      "description": "Returns standard relational table rows to calling application.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "MindsDB deploys via Docker (`docker run -p 47334:47334 mindsdb/mindsdb`) or Python (`pip install mindsdb`).",
  "useCases": [
    {
      "title": "Automated Customer Sentiment Scoring",
      "description": "Score sentiment on incoming customer reviews automatically inside PostgreSQL.",
      "badge": "Customer Data"
    },
    {
      "title": "Real-Time Fraud & Anomaly Detection",
      "description": "Trigger risk assessment agents immediately when unusual transactions occur.",
      "badge": "Fraud"
    },
    {
      "title": "Database-Grounded RAG Search",
      "description": "Build search over enterprise documents stored across relational and NoSQL databases.",
      "badge": "RAG"
    },
    {
      "title": "Predictive Forecasting",
      "description": "Forecast inventory demand and customer churn using automated machine learning.",
      "badge": "Forecasting"
    }
  ]
},
  "wrenai": {
  "longDescription": "**WrenAI** is an open-source SQL AI Agent and Semantic Engine for data analytics. Built to solve the limitations of standard Text-to-SQL tools that misunderstand business logic, WrenAI introduces a **Semantic Modeling Layer** (Wren Engine) that maps complex business definitions, metrics, and relationships—ensuring that generated SQL queries accurately reflect real enterprise KPIs.",
  "architecturePillars": [
    {
      "title": "Semantic Modeling Engine (MDL)",
      "description": "Declarative modeling language that defines business metrics, calculations, and relationships for LLMs.",
      "badge": "Semantic Core"
    },
    {
      "title": "Multi-Engine SQL Generation",
      "description": "Generates dialect-specific SQL for DuckDB, Snowflake, BigQuery, PostgreSQL, and MySQL.",
      "badge": "Multi-Engine"
    },
    {
      "title": "Interactive Verification & SQL Explanations",
      "description": "Explains generated SQL queries in plain English before execution.",
      "badge": "Explainability"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 5,000 GitHub stars with active data engineering community.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Business-Grounded Text-to-SQL",
      "description": "Generates SQL matching defined business KPIs and complex metric definitions.",
      "tag": "Text-to-SQL"
    },
    {
      "title": "Semantic Data Modeling UI",
      "description": "Visually model table relationships, custom metrics, and dimension hierarchies.",
      "tag": "Modeling"
    },
    {
      "title": "Plain English SQL Explanations",
      "description": "Explains how queries were constructed step-by-step for complete user confidence.",
      "tag": "Explainability"
    },
    {
      "title": "Automated Chart Visualization",
      "description": "Renders interactive visualization charts from query results.",
      "tag": "Visualization"
    },
    {
      "title": "Self-Hostable Docker Deployment",
      "description": "Deploy on private servers with Docker Compose for total data privacy.",
      "tag": "Self-Hosted"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI, Anthropic Claude, and local Ollama models.",
      "tag": "Models"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Semantic Model Configuration",
      "description": "Define table relationships, dimensions, and business metrics in WrenAI UI.",
      "badge": "Modeling"
    },
    {
      "step": 2,
      "title": "Natural Language Question",
      "description": "User asks business analytics question in web portal.",
      "badge": "Query"
    },
    {
      "step": 3,
      "title": "Semantic Context Resolution",
      "description": "Wren Engine maps question to defined business metrics and calculates joins.",
      "badge": "Resolution"
    },
    {
      "step": 4,
      "title": "SQL Generation & Validation",
      "description": "Synthesizes optimized SQL query and executes against database.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Chart & Data Delivery",
      "description": "Renders data table, interactive chart, and plain English explanation.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "WrenAI deploys via Docker Compose (`docker compose up -d`). It connects with Snowflake, BigQuery, Postgres, MySQL, and DuckDB.",
  "useCases": [
    {
      "title": "Enterprise Self-Service Analytics",
      "description": "Allow marketing and finance teams to query complex enterprise metrics reliably.",
      "badge": "BI"
    },
    {
      "title": "Standardized Metric Governance",
      "description": "Ensure that 'Monthly Active Users' and 'ARR' are calculated identically across all queries.",
      "badge": "Governance"
    },
    {
      "title": "Automated Executive Reporting",
      "description": "Generate daily KPI briefings and charts directly from corporate data warehouses.",
      "badge": "Reporting"
    },
    {
      "title": "Data Warehouse Query Acceleration",
      "description": "Speed up SQL query writing for senior data analysts and analytics engineers.",
      "badge": "Analytics"
    }
  ]
},
  "dataherald": {
  "longDescription": "**DataHerald** is an enterprise open-source Text-to-SQL engine and API built for querying relational data warehouses with high precision. DataHerald features few-shot learning from verified SQL queries, automated database schema indexing, and confidence scoring algorithms to prevent hallucinations.",
  "architecturePillars": [
    {
      "title": "Few-Shot Dynamic SQL Retrieval",
      "description": "Retrieves the most relevant verified SQL query examples from vector memory to guide new query generation.",
      "badge": "Few-Shot"
    },
    {
      "title": "Confidence Scoring Engine",
      "description": "Calculates mathematical confidence scores for generated queries before execution.",
      "badge": "Confidence"
    },
    {
      "title": "Database Schema Auto-Scanner",
      "description": "Continuously scans database catalogs to maintain up-to-date schema definitions and column descriptions.",
      "badge": "Catalog"
    },
    {
      "title": "REST API & Admin Console",
      "description": "Production-ready REST API for embedding natural language querying into third-party software.",
      "badge": "API"
    }
  ],
  "keyCapabilities": [
    {
      "title": "High-Precision Text-to-SQL",
      "description": "Converts complex natural language queries into accurate SQL.",
      "tag": "Text-to-SQL"
    },
    {
      "title": "Confidence & Risk Scoring",
      "description": "Flags low-confidence queries for human review before execution.",
      "tag": "Safety"
    },
    {
      "title": "Continuous Learning from DBA Feedback",
      "description": "DBA feedback and verified queries are automatically indexed to improve accuracy.",
      "tag": "Learning"
    },
    {
      "title": "Multi-Database Support",
      "description": "Native connectors for PostgreSQL, MySQL, Snowflake, BigQuery, and SQL Server.",
      "tag": "Databases"
    },
    {
      "title": "REST API & Python SDK",
      "description": "Easily integrate natural language database querying into enterprise apps.",
      "tag": "SDK"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Enterprise open-source Text-to-SQL platform on GitHub.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Question Ingestion via API",
      "description": "Receives user question and target database ID via REST API.",
      "badge": "API"
    },
    {
      "step": 2,
      "title": "Few-Shot Context Retrieval",
      "description": "Retrieves relevant schema tables, column descriptions, and past verified SQL pairs.",
      "badge": "Retrieval"
    },
    {
      "step": 3,
      "title": "SQL Generation & Confidence Evaluation",
      "description": "Generates SQL query and calculates confidence score.",
      "badge": "Generation"
    },
    {
      "step": 4,
      "title": "Database Execution",
      "description": "Executes query on connected data warehouse.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "JSON Data Delivery",
      "description": "Returns SQL query, execution results, and confidence score.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "DataHerald deploys via Docker Compose. It connects with major data warehouses and LLM providers.",
  "useCases": [
    {
      "title": "Embedded Product Analytics",
      "description": "Embed conversational analytics inside B2B SaaS software.",
      "badge": "SaaS"
    },
    {
      "title": "Enterprise BI Chatbots",
      "description": "Deploy internal Slack and Teams bots for conversational database querying.",
      "badge": "Chatbots"
    },
    {
      "title": "Automated Data Extraction APIs",
      "description": "Generate structured datasets from natural language requests in backend services.",
      "badge": "Backend"
    },
    {
      "title": "SQL Query Generation Assistance",
      "description": "Accelerate query authoring for software developers and business analysts.",
      "badge": "Productivity"
    }
  ]
},
  "defog": {
  "longDescription": "**Defog** is an open-source Text-to-SQL research lab and platform, creator of the renowned **SQLCoder** model family. Defog fine-tunes state-of-the-art open-weights models specifically on SQL generation, achieving accuracy on par with or exceeding GPT-4o while running completely on-premises.",
  "architecturePillars": [
    {
      "title": "SQLCoder Fine-Tuned Model Weights",
      "description": "State-of-the-art open weights models (SQLCoder-70B, 34B, 7B) trained exclusively on SQL generation.",
      "badge": "SQLCoder"
    },
    {
      "title": "Schema Masking & Data Privacy",
      "description": "Never sends underlying database table data to models—only metadata schemas.",
      "badge": "Privacy"
    },
    {
      "title": "Dialect-Specific SQL Optimization",
      "description": "Generates native SQL syntax for PostgreSQL, MySQL, Snowflake, BigQuery, and Redshift.",
      "badge": "Dialects"
    },
    {
      "title": "Self-Hostable On-Premises Engine",
      "description": "Deploy on private GPU infrastructure with zero external network traffic.",
      "badge": "Self-Hosted"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Top-Tier SQL Accuracy",
      "description": "Matches and exceeds GPT-4o on standardized Text-to-SQL benchmarks.",
      "tag": "Accuracy"
    },
    {
      "title": "100% On-Premises Privacy",
      "description": "Deploy SQLCoder weights locally with vLLM for total data sovereignty.",
      "tag": "Privacy"
    },
    {
      "title": "Complex Join & Subquery Generation",
      "description": "Handles intricate multi-table joins, window functions, and aggregations.",
      "tag": "Complex SQL"
    },
    {
      "title": "Multi-Dialect Support",
      "description": "Supports Postgres, MySQL, Snowflake, BigQuery, Redshift, and Databricks.",
      "tag": "Dialects"
    },
    {
      "title": "Open Weights on Hugging Face",
      "description": "Freely downloadable model weights under open research and commercial licenses.",
      "tag": "Open Weights"
    },
    {
      "title": "Python & TypeScript SDKs",
      "description": "Client libraries for integrating Defog into web applications.",
      "tag": "SDKs"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Question & Schema Ingestion",
      "description": "Receives user question and database DDL schema.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Schema Preprocessing",
      "description": "Filters relevant tables and columns to optimize prompt tokens.",
      "badge": "Preprocessing"
    },
    {
      "step": 3,
      "title": "SQLCoder Model Inference",
      "description": "SQLCoder generates optimized, dialect-specific SQL query.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "Syntax Validation",
      "description": "Validates SQL syntax and ensures compliance with dialect rules.",
      "badge": "Validation"
    },
    {
      "step": 5,
      "title": "SQL Delivery",
      "description": "Returns executable SQL query ready for database execution.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Defog models run via vLLM, Ollama, Hugging Face, or Defog's cloud API.",
  "useCases": [
    {
      "title": "Private Financial & Healthcare Analytics",
      "description": "Query sensitive patient or financial databases on-premises with zero cloud exposure.",
      "badge": "Security"
    },
    {
      "title": "Automated Data Pipeline Authoring",
      "description": "Generate complex SQL transformation scripts for dbt and data pipelines.",
      "badge": "Data Pipelines"
    },
    {
      "title": "Self-Service Business Reporting",
      "description": "Enable non-technical employees to generate verified SQL reports.",
      "badge": "BI"
    },
    {
      "title": "Embedded App Analytics",
      "description": "Integrate natural language querying into enterprise B2B applications.",
      "badge": "SaaS"
    }
  ]
},
  "duckdb-nsql": {
  "longDescription": "**DuckDB-NSQL** is an open-source 7B parameter Text-to-SQL model developed by MotherDuck and Numbers Station. Specifically fine-tuned for DuckDB SQL syntax, analytical functions, and parquet file querying, DuckDB-NSQL enables fast, local analytics over files and databases.",
  "architecturePillars": [
    {
      "title": "DuckDB-Specialized Fine-Tuning",
      "description": "Fine-tuned on thousands of DuckDB SQL examples, window functions, and parquet queries.",
      "badge": "DuckDB Core"
    },
    {
      "title": "Local In-Memory Analytical Execution",
      "description": "Executes queries inside ultra-fast DuckDB in-memory database with zero database server setup.",
      "badge": "DuckDB"
    },
    {
      "title": "Parquet & CSV Direct Querying",
      "description": "Queries local and S3 Parquet, CSV, and JSON files directly without ETL loading.",
      "badge": "Parquet"
    },
    {
      "title": "Open Weights on Hugging Face",
      "description": "Available under Apache 2.0 license for private local deployment.",
      "badge": "Open Weights"
    }
  ],
  "keyCapabilities": [
    {
      "title": "DuckDB-Specific Syntax Generation",
      "description": "Generates native DuckDB syntax (e.g. `FROM 'file.parquet'`, `PIVOT`, list comprehensions).",
      "tag": "DuckDB SQL"
    },
    {
      "title": "Local File Analytics",
      "description": "Query local CSV and Parquet files instantly from natural language prompts.",
      "tag": "File Analytics"
    },
    {
      "title": "Lightweight 7B Parameter Footprint",
      "description": "Runs on consumer GPUs and Apple Silicon with Ollama or vLLM.",
      "tag": "Efficiency"
    },
    {
      "title": "Zero Database Infrastructure",
      "description": "Pair with DuckDB for complete embedded analytics without server setup.",
      "tag": "Embedded"
    },
    {
      "title": "Fast Execution Speed",
      "description": "Low-latency SQL generation optimized for interactive data exploration.",
      "tag": "Speed"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Created by MotherDuck and Numbers Station.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Query Ingestion",
      "description": "User enters analytical question about local CSV or Parquet file.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Schema Inspection",
      "description": "DuckDB inspects schema of target file (`DESCRIBE SELECT * FROM 'data.parquet'`).",
      "badge": "Schema"
    },
    {
      "step": 3,
      "title": "DuckDB-NSQL Inference",
      "description": "Model generates optimized DuckDB SQL query.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "In-Memory Execution",
      "description": "DuckDB executes query in milliseconds.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Data Delivery",
      "description": "Returns query results as dataframe or CSV.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "DuckDB-NSQL runs via Hugging Face, vLLM, or Ollama. It integrates natively with Python DuckDB (`import duckdb`).",
  "useCases": [
    {
      "title": "Local Parquet & Data Lake Analytics",
      "description": "Query massive Parquet datasets on your laptop using natural language.",
      "badge": "Parquet"
    },
    {
      "title": "Embedded Desktop Analytics Tools",
      "description": "Build desktop analytics tools that query local files with zero server infrastructure.",
      "badge": "Desktop"
    },
    {
      "title": "Ad-Hoc Data Exploration",
      "description": "Explore unfamiliar CSV datasets without writing boilerplate SQL queries.",
      "badge": "Exploration"
    },
    {
      "title": "Edge & Offline Data Analysis",
      "description": "Run fully functional AI analytics on edge devices and offline laptops.",
      "badge": "Edge"
    }
  ]
},
  "chatdata": {
  "longDescription": "**ChatData** is an AI-powered conversational business intelligence tool that lets users upload CSV, Excel, and SQL database connections to explore data, ask questions, and generate interactive charts with plain English.",
  "architecturePillars": [
    {
      "title": "Multi-Format Data Parser",
      "description": "Upload CSV, Excel spreadsheets, or connect live SQL databases.",
      "badge": "Data Ingestion"
    },
    {
      "title": "Conversational Analytics Engine",
      "description": "Translates user questions into data queries and statistical summaries.",
      "badge": "Analytics"
    },
    {
      "title": "Interactive Visualization Generator",
      "description": "Renders bar charts, line graphs, pie charts, and data tables automatically.",
      "badge": "Visualization"
    },
    {
      "title": "Exportable Reports",
      "description": "Export findings and charts to PDF, Excel, and PowerPoint.",
      "badge": "Export"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Chat with Spreadsheets",
      "description": "Upload Excel files and ask analytical questions in natural language.",
      "tag": "Excel Chat"
    },
    {
      "title": "Automated Data Visualizations",
      "description": "Generates clean, interactive charts from data queries.",
      "tag": "Charts"
    },
    {
      "title": "Statistical Summaries",
      "description": "Calculates averages, trends, correlations, and growth rates automatically.",
      "tag": "Statistics"
    },
    {
      "title": "SQL Database Connection",
      "description": "Connect PostgreSQL and MySQL databases for live querying.",
      "tag": "SQL"
    },
    {
      "title": "No-Code Interface",
      "description": "Intuitive web interface designed for business teams.",
      "tag": "No-Code"
    },
    {
      "title": "Instant Export",
      "description": "Download formatted reports and charts with one click.",
      "tag": "Export"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "File Upload / DB Connect",
      "description": "User uploads spreadsheet or connects database.",
      "badge": "Upload"
    },
    {
      "step": 2,
      "title": "Question Ingestion",
      "description": "User asks analytical question in chat window.",
      "badge": "Question"
    },
    {
      "step": 3,
      "title": "Data Processing",
      "description": "Engine processes data and computes requested metrics.",
      "badge": "Processing"
    },
    {
      "step": 4,
      "title": "Chart Generation",
      "description": "Generates interactive chart matching the data dimensions.",
      "badge": "Visualization"
    },
    {
      "step": 5,
      "title": "Insight Delivery",
      "description": "Presents formatted answer with chart and summary insights.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "ChatData is accessible via web interface. It connects with CSV, Excel, Postgres, and MySQL.",
  "useCases": [
    {
      "title": "Ad-Hoc Sales & Marketing Reporting",
      "description": "Analyze weekly sales spreadsheets without manual pivot tables.",
      "badge": "Marketing"
    },
    {
      "title": "Financial Spreadsheet Analysis",
      "description": "Explore quarterly expense sheets and identify cost reduction opportunities.",
      "badge": "Finance"
    },
    {
      "title": "Survey Data Exploration",
      "description": "Analyze customer survey responses and generate sentiment charts.",
      "badge": "Customer Data"
    },
    {
      "title": "Executive Quick Insights",
      "description": "Get instant answers to operational metrics before meetings.",
      "badge": "Executive"
    }
  ]
},
  "data-copilot": {
  "longDescription": "**Data-Copilot** is an open-source LLM-based autonomous agent framework developed by academic researchers that connects diverse data processing tools to solve complex, multi-modal financial, meteorological, and economic analytical tasks.",
  "architecturePillars": [
    {
      "title": "Self-Evolving Tool Repository",
      "description": "Autonomously synthesizes new Python tool functions based on incoming user requests.",
      "badge": "Tool Synthesis"
    },
    {
      "title": "Multi-Domain Data Connectors",
      "description": "Connects financial stocks, meteorological weather data, and economic indicators.",
      "badge": "Multi-Domain"
    },
    {
      "title": "Two-Phase Autonomous Loop",
      "description": "Separates tool exploration/generation phase from real-time task execution phase.",
      "badge": "Two-Phase"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Academic open-source framework exploring self-evolving data agents.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Self-Synthesizing Toolset",
      "description": "Creates custom Python analysis tools on the fly when existing tools are insufficient.",
      "tag": "Self-Evolution"
    },
    {
      "title": "Multi-Modal Financial Analysis",
      "description": "Analyzes stock price histories, financial ratios, and market trends.",
      "tag": "Finance"
    },
    {
      "title": "Automated Data Visualizations",
      "description": "Generates rich multi-axis charts and comparative plots.",
      "tag": "Visualization"
    },
    {
      "title": "Complex Multi-Step Reasoning",
      "description": "Chains multiple data retrieval and calculation steps autonomously.",
      "tag": "Reasoning"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI, Anthropic, and open-source foundation models.",
      "tag": "Models"
    },
    {
      "title": "Research Standard",
      "description": "Published at top AI research conferences.",
      "tag": "Research"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Task Ingestion",
      "description": "User enters complex multi-domain analytical request.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Tool Selection / Synthesis",
      "description": "Selects relevant tools from repository or synthesizes new Python tool.",
      "badge": "Tools"
    },
    {
      "step": 3,
      "title": "Data Retrieval & Computation",
      "description": "Executes tools to fetch data and compute statistics.",
      "badge": "Execution"
    },
    {
      "step": 4,
      "title": "Chart Plotting",
      "description": "Generates comparative charts using matplotlib.",
      "badge": "Plotting"
    },
    {
      "step": 5,
      "title": "Comprehensive Delivery",
      "description": "Presents formatted analytical report with charts and insights.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Data-Copilot installs via Python. It connects with financial and weather data APIs.",
  "useCases": [
    {
      "title": "Macroeconomic Trend Analysis",
      "description": "Analyze relationships between interest rates, inflation, and stock performance.",
      "badge": "Economics"
    },
    {
      "title": "Stock Market Quantitative Research",
      "description": "Backtest technical indicators and generate performance plots.",
      "badge": "Finance"
    },
    {
      "title": "Climate & Weather Data Analysis",
      "description": "Process historical meteorological datasets to evaluate climate patterns.",
      "badge": "Science"
    },
    {
      "title": "Self-Evolving Agent Research",
      "description": "Study autonomous tool synthesis in LLM agent systems.",
      "badge": "Research"
    }
  ]
},
  "dba-gpt": {
  "longDescription": "**DBA-GPT** is an open-source AI database administrator agent designed for automated database monitoring, query optimization, slow query diagnosis, index recommendation, and parameter tuning across PostgreSQL and MySQL databases.",
  "architecturePillars": [
    {
      "title": "Database Telemetry & Metric Collector",
      "description": "Continuously monitors CPU, memory, IOPS, connection pools, and query latency.",
      "badge": "Telemetry"
    },
    {
      "title": "Slow Query & Execution Plan Analyzer",
      "description": "Parses `EXPLAIN ANALYZE` output to identify sequential scans, missing indexes, and buffer bloat.",
      "badge": "Query Plan"
    },
    {
      "title": "Automated Index & Tuning Engine",
      "description": "Recommends B-Tree/GIN indexes and kernel parameter adjustments.",
      "badge": "Optimization"
    },
    {
      "title": "Safe Verification Sandbox",
      "description": "Simulates index creation and tuning in shadow environments before production deployment.",
      "badge": "Safety"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Slow Query Diagnosis",
      "description": "Analyzes execution plans and pinpoints the exact cause of slow query performance.",
      "tag": "Slow Query"
    },
    {
      "title": "Smart Index Recommendations",
      "description": "Suggests optimal index structures to eliminate sequential table scans.",
      "tag": "Indexing"
    },
    {
      "title": "Database Parameter Auto-Tuning",
      "description": "Recommends configuration parameter adjustments (shared_buffers, work_mem) for workloads.",
      "tag": "Tuning"
    },
    {
      "title": "Real-Time Anomaly Alerts",
      "description": "Detects connection spikes, lock contention, and high CPU usage.",
      "tag": "Alerts"
    },
    {
      "title": "PostgreSQL & MySQL Support",
      "description": "Supports PostgreSQL, MySQL, MariaDB, and cloud RDS instances.",
      "tag": "Databases"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Open-source autonomous DBA platform.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Telemetry Collection",
      "description": "DBA-GPT collects performance metrics and slow query logs from database.",
      "badge": "Monitoring"
    },
    {
      "step": 2,
      "title": "Execution Plan Analysis",
      "description": "Runs `EXPLAIN ANALYZE` on slow queries to identify bottlenecks.",
      "badge": "Analysis"
    },
    {
      "step": 3,
      "title": "Optimization Formulation",
      "description": "LLM designs indexing strategy or SQL rewrite recommendation.",
      "badge": "Optimization"
    },
    {
      "step": 4,
      "title": "Shadow Verification",
      "description": "Tests proposed optimization in isolated shadow database to verify speedup.",
      "badge": "Validation"
    },
    {
      "step": 5,
      "title": "Actionable Report",
      "description": "Delivers SQL index creation scripts and estimated performance improvement.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "DBA-GPT deploys via Docker or Python. It connects to PostgreSQL and MySQL databases.",
  "useCases": [
    {
      "title": "Automated Slow Query Troubleshooting",
      "description": "Diagnose production slow query alerts without hours of manual EXPLAIN plan reading.",
      "badge": "Troubleshooting"
    },
    {
      "title": "Database Index Optimization",
      "description": "Identify redundant indexes and create missing composite indexes.",
      "badge": "Indexing"
    },
    {
      "title": "Cloud RDS Cost Optimization",
      "description": "Optimize database workloads to reduce required CPU and memory instance sizing.",
      "badge": "Cost Savings"
    },
    {
      "title": "Continuous Database Health Auditing",
      "description": "Run automated nightly audits of database configurations and bloat.",
      "badge": "Auditing"
    }
  ]
},
  "insightbase": {
  "longDescription": "**InsightBase** is an AI-powered conversational analytics platform that connects to PostgreSQL, MySQL, Snowflake, and BigQuery databases to turn complex data into interactive visual dashboards and automated reports.",
  "architecturePillars": [
    {
      "title": "Database Connection Hub",
      "description": "Secure, read-only connectors for PostgreSQL, MySQL, Snowflake, BigQuery, and Redshift.",
      "badge": "Connectors"
    },
    {
      "title": "Text-to-SQL Engine",
      "description": "Translates natural language questions into fast, multi-table SQL queries.",
      "badge": "Text-to-SQL"
    },
    {
      "title": "Interactive Dashboard Builder",
      "description": "Automatically arranges query charts into shareable executive dashboards.",
      "badge": "Dashboards"
    },
    {
      "title": "Enterprise Security & Role Permissions",
      "description": "Enforces data access policies and row-level security across team members.",
      "badge": "Security"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Natural Language Database Chat",
      "description": "Ask questions like 'Show monthly active users by country' and get instant charts.",
      "tag": "Chat"
    },
    {
      "title": "Automated Dashboard Creation",
      "description": "Pin generated charts to create customized real-time business dashboards.",
      "tag": "Dashboards"
    },
    {
      "title": "Scheduled Email & Slack Reports",
      "description": "Schedule automated daily/weekly metric summaries sent to team channels.",
      "tag": "Automation"
    },
    {
      "title": "SQL Inspection & Customization",
      "description": "Inspect and fine-tune underlying SQL queries with a built-in editor.",
      "tag": "SQL Editor"
    },
    {
      "title": "Embeddable Customer Analytics",
      "description": "Embed white-labeled analytics dashboards directly into customer portals.",
      "tag": "Embedded"
    },
    {
      "title": "Multi-Warehouse Support",
      "description": "Connect multiple data warehouses to a single unified analytics workspace.",
      "tag": "Multi-Cloud"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Database Connection",
      "description": "Connect data warehouse with read-only credentials.",
      "badge": "Connect"
    },
    {
      "step": 2,
      "title": "Question Ingestion",
      "description": "User enters business query in search bar.",
      "badge": "Query"
    },
    {
      "step": 3,
      "title": "SQL Generation & Run",
      "description": "Generates SQL query, verifies against schema, and executes.",
      "badge": "Execution"
    },
    {
      "step": 4,
      "title": "Chart Visualization",
      "description": "Renders interactive chart with data drill-down capabilities.",
      "badge": "Visualization"
    },
    {
      "step": 5,
      "title": "Dashboard Pinning",
      "description": "Pin chart to team dashboard or schedule recurring report.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "InsightBase is accessible via web SaaS platform. It connects with Snowflake, BigQuery, Postgres, MySQL, and Slack.",
  "useCases": [
    {
      "title": "Self-Service Product Analytics",
      "description": "Enable product managers to track feature adoption without bothering data teams.",
      "badge": "Product"
    },
    {
      "title": "Executive KPI Tracking",
      "description": "Provide executives with real-time revenue, churn, and pipeline dashboards.",
      "badge": "Executive"
    },
    {
      "title": "Automated Weekly Team Metrics",
      "description": "Send automated weekly growth summaries to Slack team channels.",
      "badge": "Slack Reports"
    },
    {
      "title": "Customer Portal Analytics",
      "description": "Provide SaaS clients with white-labeled analytics inside their portal.",
      "badge": "SaaS"
    }
  ]
},
  "julius-ai": {
  "longDescription": "**Julius AI** is an advanced AI data analysis assistant and computational notebook designed for data scientists, researchers, and business analysts. Julius allows users to upload spreadsheets, CSVs, and databases to analyze data, build predictive machine learning models, perform statistical tests, and generate publication-ready visualizations in Python.",
  "architecturePillars": [
    {
      "title": "Sandboxed Python Data Science Runtime",
      "description": "Executes Python, pandas, scikit-learn, and statsmodels scripts in secure cloud sandboxes.",
      "badge": "Python Core"
    },
    {
      "title": "Multi-File Dataset Ingestion",
      "description": "Upload CSV, Excel, SQLite, Parquet, JSON, and PDF files simultaneously.",
      "badge": "Data Ingestion"
    },
    {
      "title": "Statistical & ML Modeling Suite",
      "description": "Runs regression analysis, ANOVA, hypothesis tests, clustering, and forecasting.",
      "badge": "Machine Learning"
    },
    {
      "title": "Publication-Quality Visualizations",
      "description": "Generates beautiful Matplotlib, Seaborn, and Plotly charts ready for academic papers and decks.",
      "badge": "Visualization"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Conversational Python Data Science",
      "description": "Analyze data by asking questions; Julius writes and runs real Python code.",
      "tag": "Python AI"
    },
    {
      "title": "Statistical Hypothesis Testing",
      "description": "Run t-tests, ANOVA, linear regressions, and chi-squared tests with plain English prompts.",
      "tag": "Statistics"
    },
    {
      "title": "Predictive Machine Learning",
      "description": "Train Random Forest, XGBoost, and linear models with automated feature engineering.",
      "tag": "ML"
    },
    {
      "title": "Publication-Ready Plots",
      "description": "Customize chart colors, typography, and axes for academic journals and reports.",
      "tag": "Plots"
    },
    {
      "title": "Interactive Python Code Editor",
      "description": "Inspect and edit all Python code generated by Julius directly in the notebook.",
      "tag": "Code Editor"
    },
    {
      "title": "Export to Jupyter Notebook",
      "description": "Export entire conversation as a clean `.ipynb` Jupyter notebook file.",
      "tag": "Export"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Dataset Upload",
      "description": "User uploads CSV, Excel, or database file in Julius workspace.",
      "badge": "Upload"
    },
    {
      "step": 2,
      "title": "Analytical Prompt Ingestion",
      "description": "User enters question (e.g. 'run a regression of sales on marketing spend').",
      "badge": "Prompt"
    },
    {
      "step": 3,
      "title": "Python Code Generation & Execution",
      "description": "Julius writes and executes Python code using pandas and statsmodels.",
      "badge": "Execution"
    },
    {
      "step": 4,
      "title": "Chart & Statistical Output",
      "description": "Renders statistical summary tables, p-values, and regression plots.",
      "badge": "Output"
    },
    {
      "step": 5,
      "title": "Notebook Export",
      "description": "User exports findings as Jupyter Notebook or PDF report.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Julius AI is available via web at `julius.ai` and iOS app. It connects with Google Sheets, Excel, CSV, and Postgres.",
  "useCases": [
    {
      "title": "Academic Research Data Analysis",
      "description": "Process experimental datasets, run statistical tests, and generate publication plots.",
      "badge": "Academic"
    },
    {
      "title": "Financial & Investment Modeling",
      "description": "Analyze portfolio returns, compute risk metrics, and simulate market scenarios.",
      "badge": "Finance"
    },
    {
      "title": "Marketing Campaign Attribution",
      "description": "Model multi-channel marketing attribution and calculate customer acquisition costs.",
      "badge": "Marketing"
    },
    {
      "title": "Automated Data Cleaning",
      "description": "Clean messy tabular data, standardize formats, and impute missing values in seconds.",
      "badge": "Data Prep"
    }
  ]
},
  "chatchat": {
  "longDescription": "**Langchain-Chatchat** is a popular open-source local knowledge base Q&A and RAG application with over 32,000 GitHub stars. Built on LangChain and FastAPI, Chatchat enables enterprise teams to deploy secure, offline RAG systems over local documents (PDF, Word, Markdown, Excel) using open-source embedding and language models.",
  "architecturePillars": [
    {
      "title": "Local Knowledge Base RAG Core",
      "description": "Combines Milvus, Qdrant, Chroma, and Faiss vector stores for high-speed local document retrieval.",
      "badge": "RAG Core"
    },
    {
      "title": "100% Offline & Air-Gapped",
      "description": "Deploy on private GPU clusters (Ollama, FastChat, vLLM) with zero internet access.",
      "badge": "Privacy"
    },
    {
      "title": "FastAPI Backend & Streamlit GUI",
      "description": "Modular API architecture with interactive web management dashboard.",
      "badge": "FastAPI"
    },
    {
      "title": "Multi-Format Document Parsing",
      "description": "Parses PDF, DOCX, PPTX, TXT, Markdown, and CSV with customized text chunking.",
      "badge": "Parsing"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Chat with Local Document Vaults",
      "description": "Query enterprise document archives with accurate source citations.",
      "tag": "Document Q&A"
    },
    {
      "title": "100% Air-Gapped Data Security",
      "description": "Ensure proprietary corporate documents never leave internal servers.",
      "tag": "Privacy"
    },
    {
      "title": "Multiple Knowledge Base Management",
      "description": "Create isolated knowledge collections for different departments and teams.",
      "tag": "Knowledge Bases"
    },
    {
      "title": "Vector Search + Keyword Hybrid",
      "description": "Combines dense vector embeddings with BM25 keyword search for maximum recall.",
      "tag": "Hybrid Search"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 32,000 GitHub stars and massive deployment across Asian enterprise teams.",
      "tag": "Open Source"
    },
    {
      "title": "REST API for External Apps",
      "description": "Expose local knowledge base search as REST endpoints for enterprise portals.",
      "tag": "API"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Document Upload & Chunking",
      "description": "Upload PDFs/docs; Chatchat chunks text and generates local embeddings.",
      "badge": "Indexing"
    },
    {
      "step": 2,
      "title": "Question Ingestion",
      "description": "User enters natural language question via web UI or API.",
      "badge": "Query"
    },
    {
      "step": 3,
      "title": "Hybrid Vector Search",
      "description": "Retrieves top relevant document passages from local vector database.",
      "badge": "Retrieval"
    },
    {
      "step": 4,
      "title": "Local LLM Inference",
      "description": "Local model generates grounded answer citing retrieved passages.",
      "badge": "Inference"
    },
    {
      "step": 5,
      "title": "Answer Streaming with Citations",
      "description": "Streams answer with direct references to source document filenames and page numbers.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Chatchat deploys via Docker or Python (`pip install -r requirements.txt`). It connects with Ollama, FastChat, and Milvus.",
  "useCases": [
    {
      "title": "Enterprise Private Document Search",
      "description": "Search internal corporate policies, technical wikis, and design documents privately.",
      "badge": "Enterprise"
    },
    {
      "title": "Government & Banking Air-Gapped Q&A",
      "description": "Deploy secure RAG in air-gapped financial or government networks.",
      "badge": "Security"
    },
    {
      "title": "Technical Documentation Assistance",
      "description": "Provide engineering teams with instant answers across complex codebase documentation.",
      "badge": "Engineering"
    },
    {
      "title": "Customer Support Knowledge Base",
      "description": "Power customer support agents with verified answers from product manuals.",
      "badge": "Support"
    }
  ]
},
  "polymer": {
  "longDescription": "**Polymer** is an AI-powered business intelligence and automated dashboard builder that transforms raw spreadsheets and databases into interactive, visual dashboards and data exploration tools with zero coding required.",
  "architecturePillars": [
    {
      "title": "Automated Data Profiling Engine",
      "description": "Automatically analyzes data types, distributions, and correlations across uploaded datasets.",
      "badge": "Data Profiling"
    },
    {
      "title": "Zero-Code Interactive Dashboard Builder",
      "description": "Generates dynamic pivot tables, bar charts, and metric scorecards automatically.",
      "badge": "Dashboards"
    },
    {
      "title": "Multi-Source Spreadsheet & DB Connectors",
      "description": "Connects to Google Sheets, Excel, Airtable, PostgreSQL, and Shopify.",
      "badge": "Connectors"
    },
    {
      "title": "Embeddable Interactive Widgets",
      "description": "Embed live interactive charts and dashboards directly into web applications.",
      "badge": "Embedding"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Instant Dashboard Generation",
      "description": "Upload a spreadsheet and get a fully interactive multi-chart dashboard in 30 seconds.",
      "tag": "Instant BI"
    },
    {
      "title": "Conversational Data Search",
      "description": "Filter, group, and query datasets using natural language search.",
      "tag": "Search"
    },
    {
      "title": "Automated Correlation Discovery",
      "description": "Polymer automatically highlights unexpected correlations and trends in your data.",
      "tag": "Insights"
    },
    {
      "title": "Interactive Pivot Tables",
      "description": "Explore multi-dimensional data with drag-and-drop pivot views.",
      "tag": "Pivot Tables"
    },
    {
      "title": "White-Label Embeds",
      "description": "Embed branded dashboards into client-facing portals.",
      "tag": "Embedding"
    },
    {
      "title": "Cloud Collaboration",
      "description": "Share dashboards with team members with role-based access.",
      "tag": "Sharing"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Data Source Upload",
      "description": "Upload CSV, Excel, or connect Google Sheets / PostgreSQL.",
      "badge": "Upload"
    },
    {
      "step": 2,
      "title": "Automated Data Profiling",
      "description": "Polymer analyzes columns, detects dates, numbers, categories, and metrics.",
      "badge": "Profiling"
    },
    {
      "step": 3,
      "title": "Automated Dashboard Assembly",
      "description": "Generates optimal chart types (bars, lines, scorecards) for the data.",
      "badge": "Assembly"
    },
    {
      "step": 4,
      "title": "Interactive Exploration",
      "description": "User clicks filters and explores data relationships in real time.",
      "badge": "Exploration"
    },
    {
      "step": 5,
      "title": "Share & Embed",
      "description": "Publishes live dashboard via shareable link or embeddable iframe.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Polymer is accessible via web at `polymersearch.com`. It connects with Google Sheets, Excel, Airtable, and PostgreSQL.",
  "useCases": [
    {
      "title": "E-Commerce Sales & Inventory Dashboards",
      "description": "Connect Shopify and Amazon data to monitor revenue, returns, and bestsellers.",
      "badge": "E-Commerce"
    },
    {
      "title": "Marketing Campaign Performance",
      "description": "Track ad spend, conversion rates, and ROI across marketing channels.",
      "badge": "Marketing"
    },
    {
      "title": "Client Reporting Portals",
      "description": "Share interactive data dashboards with agency clients instead of static PDFs.",
      "badge": "Agency"
    },
    {
      "title": "Product Usage Analytics",
      "description": "Explore user event data and identify feature adoption patterns.",
      "badge": "Product"
    }
  ]
},
  "seek-ai": {
  "longDescription": "**Seek AI** is an enterprise conversational data intelligence platform that enables business users and executives to query cloud data warehouses (Snowflake, BigQuery, Redshift, Databricks) using natural language with high accuracy and governance.",
  "architecturePillars": [
    {
      "title": "Enterprise Semantic Knowledge Graph",
      "description": "Indexes database catalogs, lineage, and business metric definitions.",
      "badge": "Semantic Core"
    },
    {
      "title": "High-Precision SQL Code Engine",
      "description": "Generates complex, verified SQL queries adhering to enterprise warehouse conventions.",
      "badge": "SQL Engine"
    },
    {
      "title": "Enterprise Governance & RBAC",
      "description": "Enforces role-based data permissions, PII data masking, and audit logging.",
      "badge": "Governance"
    },
    {
      "title": "Multi-Platform Integration (Slack / Teams / Web)",
      "description": "Query data directly from Slack, Microsoft Teams, email, or web dashboard.",
      "badge": "Integrations"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Slack & Teams Data Assistant",
      "description": "Ask data questions directly inside company Slack channels and get verified charts.",
      "tag": "Slack Bot"
    },
    {
      "title": "Enterprise Data Warehouse Support",
      "description": "Native connections to Snowflake, BigQuery, Databricks, and Redshift.",
      "tag": "Data Warehouses"
    },
    {
      "title": "Automated Business Metric Learning",
      "description": "Learns corporate acronyms and customized KPI calculation definitions.",
      "tag": "KPI Learning"
    },
    {
      "title": "Verified SQL Inspection",
      "description": "Data teams can inspect, verify, and approve generated SQL queries.",
      "tag": "Verification"
    },
    {
      "title": "Enterprise PII Masking",
      "description": "Masks sensitive customer personal information before query generation.",
      "tag": "Security"
    },
    {
      "title": "Automated Data Visualizations",
      "description": "Renders interactive charts and trend summaries.",
      "tag": "Visualization"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Question in Slack / Web",
      "description": "Employee asks business question (e.g. '@Seek what was our enterprise retention in EMEA last month?').",
      "badge": "Query"
    },
    {
      "step": 2,
      "title": "Semantic Resolution & Permission Check",
      "description": "Maps question to semantic model and verifies user access permissions.",
      "badge": "Governance"
    },
    {
      "step": 3,
      "title": "SQL Generation & Run",
      "description": "Generates SQL query and executes against Snowflake/BigQuery data warehouse.",
      "badge": "Execution"
    },
    {
      "step": 4,
      "title": "Data & Chart Formatting",
      "description": "Formats data table and generates interactive visualization chart.",
      "badge": "Formatting"
    },
    {
      "step": 5,
      "title": "Slack / Web Delivery",
      "description": "Posts formatted answer, chart, and verified SQL query to user.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Seek AI connects with Snowflake, BigQuery, Databricks, Redshift, Slack, and Microsoft Teams.",
  "useCases": [
    {
      "title": "Executive & Sales Data Q&A in Slack",
      "description": "Allow sales leaders to query pipeline metrics in Slack without creating Jira tickets.",
      "badge": "Sales"
    },
    {
      "title": "Self-Service Enterprise BI",
      "description": "Free data teams from ad-hoc query requests by automating routine analytics.",
      "badge": "BI"
    },
    {
      "title": "Financial & Revenue Reporting",
      "description": "Generate daily ARR, churn, and gross margin summaries across international divisions.",
      "badge": "Finance"
    },
    {
      "title": "Customer Success Retention Tracking",
      "description": "Query customer product usage and contract renewal dates on demand.",
      "badge": "Customer Success"
    }
  ]
},
  "sheetai": {
  "longDescription": "**SheetAI** is an AI add-on and agent for Google Sheets that brings the power of language models directly into spreadsheet cells. SheetAI provides custom spreadsheet functions like `=SHEETAI()`, `=SHEETAI_BRAIN()`, and `=SHEETAI_IMAGE()` to automate copywriting, data enrichment, data cleaning, and web research inside Google Sheets.",
  "architecturePillars": [
    {
      "title": "Native Google Sheets Formula Engine",
      "description": "Custom spreadsheet functions (`=SHEETAI(...)`, `=SHEETAI_LIST(...)`) that execute AI operations across spreadsheet cells.",
      "badge": "Sheets Core"
    },
    {
      "title": "Custom Knowledge Store (`SHEETAI_BRAIN`)",
      "description": "Query custom uploaded documents, FAQs, and business information directly from spreadsheet cells.",
      "badge": "Brain"
    },
    {
      "title": "Batch Cell Processing Engine",
      "description": "Process hundreds of spreadsheet rows in parallel with rate-limit and cost management.",
      "badge": "Batching"
    },
    {
      "title": "Multi-Model Gateway",
      "description": "Connects with OpenAI GPT-4o, Claude, and Gemini.",
      "badge": "Models"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Custom AI Formulas in Google Sheets",
      "description": "Use `=SHEETAI('prompt', A1)` to generate text, clean data, and classify rows.",
      "tag": "Formulas"
    },
    {
      "title": "List Generation Formula (`SHEETAI_LIST`)",
      "description": "Generate structured lists across multiple rows and columns automatically.",
      "tag": "Lists"
    },
    {
      "title": "Spreadsheet Data Enrichment",
      "description": "Enrich company names with domain URLs, employee counts, and industry tags.",
      "tag": "Enrichment"
    },
    {
      "title": "Automated Data Cleaning & Formatting",
      "description": "Standardize phone numbers, extract names from emails, and clean messy strings.",
      "tag": "Cleaning"
    },
    {
      "title": "AI Image Generation in Sheets",
      "description": "Generate product images directly into spreadsheet cells with `=SHEETAI_IMAGE()`.",
      "tag": "Images"
    },
    {
      "title": "Google Workspace Integration",
      "description": "Installs directly from Google Workspace Marketplace.",
      "tag": "Marketplace"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Formula Ingestion",
      "description": "User enters `=SHEETAI('summarize feedback in 5 words', A2)` in a cell.",
      "badge": "Formula"
    },
    {
      "step": 2,
      "title": "Cell Context Resolution",
      "description": "SheetAI extracts referenced cell values and wraps them into prompt.",
      "badge": "Context"
    },
    {
      "step": 3,
      "title": "LLM Batch API Call",
      "description": "Dispatches batched API request to language model provider.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "Output Formatting",
      "description": "Formats response matching spreadsheet cell constraints.",
      "badge": "Formatting"
    },
    {
      "step": 5,
      "title": "Cell Value Insertion",
      "description": "Populates target spreadsheet cell with generated value.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "SheetAI installs from the Google Workspace Marketplace for Google Sheets. It connects with OpenAI and Anthropic.",
  "useCases": [
    {
      "title": "Lead List Enrichment & Scoring",
      "description": "Enrich sales prospect spreadsheets with company details, LinkedIn URLs, and lead scores.",
      "badge": "Sales"
    },
    {
      "title": "E-Commerce Product Descriptions",
      "description": "Generate hundreds of SEO-optimized product titles and descriptions in bulk.",
      "badge": "E-Commerce"
    },
    {
      "title": "Automated Data Cleaning & Extraction",
      "description": "Extract first names, companies, and phone numbers from unstructured text columns.",
      "badge": "Data Prep"
    },
    {
      "title": "Automated Content Localization",
      "description": "Translate marketing copy across 10 languages directly in spreadsheet rows.",
      "badge": "Translation"
    }
  ]
},
  "sql-coder": {
  "longDescription": "**SQLCoder** is a state-of-the-art open-source Text-to-SQL foundation model family developed by Defog. Available in 70B, 34B, and 7B parameter versions, SQLCoder is fine-tuned exclusively on complex SQL generation—outperforming general-purpose frontier models on Text-to-SQL benchmarks while running privately on local GPU hardware.",
  "architecturePillars": [
    {
      "title": "Specialized SQL Pretraining & Fine-Tuning",
      "description": "Fine-tuned on hundreds of thousands of complex real-world SQL schemas, joins, and window functions.",
      "badge": "SQL Core"
    },
    {
      "title": "Multi-Dialect Database Optimization",
      "description": "Trained to output native syntax for PostgreSQL, MySQL, Snowflake, BigQuery, and SQLite.",
      "badge": "Dialects"
    },
    {
      "title": "Open Weights on Hugging Face",
      "description": "Available under permissive open-source license for self-hosting on private GPU infrastructure.",
      "badge": "Open Weights"
    },
    {
      "title": "High-Throughput vLLM & Ollama Compatibility",
      "description": "Runs with sub-second inference speeds using vLLM and quantized Ollama backends.",
      "badge": "Performance"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Leading Text-to-SQL Accuracy",
      "description": "Consistently achieves top scores on the standardized SQL-Eval benchmark.",
      "tag": "Accuracy"
    },
    {
      "title": "Complex Join & Subquery Handling",
      "description": "Generates multi-table joins, CTEs (Common Table Expressions), and window calculations.",
      "tag": "Complex SQL"
    },
    {
      "title": "100% On-Premises Privacy",
      "description": "Deploy on private enterprise GPUs with zero external API calls or data sharing.",
      "tag": "Privacy"
    },
    {
      "title": "Dialect-Specific SQL",
      "description": "Outputs native SQL matching target database dialect without syntax errors.",
      "tag": "Dialects"
    },
    {
      "title": "Multiple Model Sizes (7B / 34B / 70B)",
      "description": "Run lightweight 7B model on laptops or 70B model on enterprise GPU servers.",
      "tag": "Model Sizes"
    },
    {
      "title": "Open Source (Apache 2.0 / Modified)",
      "description": "Freely inspectable and customizable open-source weights.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Schema & Prompt Ingestion",
      "description": "Receives natural language question and database DDL schema.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Prompt Formatting",
      "description": "Wraps schema and question in SQLCoder's specialized instruction template.",
      "badge": "Prompt"
    },
    {
      "step": 3,
      "title": "Model Inference",
      "description": "SQLCoder generates optimized, dialect-specific SQL query.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "SQL Post-Processing",
      "description": "Strips markdown tags and formats clean SQL string.",
      "badge": "Formatting"
    },
    {
      "step": 5,
      "title": "Delivery to Database",
      "description": "Delivers query to execution engine or user console.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "SQLCoder weights are available on Hugging Face. It runs via vLLM, Ollama, and llama.cpp.",
  "useCases": [
    {
      "title": "Private Enterprise Text-to-SQL",
      "description": "Deploy conversational database querying inside secure banking and healthcare VPCs.",
      "badge": "Security"
    },
    {
      "title": "Automated Data Pipeline ETL",
      "description": "Generate complex dbt and SQL transformation scripts automatically.",
      "badge": "Data Engineering"
    },
    {
      "title": "Self-Service Business Intelligence",
      "description": "Power internal BI search bars with high-accuracy local SQL generation.",
      "badge": "BI"
    },
    {
      "title": "Text-to-SQL Research & Benchmarking",
      "description": "The standard open-weights baseline for Text-to-SQL academic research.",
      "badge": "Research"
    }
  ]
},
  "text2sql": {
  "longDescription": "**Text2SQL.ai** is an AI-powered SQL query generator and database assistant that converts natural language instructions into optimized SQL queries, explains complex queries, and debugs SQL syntax errors across 15+ database dialects.",
  "architecturePillars": [
    {
      "title": "Multi-Dialect SQL Generation Engine",
      "description": "Generates native SQL syntax for PostgreSQL, MySQL, SQL Server, Oracle, Snowflake, BigQuery, and SQLite.",
      "badge": "Dialects"
    },
    {
      "title": "SQL Explainer & Deconstruct Engine",
      "description": "Translates complex legacy SQL queries into plain English explanations.",
      "badge": "Explainer"
    },
    {
      "title": "SQL Syntax Debugger & Optimizer",
      "description": "Identifies syntax errors, missing joins, and performance bottlenecks in existing queries.",
      "badge": "Optimizer"
    },
    {
      "title": "Web Platform & Browser Extension",
      "description": "Accessible via web dashboard and Chrome extension.",
      "badge": "Tooling"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Instant Text-to-SQL",
      "description": "Convert plain English descriptions into valid SQL queries in seconds.",
      "tag": "Text-to-SQL"
    },
    {
      "title": "SQL Query Explanation",
      "description": "Paste complex multi-line SQL queries to understand what they do in plain English.",
      "tag": "Explainability"
    },
    {
      "title": "SQL Error Diagnosis & Fixing",
      "description": "Paste broken SQL queries with error messages to get instant corrected SQL.",
      "tag": "Debugging"
    },
    {
      "title": "15+ Database Dialects",
      "description": "Supports Postgres, MySQL, Oracle, MS SQL, Snowflake, BigQuery, MongoDB, and Presto.",
      "tag": "Dialects"
    },
    {
      "title": "Regex & Excel Formula Generator",
      "description": "Also generates regular expressions and complex Excel spreadsheet formulas.",
      "tag": "Formulas"
    },
    {
      "title": "Fast Web Interface",
      "description": "Clean web UI with copy-paste shortcuts and query history.",
      "tag": "Web UI"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Query Type Selection",
      "description": "User selects mode (Generate, Explain, or Fix) and target database dialect.",
      "badge": "Mode"
    },
    {
      "step": 2,
      "title": "Prompt / SQL Ingestion",
      "description": "User enters natural language prompt or pastes broken SQL query.",
      "badge": "Input"
    },
    {
      "step": 3,
      "title": "LLM SQL Synthesis",
      "description": "AI engine generates or analyzes SQL query adhering to dialect rules.",
      "badge": "Synthesis"
    },
    {
      "step": 4,
      "title": "Syntax Verification",
      "description": "Validates query syntax and formats code with proper indentation.",
      "badge": "Validation"
    },
    {
      "step": 5,
      "title": "Formatted SQL Output",
      "description": "Displays formatted SQL query with copy button and explanation.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Text2SQL.ai is accessible via web at `text2sql.ai` and Chrome extension.",
  "useCases": [
    {
      "title": "Rapid SQL Query Writing",
      "description": "Speed up daily SQL authoring for software developers and data analysts.",
      "badge": "Productivity"
    },
    {
      "title": "Legacy SQL Query Understanding",
      "description": "Quickly understand 200-line legacy SQL queries written by past developers.",
      "badge": "Legacy Code"
    },
    {
      "title": "SQL Syntax Error Debugging",
      "description": "Fix cryptic database error messages and mismatched join syntax.",
      "badge": "Debugging"
    },
    {
      "title": "Cross-Database Dialect Translation",
      "description": "Translate Oracle PL/SQL queries into Snowflake or PostgreSQL syntax.",
      "badge": "Migration"
    }
  ]
},
  "deepseek-r1-agent": {
  "longDescription": "**DeepSeek-R1 Research Agent** leverages DeepSeek's open-weights reasoning model (DeepSeek-R1) to conduct deep, multi-step scientific and technical research. Powered by DeepSeek-R1's **Incentivized Extended Thinking Process**, the agent generates thousands of tokens of internal reasoning before formulating answers—evaluating hypotheses, exploring edge cases, catching logical fallacies, and synthesizing exhaustive technical reports.",
  "architecturePillars": [
    {
      "title": "DeepSeek-R1 Reasoning Core",
      "description": "Trained with large-scale reinforcement learning (RL) to develop emergent self-reflection, planning, and verification.",
      "badge": "R1 Reasoning"
    },
    {
      "title": "Extended Internal Reflection Loop",
      "description": "Generates comprehensive internal thought chains (`<think>...</think>`) before outputting verified conclusions.",
      "badge": "Extended Thinking"
    },
    {
      "title": "Scientific Literature & Web Search",
      "description": "Queries academic databases (arXiv, PubMed, Google Scholar) and web APIs for real-time facts.",
      "badge": "Literature Search"
    },
    {
      "title": "Open Weights & Self-Hosting",
      "description": "Open-source weights on Hugging Face (671B MoE and distilled 1.5B-70B models) under MIT license.",
      "badge": "Open Weights"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Deep Mathematical & Scientific Reasoning",
      "description": "Solves complex mathematics, theoretical physics, and formal algorithm design challenges.",
      "tag": "STEM Reasoning"
    },
    {
      "title": "Exhaustive Literature Synthesis",
      "description": "Synthesizes multi-page academic literature reviews with structured methodology breakdowns.",
      "tag": "Synthesis"
    },
    {
      "title": "Transparent Reasoning Chains",
      "description": "Inspect the complete step-by-step thinking process in the `<think>` block for total explainability.",
      "tag": "Transparency"
    },
    {
      "title": "Self-Correction & Fallacy Detection",
      "description": "R1 identifies errors in its own hypotheses during reasoning and self-corrects before outputting.",
      "tag": "Self-Correction"
    },
    {
      "title": "Local Air-Gapped Deployment",
      "description": "Run distilled 7B/14B/32B/70B models locally on consumer GPUs with Ollama or vLLM.",
      "tag": "Privacy"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Completely open weights and architecture that revolutionized open-source reasoning AI.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Research Question Ingestion",
      "description": "User submits complex scientific, mathematical, or technical research query.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Web & Academic Search",
      "description": "Agent queries arXiv and academic search engines for relevant papers.",
      "badge": "Search"
    },
    {
      "step": 3,
      "title": "DeepSeek-R1 Extended Thinking",
      "description": "Generates detailed chain-of-thought in `<think>` block, testing hypotheses and edge cases.",
      "badge": "Thinking"
    },
    {
      "step": 4,
      "title": "Self-Verification & Refinement",
      "description": "Critiques reasoning chain, verifies mathematical formulas, and eliminates contradictions.",
      "badge": "Verification"
    },
    {
      "step": 5,
      "title": "Comprehensive Report Delivery",
      "description": "Delivers rigorous, structured research report with complete citations.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "DeepSeek-R1 is available on Hugging Face, Ollama (`ollama run deepseek-r1`), vLLM, and DeepSeek API.",
  "useCases": [
    {
      "title": "Academic Literature Reviews & Meta-Analyses",
      "description": "Synthesize hundreds of academic papers to identify research gaps and state-of-the-art results.",
      "badge": "Academic"
    },
    {
      "title": "Complex Algorithm & Cryptography Design",
      "description": "Formulate mathematically rigorous algorithms and verify cryptographic proofs.",
      "badge": "Math"
    },
    {
      "title": "Competitive Market & Technological Forecasting",
      "description": "Analyze patent filings, financial statements, and technological roadmaps.",
      "badge": "Forecasting"
    },
    {
      "title": "Medical & Pharmaceutical Mechanism Research",
      "description": "Explore biochemical pathways, drug interactions, and clinical trial results.",
      "badge": "Healthcare"
    }
  ]
},
  "gpt-researcher": {
  "longDescription": "**GPT Researcher** is an open-source autonomous agent designed for comprehensive online research on any topic with over 18,000 GitHub stars. Developed to eliminate the hours required to research complex topics, GPT Researcher autonomously scrapes, filters, aggregates, and summarizes information from 20+ web sources—producing exhaustive, objective research reports with proper citations.",
  "architecturePillars": [
    {
      "title": "Multi-Source Parallel Scraping Engine",
      "description": "Queries search engines and scrapes 20+ relevant web pages simultaneously using Playwright and BeautifulSoup.",
      "badge": "Scraping Engine"
    },
    {
      "title": "Planner & Writer Dual-Agent Architecture",
      "description": "Planner agent generates sub-topic research questions; Writer agent aggregates facts into a cohesive report.",
      "badge": "Dual-Agent"
    },
    {
      "title": "Vector Embedding & Information Filtering",
      "description": "Embeds scraped content locally to extract high-signal paragraphs while filtering out ads and fluff.",
      "badge": "Filtering"
    },
    {
      "title": "Exportable Report Formats",
      "description": "Exports final reports to PDF, Word (DOCX), Markdown, and JSON with formatted citations.",
      "badge": "Export"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Comprehensive Research Reports",
      "description": "Generates 2,000+ word detailed research papers complete with headers, tables, and citations.",
      "tag": "Deep Research"
    },
    {
      "title": "Parallel Multi-Site Scraping",
      "description": "Scrapes dozens of web pages in parallel, drastically reducing research turnaround time.",
      "tag": "Speed"
    },
    {
      "title": "Objective Fact Aggregation",
      "description": "Aggregates diverse perspectives across multiple sources to prevent single-source bias.",
      "tag": "Objectivity"
    },
    {
      "title": "Verified Citation Footnotes",
      "description": "Every factual claim is backed by exact source URLs and citations.",
      "tag": "Citations"
    },
    {
      "title": "Customizable Report Layouts",
      "description": "Generate Detailed Reports, Summary Briefs, Outline Overviews, or Custom Layouts.",
      "tag": "Customization"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 18,000 GitHub stars with active research developer community.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Research Topic Ingestion",
      "description": "User enters research query and selects report type (Detailed, Summary, Outline).",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Sub-Topic Query Generation",
      "description": "Planner agent generates 5-10 targeted sub-queries to explore different dimensions.",
      "badge": "Planning"
    },
    {
      "step": 3,
      "title": "Parallel Web Search & Scraping",
      "description": "Scrapes top search results across Google, DuckDuckGo, and Tavily in parallel.",
      "badge": "Scraping"
    },
    {
      "step": 4,
      "title": "Context Embedding & Filtering",
      "description": "Extracts and ranks high-relevance paragraphs from scraped content.",
      "badge": "Filtering"
    },
    {
      "step": 5,
      "title": "Report Synthesis & Export",
      "description": "Writer agent compiles full research report and exports to PDF/Markdown.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "GPT Researcher installs via pip (`pip install gpt-researcher`). It connects with OpenAI, Anthropic, Tavily, and local Ollama models.",
  "useCases": [
    {
      "title": "Competitive Market & Industry Analysis",
      "description": "Generate comprehensive market landscape reports covering competitors, pricing, and trends.",
      "badge": "Market Research"
    },
    {
      "title": "Academic & Scientific Literature Synthesis",
      "description": "Gather and summarize recent publications and breakthroughs on scientific topics.",
      "badge": "Academic"
    },
    {
      "title": "Executive Briefing Authoring",
      "description": "Produce concise, factual briefing documents for executive decision-makers.",
      "badge": "Executive"
    },
    {
      "title": "Investigative Journalism Research",
      "description": "Collect facts and cross-reference sources on complex investigative topics.",
      "badge": "Journalism"
    }
  ]
},
  "storm": {
  "longDescription": "**STORM** (Synthesis of Topic Outlines through Repeated Multiperspective Questioning) is an open-source autonomous research agent developed by Stanford University's NLP Group with over 15,000 GitHub stars. Designed to generate comprehensive, Wikipedia-style research articles from scratch, STORM simulates **perspective-driven interviews** between simulated experts to uncover diverse angles on complex topics.",
  "architecturePillars": [
    {
      "title": "Multiperspective Questioning Engine",
      "description": "Simulates diverse expert personas who ask probing questions to uncover different angles of a topic.",
      "badge": "Perspectives"
    },
    {
      "title": "Two-Stage Writing Pipeline",
      "description": "Stage 1: Pre-writing information gathering via simulated interviews; Stage 2: Full-article synthesis.",
      "badge": "Two-Stage"
    },
    {
      "title": "Curated Citation & Reference Grounding",
      "description": "Cites every assertion with verified web references and builds comprehensive bibliography sections.",
      "badge": "Citations"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 15,000 GitHub stars created by Stanford NLP research team.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Wikipedia-Quality Article Generation",
      "description": "Produces structured 3,000+ word encyclopedic articles with comprehensive table of contents.",
      "tag": "Wikipedia Style"
    },
    {
      "title": "Perspective-Driven Interviews",
      "description": "Discovers nuanced sub-topics through simulated expert-to-expert dialogue.",
      "tag": "Dialogue"
    },
    {
      "title": "Automated Outline Formulation",
      "description": "Drafts and refines comprehensive multi-level section outlines.",
      "tag": "Outlines"
    },
    {
      "title": "Strict Citation Grounding",
      "description": "Every paragraph is grounded in retrieved search results with reference footnotes.",
      "tag": "Citations"
    },
    {
      "title": "Interactive Web UI & CLI",
      "description": "Explore generated articles in an interactive Wikipedia-like web reader.",
      "tag": "Web UI"
    },
    {
      "title": "Multi-Model Support",
      "description": "Supports OpenAI GPT-4o, Claude 3.7 Sonnet, and open-source models.",
      "tag": "Models"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Topic Ingestion",
      "description": "User enters broad research topic (e.g. 'Solid-State Battery Technology').",
      "badge": "Topic"
    },
    {
      "step": 2,
      "title": "Perspective Discovery",
      "description": "STORM identifies diverse stakeholder perspectives (Material Scientist, EV Manufacturer, Policy Maker).",
      "badge": "Perspectives"
    },
    {
      "step": 3,
      "title": "Simulated Expert Interviews",
      "description": "Simulated experts ask probing questions; STORM searches the web to answer them.",
      "badge": "Interviews"
    },
    {
      "step": 4,
      "title": "Hierarchical Outline Assembly",
      "description": "Synthesizes interview findings into a structured multi-level table of contents.",
      "badge": "Outlines"
    },
    {
      "step": 5,
      "title": "Full Article Synthesis",
      "description": "Writes full article section by section and appends verified references bibliography.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "STORM installs via pip (`pip install knowledge-storm`). It connects with OpenAI, Anthropic, You.com, and Bing Search.",
  "useCases": [
    {
      "title": "Encyclopedic Knowledge Base Creation",
      "description": "Build comprehensive Wikipedia-style knowledge bases for emerging technical domains.",
      "badge": "Knowledge"
    },
    {
      "title": "Corporate Industry Landscape Reports",
      "description": "Generate detailed market primers and technological overviews for enterprise strategy.",
      "badge": "Strategy"
    },
    {
      "title": "Academic Topic Exploration",
      "description": "Quickly get up to speed on unfamiliar scientific fields with structured overviews.",
      "badge": "Academic"
    },
    {
      "title": "Educational Curriculum Authoring",
      "description": "Draft comprehensive study guides and textbook-style chapter overviews.",
      "badge": "Education"
    }
  ]
},
  "paperqa": {
  "longDescription": "**PaperQA** is an open-source Python library developed by FutureHouse and academic researchers with over 6,000 GitHub stars for high-accuracy scientific literature question answering and RAG over academic papers (PDFs). Unlike generic RAG tools, PaperQA uses full-text paper parsing, citation anchoring, and iterative answer synthesis to ensure zero hallucinated citations.",
  "architecturePillars": [
    {
      "title": "Citation-Anchored Scientific RAG",
      "description": "Parses PDF full text, figures, and references, generating verified in-text citations (e.g. `[Smith et al., 2023]`).",
      "badge": "Citation Core"
    },
    {
      "title": "Evidence Scoring & Filtering",
      "description": "Scores extracted paper excerpts for relevance and filters out irrelevant context before generation.",
      "badge": "Evidence Filter"
    },
    {
      "title": "Iterative Multi-Paper Synthesis",
      "description": "Synthesizes evidence from dozens of papers incrementally to build comprehensive answers.",
      "badge": "Synthesis"
    },
    {
      "title": "PaperQA2 Agentic Literature Search",
      "description": "Supercharged agent capable of searching bioRxiv, PubMed, and Semantic Scholar autonomously.",
      "badge": "PaperQA2"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Hallucination-Free Scientific Q&A",
      "description": "Answers complex scientific questions backed strictly by verified citations from uploaded papers.",
      "tag": "Accuracy"
    },
    {
      "title": "Automated Academic PDF Ingestion",
      "description": "Ingests hundreds of PDF papers with automatic title, author, and year metadata extraction.",
      "tag": "PDF Parsing"
    },
    {
      "title": "Formal Academic Bibliography",
      "description": "Appends a formal APA/BibTeX reference list to every generated answer.",
      "tag": "Bibliography"
    },
    {
      "title": "PubMed & Semantic Scholar Search",
      "description": "Automatically finds and downloads relevant open-access papers from scientific databases.",
      "tag": "Literature Search"
    },
    {
      "title": "Multi-Model Flexibility",
      "description": "Connects with Claude 3.7 Sonnet, GPT-4o, and local models via LiteLLM.",
      "tag": "Models"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Maintained by FutureHouse AI research institute.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Paper PDF Ingestion",
      "description": "Loads and chunks academic PDF papers into local vector store with metadata.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "Scientific Question Ingestion",
      "description": "User enters research question (e.g. 'What is the efficacy of mRNA vaccines in immunocompromised patients?').",
      "badge": "Query"
    },
    {
      "step": 3,
      "title": "Evidence Extraction & Scoring",
      "description": "Retrieves top passages from across all papers and calculates evidence relevance scores.",
      "badge": "Evidence"
    },
    {
      "step": 4,
      "title": "Iterative Synthesis",
      "description": "Synthesizes answer incorporating evidence while anchoring every sentence with exact citations.",
      "badge": "Synthesis"
    },
    {
      "step": 5,
      "title": "Answer & Bibliography Delivery",
      "description": "Outputs comprehensive scientific answer with formal academic bibliography.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "PaperQA installs via pip (`pip install paper-qa`). It connects with OpenAI, Anthropic, Semantic Scholar, and local LLMs.",
  "useCases": [
    {
      "title": "Biomedical & Clinical Trial Research",
      "description": "Answer clinical questions across hundreds of medical trial papers with zero hallucination.",
      "badge": "Biomedical"
    },
    {
      "title": "Academic Literature Review Authoring",
      "description": "Synthesize methodologies and findings across scientific papers for grant proposals.",
      "badge": "Academic"
    },
    {
      "title": "Pharma Drug Discovery Analysis",
      "description": "Evaluate drug mechanisms and target interactions from published literature.",
      "badge": "Pharma"
    },
    {
      "title": "Materials Science & Engineering Research",
      "description": "Extract material properties and experimental recipes from engineering papers.",
      "badge": "Engineering"
    }
  ]
},
  "elicit": {
  "longDescription": "**Elicit** is an AI research assistant platform designed for researchers, scientists, and analysts. Powered by language models and indexing over 200 million academic papers, Elicit automates literature reviews, extracts structured data from research papers (methodologies, sample sizes, outcomes), and synthesizes findings into customizable comparison matrices.",
  "architecturePillars": [
    {
      "title": "200M+ Academic Paper Semantic Index",
      "description": "Semantic search across Semantic Scholar, PubMed, and arXiv databases for instant paper discovery.",
      "badge": "Paper Index"
    },
    {
      "title": "Structured Data Extraction Table",
      "description": "Extracts custom columns (sample size, intervention, outcome, dosage) from papers automatically.",
      "badge": "Data Extraction"
    },
    {
      "title": "Multi-Paper Research Synthesis",
      "description": "Synthesizes high-level consensus summaries across top relevant studies.",
      "badge": "Synthesis"
    },
    {
      "title": "Strict Citation Verification",
      "description": "Links every extracted insight directly to the corresponding sentence in the original PDF.",
      "badge": "Verification"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Literature Search",
      "description": "Find relevant research papers using natural language questions without Boolean keywords.",
      "tag": "Search"
    },
    {
      "title": "Custom Column Data Extraction",
      "description": "Define custom columns (e.g. 'Participant Age', 'Main Result') to extract into comparison tables.",
      "tag": "Table Extraction"
    },
    {
      "title": "Consensus Synthesis Across Papers",
      "description": "Summarizes the overall scientific consensus and conflicting findings across studies.",
      "tag": "Consensus"
    },
    {
      "title": "Direct PDF Sentence Highlighting",
      "description": "Click any table cell to view the exact highlighted sentence in the source PDF.",
      "tag": "Traceability"
    },
    {
      "title": "BibTeX & RIS Export",
      "description": "Export paper references to Zotero, Mendeley, and EndNote seamlessly.",
      "tag": "Export"
    },
    {
      "title": "Systematic Review Acceleration",
      "description": "Reduce literature screening time from weeks to hours.",
      "tag": "Productivity"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Research Question Ingestion",
      "description": "User enters research question (e.g. 'Does creatine supplementation improve cognitive performance?').",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Semantic Literature Search",
      "description": "Queries 200M+ academic paper database to identify top relevant empirical studies.",
      "badge": "Search"
    },
    {
      "step": 3,
      "title": "Structured Data Extraction",
      "description": "Extracts methodology, sample size, intervention, and key findings from each paper.",
      "badge": "Extraction"
    },
    {
      "step": 4,
      "title": "Synthesis Across Studies",
      "description": "Generates high-level summary synthesizing the overall weight of evidence.",
      "badge": "Synthesis"
    },
    {
      "step": 5,
      "title": "Comparison Table Delivery",
      "description": "Outputs interactive comparison table with export options to CSV/BibTeX.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Elicit is accessible via web at `elicit.com`. It integrates with Zotero, Mendeley, and academic reference managers.",
  "useCases": [
    {
      "title": "Systematic Literature Reviews",
      "description": "Screen hundreds of papers and extract study parameters for meta-analyses.",
      "badge": "Systematic Review"
    },
    {
      "title": "Clinical Medicine & Healthcare Research",
      "description": "Evaluate clinical trial outcomes and treatment efficacies across published studies.",
      "badge": "Healthcare"
    },
    {
      "title": "Policy & Economic Impact Analysis",
      "description": "Assess empirical evidence on public policy and economic interventions.",
      "badge": "Policy"
    },
    {
      "title": "Academic Thesis Literature Scoping",
      "description": "Help graduate students map the state of research in their thesis domain.",
      "badge": "Academic"
    }
  ]
},
  "perplexity-agent": {
  "longDescription": "**Perplexity Pro Agent** is the advanced conversational search and research agent developed by Perplexity AI. By combining multi-step reasoning, real-time web index querying, multi-source verification, and mathematical code execution, Perplexity Pro Agent delivers comprehensive, verified answers to complex questions with inline source citations.",
  "architecturePillars": [
    {
      "title": "Real-Time Web Search & Retrieval",
      "description": "Queries live web indexes across thousands of sources to ground answers in real-time information.",
      "badge": "Web Search"
    },
    {
      "title": "Multi-Step Pro Reasoning Engine",
      "description": "Decomposes complex questions into sub-queries, analyzes conflicting reports, and executes Python code.",
      "badge": "Pro Reasoning"
    },
    {
      "title": "Inline Citation & Footnote Anchoring",
      "description": "Every factual assertion is backed by clickable inline citation numbers linked to source URLs.",
      "badge": "Citations"
    },
    {
      "title": "Multi-Model Frontier Routing",
      "description": "Supports Claude 3.7 Sonnet, OpenAI GPT-4o, DeepSeek-R1, and custom Perplexity fine-tuned models.",
      "badge": "Multi-Model"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Real-Time Knowledge Search",
      "description": "Answers questions about breaking news, financial markets, and recent scientific developments.",
      "tag": "Real-Time"
    },
    {
      "title": "Pro Search Guided Follow-Ups",
      "description": "Asks clarifying questions when user intent is ambiguous before conducting deep research.",
      "tag": "Clarification"
    },
    {
      "title": "Code & Math Interpreter",
      "description": "Executes Python code in real time to solve mathematical formulas and analyze data tables.",
      "tag": "Code Interpreter"
    },
    {
      "title": "Collections & Knowledge Organization",
      "description": "Organize research threads into shareable Collections with dedicated system prompts.",
      "tag": "Collections"
    },
    {
      "title": "File & Image Upload Analysis",
      "description": "Upload PDFs, spreadsheets, and images to combine web search with private documents.",
      "tag": "Multimodal"
    },
    {
      "title": "Perplexity API (Sonar Models)",
      "description": "Developer API for integrating search-grounded LLM inference into third-party apps.",
      "tag": "API"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Query Ingestion",
      "description": "User submits research query; Pro Search determines if clarification is needed.",
      "badge": "Query"
    },
    {
      "step": 2,
      "title": "Multi-Query Search Decomposition",
      "description": "Generates multiple targeted search queries across live web indexes.",
      "badge": "Search"
    },
    {
      "step": 3,
      "title": "Content Scraping & Fact Extraction",
      "description": "Scrapes top search results and extracts high-signal paragraphs.",
      "badge": "Extraction"
    },
    {
      "step": 4,
      "title": "Grounded Synthesis & Code Execution",
      "description": "Synthesizes answer, executes Python calculations if needed, and embeds citations.",
      "badge": "Synthesis"
    },
    {
      "step": 5,
      "title": "Verified Answer Delivery",
      "description": "Presents formatted answer with clickable source domain cards and related follow-up prompts.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Perplexity is accessible via web at `perplexity.ai`, iOS/Android apps, Chrome extension, and REST API (Sonar models).",
  "useCases": [
    {
      "title": "Comprehensive Real-Time Market Research",
      "description": "Research latest market trends, earnings reports, and breaking industry news.",
      "badge": "Market Research"
    },
    {
      "title": "Academic & Technical Fact Finding",
      "description": "Quickly verify technical specifications, library documentation, and scientific claims.",
      "badge": "Technical"
    },
    {
      "title": "Product Comparison & Purchasing Decisions",
      "description": "Compare product features, professional reviews, and pricing across retailers.",
      "badge": "Purchasing"
    },
    {
      "title": "Search-Grounded API Applications",
      "description": "Power internal enterprise search tools with live citation-backed API endpoints.",
      "badge": "API Integration"
    }
  ]
},
  "consensus": {
  "longDescription": "**Consensus** is an AI academic search engine that uses natural language processing to extract and summarize scientific consensus from over 200 million peer-reviewed research papers. Designed to provide evidence-based answers, Consensus features the **Consensus Meter**—which quantifies the percentage of studies that agree, disagree, or are neutral on controversial research questions.",
  "architecturePillars": [
    {
      "title": "200M+ Peer-Reviewed Paper Index",
      "description": "Searches directly across Semantic Scholar and scientific publisher databases for peer-reviewed studies.",
      "badge": "Paper Index"
    },
    {
      "title": "Consensus Meter™ Analytical Core",
      "description": "Quantifies scientific agreement (Yes / No / Inconclusive) across dozens of published studies.",
      "badge": "Consensus Meter"
    },
    {
      "title": "Study Quality & Rigor Metrics",
      "description": "Displays journal impact factors (SJR), study designs (RCT, meta-analysis), and citation counts.",
      "badge": "Study Quality"
    },
    {
      "title": "Automated Evidence Summarization",
      "description": "Generates high-level synthesis paragraphs summarizing top findings with exact study citations.",
      "badge": "Summarization"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Evidence-Based Question Answering",
      "description": "Ask direct scientific questions (e.g. 'Does zinc reduce the duration of the common cold?').",
      "tag": "Evidence Q&A"
    },
    {
      "title": "Consensus Meter Percentage Breakdown",
      "description": "Visual gauge showing percentage of studies supporting or refuting the premise.",
      "tag": "Consensus Meter"
    },
    {
      "title": "Study Design Badges",
      "description": "Quickly identify Randomized Controlled Trials (RCTs), Meta-Analyses, and Systematic Reviews.",
      "tag": "Study Design"
    },
    {
      "title": "One-Sentence Study Takeaways",
      "description": "Extracts the bottom-line conclusion from every indexed paper.",
      "tag": "Takeaways"
    },
    {
      "title": "Export to Zotero & CSV",
      "description": "Export paper references and extracted data to reference managers.",
      "tag": "Export"
    },
    {
      "title": "GPT-4 Grounded Synthesis",
      "description": "Synthesizes multi-study conclusions with zero hallucination.",
      "tag": "Synthesis"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Scientific Question Ingestion",
      "description": "User enters research question in natural language.",
      "badge": "Query"
    },
    {
      "step": 2,
      "title": "Peer-Reviewed Literature Search",
      "description": "Searches 200M+ academic paper database for relevant empirical studies.",
      "badge": "Search"
    },
    {
      "step": 3,
      "title": "Study Extraction & Outcome Classification",
      "description": "Extracts key conclusions and classifies study outcomes (Yes / No / Neutral).",
      "badge": "Classification"
    },
    {
      "step": 4,
      "title": "Consensus Meter Calculation",
      "description": "Calculates overall consensus percentage and study quality weighting.",
      "badge": "Consensus"
    },
    {
      "step": 5,
      "title": "Answer & Study Cards Delivery",
      "description": "Renders consensus summary, visual meter, and individual study cards.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Consensus is accessible via web at `consensus.app` and custom ChatGPT plugin.",
  "useCases": [
    {
      "title": "Evidence-Based Health & Nutrition Research",
      "description": "Find scientific consensus on supplements, diets, and medical interventions.",
      "badge": "Health"
    },
    {
      "title": "Public Policy & Economics Scoping",
      "description": "Evaluate scientific evidence on educational methods, climate policies, and economic regulations.",
      "badge": "Policy"
    },
    {
      "title": "Academic Literature Scoping",
      "description": "Quickly discover the dominant scientific consensus when starting new research projects.",
      "badge": "Academic"
    },
    {
      "title": "Science Communication & Fact Checking",
      "description": "Verify factual claims against peer-reviewed scientific literature.",
      "badge": "Fact Checking"
    }
  ]
},
  "connected-papers": {
  "longDescription": "**Connected Papers** is a visual exploration tool for researchers and scientists that builds interactive visual graphs of academic papers. By analyzing co-citation and bibliographic coupling across millions of papers, Connected Papers lets researchers discover seminal works, recent breakthroughs, and related research fields without needing keyword search.",
  "architecturePillars": [
    {
      "title": "Bibliographic Coupling & Co-Citation Graph",
      "description": "Calculates similarity based on citation overlap rather than simple text keywords, finding conceptually similar papers.",
      "badge": "Graph Core"
    },
    {
      "title": "Force-Directed Visual Cluster Map",
      "description": "Visual node graph where node size represents citation count and proximity represents similarity.",
      "badge": "Visualization"
    },
    {
      "title": "Prior Works & Derivative Works Discovery",
      "description": "Identifies foundational prior papers and recent derivative works in one click.",
      "badge": "Discovery"
    },
    {
      "title": "Semantic Scholar & Crossref Integration",
      "description": "Connected to major academic bibliographic registries with real-time citation tracking.",
      "badge": "Registries"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Visual Research Graph Mapping",
      "description": "Explore related academic papers in an interactive 2D visual cluster graph.",
      "tag": "Visual Graphs"
    },
    {
      "title": "Seminal Prior Works Identification",
      "description": "Find the foundational papers that all papers in the cluster cite.",
      "tag": "Prior Works"
    },
    {
      "title": "Recent Derivative Works Discovery",
      "description": "Find recent breakthroughs and follow-up studies that build on the origin paper.",
      "tag": "Derivative Works"
    },
    {
      "title": "Zero Keyword Guessing",
      "description": "Discovers relevant papers even if authors used completely different terminology.",
      "tag": "Co-Citation"
    },
    {
      "title": "One-Click PDF & DOI Links",
      "description": "Direct links to open-access PDFs, publisher pages, and Semantic Scholar.",
      "tag": "PDF Links"
    },
    {
      "title": "Zotero & Mendeley Export",
      "description": "Save graphs and export bibliographies to reference managers.",
      "tag": "Export"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Origin Paper Selection",
      "description": "User enters paper title, DOI, or arXiv URL.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Bibliographic Similarity Analysis",
      "description": "Analyzes co-citation and bibliographic coupling matrices.",
      "badge": "Analysis"
    },
    {
      "step": 3,
      "title": "Graph Layout Calculation",
      "description": "Computes 2D force-directed layout with clustered nodes.",
      "badge": "Graph Layout"
    },
    {
      "step": 4,
      "title": "Interactive Graph Rendering",
      "description": "Renders interactive graph where node size indicates citations.",
      "badge": "Rendering"
    },
    {
      "step": 5,
      "title": "Prior & Derivative Works Exploration",
      "description": "User explores seminal prior works and recent derivative papers.",
      "badge": "Exploration"
    }
  ],
  "integrationEcosystem": "Connected Papers is accessible via web at `connectedpapers.com` and integrates with Zotero.",
  "useCases": [
    {
      "title": "Academic Literature Exploration",
      "description": "Map out an entire academic research field starting from a single seed paper.",
      "badge": "Academic"
    },
    {
      "title": "Finding Seminal Foundational Papers",
      "description": "Discover the foundational theoretical papers cited across an entire domain.",
      "badge": "Foundational"
    },
    {
      "title": "Tracking Recent Breakthroughs",
      "description": "Find the latest follow-up papers published in the last 12 months.",
      "badge": "Breakthroughs"
    },
    {
      "title": "Interdisciplinary Research Discovery",
      "description": "Discover research in adjacent disciplines studying the same fundamental problem.",
      "badge": "Interdisciplinary"
    }
  ]
},
  "chatpdf": {
  "longDescription": "**ChatPDF** is an AI-powered document analysis platform that lets users upload PDF documents—such as research papers, textbooks, legal contracts, user manuals, and financial filings—to ask questions, extract data, and generate summaries using natural language.",
  "architecturePillars": [
    {
      "title": "High-Speed PDF Document Ingestion",
      "description": "Extracts text, tables, and section headings from multi-hundred-page PDF files.",
      "badge": "PDF Parsing"
    },
    {
      "title": "Vector Embedding & Semantic RAG",
      "description": "Embeds document pages into vector stores for sub-second retrieval.",
      "badge": "RAG"
    },
    {
      "title": "Source Page Number Citations",
      "description": "Every answer includes clickable page number references linking directly to the PDF viewer.",
      "badge": "Citations"
    },
    {
      "title": "Multi-Language Document Translation",
      "description": "Upload PDFs in any language and chat in your preferred language.",
      "badge": "Multilingual"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Chat with Any PDF",
      "description": "Upload research papers, legal contracts, or textbooks and ask natural language questions.",
      "tag": "PDF Chat"
    },
    {
      "title": "Direct Page Number References",
      "description": "Click page number pills to jump directly to the source page in the built-in PDF reader.",
      "tag": "Page Links"
    },
    {
      "title": "Automated Document Summaries",
      "description": "Generates an instant 3-point summary and suggested questions upon upload.",
      "tag": "Summaries"
    },
    {
      "title": "Multilingual Q&A",
      "description": "Chat in English with foreign-language research papers (German, Japanese, Chinese).",
      "tag": "Multilingual"
    },
    {
      "title": "Large File Support",
      "description": "Handles multi-hundred-page textbooks and financial reports seamlessly.",
      "tag": "Large Files"
    },
    {
      "title": "Secure & Private Storage",
      "description": "Encrypted cloud storage with automatic file deletion options.",
      "tag": "Privacy"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "PDF Upload",
      "description": "User uploads PDF document in web browser.",
      "badge": "Upload"
    },
    {
      "step": 2,
      "title": "Text Extraction & Embedding",
      "description": "Extracts text per page and builds semantic vector index.",
      "badge": "Indexing"
    },
    {
      "step": 3,
      "title": "Question Ingestion",
      "description": "User enters question in chat sidebar.",
      "badge": "Query"
    },
    {
      "step": 4,
      "title": "Semantic Page Retrieval",
      "description": "Retrieves top matching page passages from the PDF.",
      "badge": "Retrieval"
    },
    {
      "step": 5,
      "title": "Answer with Clickable Page Links",
      "description": "Outputs formatted answer with clickable source page number pills.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "ChatPDF is accessible via web at `chatpdf.com` and REST API.",
  "useCases": [
    {
      "title": "Academic Paper Quick Comprehension",
      "description": "Understand complex research papers and extract findings in minutes.",
      "badge": "Academic"
    },
    {
      "title": "Legal Contract Review & Clause Finding",
      "description": "Quickly locate indemnification clauses and termination conditions in agreements.",
      "badge": "Legal"
    },
    {
      "title": "Financial 10-K & Annual Report Analysis",
      "description": "Extract revenue figures, risk factors, and footnotes from financial filings.",
      "badge": "Finance"
    },
    {
      "title": "Student Textbook Study Assistance",
      "description": "Ask questions across university textbook chapters to prepare for exams.",
      "badge": "Education"
    }
  ]
},
  "chemcrow": {
  "longDescription": "**ChemCrow** is an open-source chemistry and molecular synthesis agent developed by researchers at EPFL and University of Rochester with over 1,500 GitHub stars. By connecting language models to 18 specialized chemistry tools (RDKit, IBM RXN, LitSearch, PubChem), ChemCrow can plan organic syntheses, search chemical literature, calculate molecular properties, and evaluate safety protocols.",
  "architecturePillars": [
    {
      "title": "18 Specialized Chemistry Expert Tools",
      "description": "Integrates RDKit (cheminformatics), IBM RXN (reaction prediction), PubChem (compound lookup), and LitSearch.",
      "badge": "Chemistry Tools"
    },
    {
      "title": "Organic Synthesis Planning Engine",
      "description": "Designs retrosynthetic routes to synthesize target molecules from commercially available starting materials.",
      "badge": "Synthesis"
    },
    {
      "title": "Safety & Chemical Weapon Guardrails",
      "description": "Built-in safety classifiers that detect and refuse synthesis of chemical weapons, explosives, and controlled toxins.",
      "badge": "Safety Guardrails"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Published in Nature Machine Intelligence and available on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Autonomous Retrosynthetic Planning",
      "description": "Proposes multi-step organic reaction pathways to synthesize complex target molecules.",
      "tag": "Retrosynthesis"
    },
    {
      "title": "Molecular Property Calculation (RDKit)",
      "description": "Computes LogP, molecular weight, topological polar surface area (TPSA), and QED drug-likeness.",
      "tag": "RDKit"
    },
    {
      "title": "Reaction Outcome Prediction (IBM RXN)",
      "description": "Predicts major products and yields of organic reactions using neural reaction models.",
      "tag": "Reaction AI"
    },
    {
      "title": "Chemical Safety Verification",
      "description": "Evaluates explosive hazards, toxicity, and GHS safety classifications for all reagents.",
      "tag": "Safety"
    },
    {
      "title": "Literature Search & SMILES Parsing",
      "description": "Searches PubChem and scientific papers for verified synthesis protocols.",
      "tag": "PubChem"
    },
    {
      "title": "Research Standard in AI Chemistry",
      "description": "The premier open-source benchmark for chemical reasoning agents.",
      "tag": "Research"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Synthesis Request Ingestion",
      "description": "User enters target molecule name or SMILES string (e.g. 'plan synthesis of paracetamol').",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Safety Protocol Check",
      "description": "Safety classifier verifies molecule is not a controlled toxin or chemical weapon.",
      "badge": "Safety"
    },
    {
      "step": 3,
      "title": "Tool-Augmented Retrosynthesis",
      "description": "Calls IBM RXN and RDKit tools to identify starting materials and reaction steps.",
      "badge": "Planning"
    },
    {
      "step": 4,
      "title": "Condition & Reagent Optimization",
      "description": "Searches PubChem and literature for optimal solvents, catalysts, and temperatures.",
      "badge": "Optimization"
    },
    {
      "step": 5,
      "title": "Step-by-Step Synthesis Protocol",
      "description": "Delivers complete laboratory synthesis protocol with GHS safety warnings.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "ChemCrow installs via pip (`pip install chemcrow`). It connects with OpenAI and chemistry API services.",
  "useCases": [
    {
      "title": "Pharmaceutical Drug Lead Synthesis",
      "description": "Design laboratory synthesis routes for novel drug-like candidate molecules.",
      "badge": "Pharma"
    },
    {
      "title": "Chemical Laboratory Safety Auditing",
      "description": "Verify safety risks, incompatibility warnings, and protective gear for experiments.",
      "badge": "Safety"
    },
    {
      "title": "Cheminformatics & Property Screening",
      "description": "Screen thousands of SMILES strings for drug-likeness and physicochemical properties.",
      "badge": "Cheminformatics"
    },
    {
      "title": "Organic Chemistry Education",
      "description": "Help chemistry students understand organic reaction mechanisms and retrosynthetic analysis.",
      "badge": "Education"
    }
  ]
},
  "genegpt": {
  "longDescription": "**GeneGPT** is an open-source biomedical agent developed by the National Center for Biotechnology Information (NCBI / NIH). GeneGPT augments language models with access to official NCBI Web APIs (Entrez, BLAST, Gene, PubMed)—enabling accurate, hallucination-free answers to complex genomic, genetic, and biological queries.",
  "architecturePillars": [
    {
      "title": "NCBI Entrez Web API Tool Integration",
      "description": "Interfaces directly with official National Institutes of Health (NIH) biomedical databases.",
      "badge": "NCBI Core"
    },
    {
      "title": "Genomic Sequence & Gene Search",
      "description": "Retrieves accurate gene IDs, nucleotide sequences, chromosomal locations, and homologues.",
      "badge": "Genomics"
    },
    {
      "title": "Hallucination-Free Biological Reasoning",
      "description": "Eliminates hallucinated gene identifiers by grounding all answers in live NCBI database lookups.",
      "badge": "Accuracy"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Created by NCBI/NIH computational biology researchers.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Accurate Gene & Protein Lookups",
      "description": "Query gene nomenclature, official symbols, aliases, and NCBI Gene IDs with 100% precision.",
      "tag": "Genetics"
    },
    {
      "title": "Chromosomal Location Mapping",
      "description": "Locate genomic coordinates and exon-intron boundaries across human and model organisms.",
      "tag": "Chromosomes"
    },
    {
      "title": "PubMed Literature Grounding",
      "description": "Fetch verified citations from PubMed for gene disease associations.",
      "tag": "PubMed"
    },
    {
      "title": "BLAST Sequence Search",
      "description": "Trigger nucleotide and protein BLAST searches via NCBI APIs.",
      "tag": "BLAST"
    },
    {
      "title": "Benchmark Top Performer (GeneQA)",
      "description": "Outperforms standard GPT-4 on the GeneQA genomic benchmark by over 30%.",
      "tag": "Benchmarking"
    },
    {
      "title": "NIH / NCBI Research Standard",
      "description": "Official academic reference for biomedical agent design.",
      "tag": "NIH"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Genomic Question Ingestion",
      "description": "User asks complex genomic query (e.g. 'What is the chromosomal location of human BRCA1?').",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "NCBI API Call Formulation",
      "description": "GeneGPT formulates structured Entrez API call (`esearch`, `esummary`).",
      "badge": "API Call"
    },
    {
      "step": 3,
      "title": "Database Query Execution",
      "description": "Queries live NCBI database and retrieves structured XML/JSON response.",
      "badge": "Execution"
    },
    {
      "step": 4,
      "title": "Fact Extraction",
      "description": "Parses official gene ID, chromosome coordinates, and verified gene description.",
      "badge": "Extraction"
    },
    {
      "step": 5,
      "title": "Grounded Answer Delivery",
      "description": "Presents verified genomic answer with official NCBI Gene links.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "GeneGPT installs via Python. It connects with NCBI Entrez APIs and OpenAI.",
  "useCases": [
    {
      "title": "Genomic & Clinical Genetics Research",
      "description": "Look up gene functions, disease variants, and chromosomal loci without manual database searches.",
      "badge": "Genetics"
    },
    {
      "title": "Biomedical Literature Curation",
      "description": "Automate biological database annotation and entity extraction from literature.",
      "badge": "Biocuration"
    },
    {
      "title": "Bioinformatics Pipeline Assistance",
      "description": "Assist computational biologists in querying NCBI APIs via natural language.",
      "badge": "Bioinformatics"
    },
    {
      "title": "Medical Genetics Education",
      "description": "Help medical students and researchers learn genetic mechanisms with verified NIH data.",
      "badge": "Education"
    }
  ]
},
  "litmaps": {
  "longDescription": "**Litmaps** is an AI-powered literature discovery and citation mapping platform for scientists, medical researchers, and students. Litmaps generates dynamic, interactive visual citation maps that show how research papers connect across time, helping researchers discover related studies, identify seminal papers, and track emerging scientific trends.",
  "architecturePillars": [
    {
      "title": "Chronological Citation Mapping Engine",
      "description": "Visualizes papers across a timeline (X-axis: publication year; Y-axis: citation count) with direct citation lines.",
      "badge": "Citation Map"
    },
    {
      "title": "Automated Literature Monitoring (Litmaps Monitor)",
      "description": "Monitors scientific databases and sends automated alerts when new papers cite your research library.",
      "badge": "Monitoring"
    },
    {
      "title": "Semantic Scholar & Crossref Index",
      "description": "Indexed across 200M+ academic papers with real-time citation network graph updates.",
      "badge": "Paper Index"
    },
    {
      "title": "Zotero & Mendeley Sync",
      "description": "Seamless two-way sync with Zotero, Mendeley, and EndNote reference managers.",
      "badge": "Sync"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Interactive Visual Citation Maps",
      "description": "Visualize citation relationships chronologically to see how scientific ideas evolved.",
      "tag": "Visual Maps"
    },
    {
      "title": "Seminal Paper Discovery",
      "description": "Instantly spot the most highly-cited foundational papers in any research field.",
      "tag": "Foundational"
    },
    {
      "title": "Automated Literature Alerts",
      "description": "Receive alerts when new papers matching your research topics are published.",
      "tag": "Alerts"
    },
    {
      "title": "Visual Gap Analysis",
      "description": "Identify overlooked papers and emerging sub-fields in your research area.",
      "tag": "Gap Analysis"
    },
    {
      "title": "Direct Open-Access PDF Links",
      "description": "One-click access to open-access PDF papers via Unpaywall and publisher DOIs.",
      "tag": "PDFs"
    },
    {
      "title": "Team Collaboration & Sharing",
      "description": "Share interactive research maps with co-authors and lab members via URL.",
      "tag": "Sharing"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Seed Paper / Topic Ingestion",
      "description": "User enters seed paper title, DOI, or uploads Zotero library collection.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Citation Network Graph Building",
      "description": "Litmaps queries citation databases to map all incoming and outgoing citations.",
      "badge": "Graph"
    },
    {
      "step": 3,
      "title": "Chronological Timeline Rendering",
      "description": "Renders visual map plotting papers by year and citation impact.",
      "badge": "Rendering"
    },
    {
      "step": 4,
      "title": "Interactive Exploration",
      "description": "User clicks nodes to inspect abstracts, expand citation branches, and discover related papers.",
      "badge": "Exploration"
    },
    {
      "step": 5,
      "title": "Export & Monitor",
      "description": "Exports bibliography to Zotero/BibTeX and enables automated monitoring alerts.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Litmaps is accessible via web at `litmaps.com`. It integrates with Zotero, Mendeley, and major academic publishers.",
  "useCases": [
    {
      "title": "Academic Literature Mapping",
      "description": "Map out the complete history and current frontier of an academic research field.",
      "badge": "Academic"
    },
    {
      "title": "PhD Thesis Literature Review",
      "description": "Ensure zero seminal papers are missed in doctoral dissertation literature reviews.",
      "badge": "Thesis"
    },
    {
      "title": "Grant Proposal Preparation",
      "description": "Demonstrate scientific lineage and historical context in research grant applications.",
      "badge": "Grants"
    },
    {
      "title": "Continuous Lab Research Monitoring",
      "description": "Automatically track new publications citing your research laboratory's work.",
      "badge": "Monitoring"
    }
  ]
},
  "mindsearch": {
  "longDescription": "**MindSearch** is an open-source multi-agent web research engine developed by Shanghai AI Laboratory and CUHK with over 7,000 GitHub stars. Designed to mimic human researcher problem solving, MindSearch decomposes complex open-ended questions into multi-hop search task graphs—deploying specialized WebSearcher agents to query search engines, filter noise, and synthesize exhaustive 3,000+ word reports.",
  "architecturePillars": [
    {
      "title": "WebPlanner Graph Decomposition Engine",
      "description": "Decomposes complex questions into Directed Acyclic Graphs (DAG) of atomic search queries.",
      "badge": "WebPlanner"
    },
    {
      "title": "Parallel WebSearcher Worker Agents",
      "description": "Dispatches concurrent worker agents to query search engines and scrape high-signal web pages.",
      "badge": "WebSearcher"
    },
    {
      "title": "Multi-Hop Information Synthesis",
      "description": "Chains findings from earlier search nodes into downstream sub-queries to resolve multi-hop queries.",
      "badge": "Multi-Hop"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 7,000 GitHub stars and designed to run with local models via LMDeploy.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Multi-Hop Web Research",
      "description": "Answers complex multi-layered questions that cannot be solved by a single search query.",
      "tag": "Multi-Hop"
    },
    {
      "title": "Exhaustive Deep Research Reports",
      "description": "Generates comprehensive 3,000+ word technical reports with complete source citations.",
      "tag": "Deep Research"
    },
    {
      "title": "Parallel Multi-Query Search",
      "description": "Executes dozens of targeted search queries in parallel, reducing research time to under 1 minute.",
      "tag": "Speed"
    },
    {
      "title": "Visual Thought Graph UI",
      "description": "Interactive web visualizer showing the live execution graph of search agents in real time.",
      "tag": "Visual Graph"
    },
    {
      "title": "Local & Cloud Model Support",
      "description": "Runs locally on consumer GPUs with InternLM2.5/Llama 3 via LMDeploy or cloud APIs.",
      "tag": "Models"
    },
    {
      "title": "Open Source Research Standard",
      "description": "Established academic benchmark for multi-agent web research.",
      "tag": "Research"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Question Ingestion by WebPlanner",
      "description": "WebPlanner receives complex research question and builds search DAG.",
      "badge": "Planning"
    },
    {
      "step": 2,
      "title": "Parallel Searcher Dispatch",
      "description": "Spawns WebSearcher agents to query search engines for starting nodes.",
      "badge": "Dispatch"
    },
    {
      "step": 3,
      "title": "Web Scraping & Fact Extraction",
      "description": "Searchers scrape top results, filter noise, and extract high-signal answers.",
      "badge": "Extraction"
    },
    {
      "step": 4,
      "title": "Downstream Node Execution",
      "description": "Feeds extracted facts into dependent downstream nodes in the graph.",
      "badge": "Multi-Hop"
    },
    {
      "step": 5,
      "title": "Full Report Synthesis",
      "description": "WebPlanner aggregates all node outputs into an exhaustive report with citations.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "MindSearch installs via pip (`pip install -r requirements.txt`). It connects with LMDeploy, Ollama, OpenAI, and DuckDuckGo/Google search.",
  "useCases": [
    {
      "title": "Comprehensive Industry Competitive Audits",
      "description": "Generate exhaustive market landscape reports comparing 10+ competitor features and pricing.",
      "badge": "Market Research"
    },
    {
      "title": "Deep Technical Due Diligence",
      "description": "Investigate corporate histories, regulatory filings, and technological architectures.",
      "badge": "Due Diligence"
    },
    {
      "title": "Complex Multi-Hop Fact Finding",
      "description": "Resolve multi-layered questions connecting disparate historical, scientific, and news facts.",
      "badge": "Fact Finding"
    },
    {
      "title": "Academic Literature Scoping",
      "description": "Gather recent publications and scientific breakthroughs on emerging research topics.",
      "badge": "Academic"
    }
  ]
},
  "deep-research": {
  "longDescription": "**Open Deep Research** is an open-source implementation of autonomous long-horizon deep research agents (inspired by OpenAI Deep Research and Google Gemini Deep Research). Open Deep Research uses iterative web search, recursive sub-query generation, document scraping, and reflection loops to produce comprehensive 5,000+ word research reports.",
  "architecturePillars": [
    {
      "title": "Recursive Sub-Query Tree Search",
      "description": "Generates multi-level search trees that recursively explore unexplored sub-topics and contradictions.",
      "badge": "Tree Search"
    },
    {
      "title": "Full-Content Headless Web Scraping",
      "description": "Scrapes and parses full-length articles, PDF whitepapers, and dynamic web content.",
      "badge": "Scraping"
    },
    {
      "title": "Iterative Reflection & Gap Analysis",
      "description": "Identifies knowledge gaps in draft reports and autonomously launches follow-up searches.",
      "badge": "Reflection"
    },
    {
      "title": "Comprehensive Multi-Page Report Synthesis",
      "description": "Generates structured multi-chapter research dossiers complete with executive summaries and citations.",
      "badge": "Synthesis"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Long-Horizon Deep Research",
      "description": "Executes 20+ search turns and scrapes dozens of sources over several minutes of reasoning.",
      "tag": "Deep Research"
    },
    {
      "title": "Recursive Search Tree Generation",
      "description": "Expands search into deeper technical sub-topics based on initial findings.",
      "tag": "Tree Search"
    },
    {
      "title": "Gap Analysis & Follow-Up Quizzes",
      "description": "Self-evaluates report completeness and launches targeted follow-up queries.",
      "tag": "Self-Correction"
    },
    {
      "title": "Exhaustive Dossier Synthesis",
      "description": "Generates 5,000+ word detailed reports with tables, figures, and footnotes.",
      "tag": "Reporting"
    },
    {
      "title": "Multi-Model Support",
      "description": "Supports Claude 3.7 Sonnet, DeepSeek-R1, GPT-4o, and local models.",
      "tag": "Models"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Community-driven open-source deep research framework on GitHub.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Research Topic & Scope Formulation",
      "description": "User enters research topic; agent outlines primary investigation dimensions.",
      "badge": "Scoping"
    },
    {
      "step": 2,
      "title": "Initial Search & Scraping Turn",
      "description": "Executes broad search queries and scrapes top domain whitepapers and articles.",
      "badge": "Search"
    },
    {
      "step": 3,
      "title": "Recursive Sub-Query Tree Expansion",
      "description": "Identifies technical sub-topics and launches targeted secondary search loops.",
      "badge": "Deepening"
    },
    {
      "step": 4,
      "title": "Gap Analysis & Reflection",
      "description": "Audits collected facts for contradictions and fills missing data with follow-up searches.",
      "badge": "Reflection"
    },
    {
      "step": 5,
      "title": "Multi-Chapter Report Delivery",
      "description": "Compiles comprehensive research dossier with verified citation bibliography.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Open Deep Research runs via Python. It connects with Tavily, Firecrawl, OpenAI, Anthropic, and DeepSeek.",
  "useCases": [
    {
      "title": "Executive Strategic Dossiers",
      "description": "Produce exhaustive strategic briefings on emerging technologies and corporate acquisitions.",
      "badge": "Strategy"
    },
    {
      "title": "Financial & Equity Research Reports",
      "description": "Analyze public company filings, earnings calls, and industry trends.",
      "badge": "Finance"
    },
    {
      "title": "Technological State-of-the-Art Reviews",
      "description": "Map out the global competitive landscape and technical specifications in emerging AI fields.",
      "badge": "Technology"
    },
    {
      "title": "Policy & Geopolitical Analysis",
      "description": "Synthesize global policy debates, trade regulations, and international agreements.",
      "badge": "Policy"
    }
  ]
},
  "openperplex": {
  "longDescription": "**OpenPerplex** is an open-source conversational AI search engine API and UI built as an open alternative to Perplexity. OpenPerplex combines real-time Google/DuckDuckGo web search, web page content scraping, and frontier language models to deliver accurate, citation-backed answers with low latency.",
  "architecturePillars": [
    {
      "title": "Search-Augmented Generation Engine",
      "description": "Queries web search APIs, extracts relevant paragraphs from search results, and prompts LLMs with grounded context.",
      "badge": "Search RAG"
    },
    {
      "title": "Fast Scraping & Content Cleaning",
      "description": "Strips HTML clutter, cookies, and ads to feed clean markdown into language models.",
      "badge": "Content Prep"
    },
    {
      "title": "Inline Citation Mapping",
      "description": "Embeds clickable citation numbers linking directly to source web pages.",
      "badge": "Citations"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Self-hostable Python/FastAPI backend and React frontend.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Real-Time Web Search Q&A",
      "description": "Get answers to questions requiring current internet information with source citations.",
      "tag": "Web Search"
    },
    {
      "title": "Clickable Citation Footnotes",
      "description": "Every answer includes clickable citation badges linking to source websites.",
      "tag": "Citations"
    },
    {
      "title": "Fast API & Web UI",
      "description": "Clean REST API for developers and intuitive chat interface for end users.",
      "tag": "API"
    },
    {
      "title": "Multi-Model Gateway",
      "description": "Supports OpenAI, Anthropic Claude, Groq, and local Ollama models.",
      "tag": "Models"
    },
    {
      "title": "Self-Hostable Deployment",
      "description": "Deploy your own private AI search engine on private servers via Docker.",
      "tag": "Privacy"
    },
    {
      "title": "Open Source Community",
      "description": "Popular open-source search alternative on GitHub.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Query Ingestion",
      "description": "User enters search question via web UI or API.",
      "badge": "Query"
    },
    {
      "step": 2,
      "title": "Web Search API Dispatch",
      "description": "Queries Google Search / SearXNG to retrieve top relevant web links.",
      "badge": "Search"
    },
    {
      "step": 3,
      "title": "Web Content Scraping",
      "description": "Scrapes and extracts high-signal text from top search result URLs.",
      "badge": "Scraping"
    },
    {
      "step": 4,
      "title": "Grounded LLM Inference",
      "description": "Streams tokens from LLM grounded in the scraped context with citations.",
      "badge": "Inference"
    },
    {
      "step": 5,
      "title": "Answer & Source Cards Delivery",
      "description": "Renders formatted answer with interactive source domain cards.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "OpenPerplex installs via Docker or Python (`pip install -r requirements.txt`). It connects with OpenAI, Anthropic, Groq, and SearXNG.",
  "useCases": [
    {
      "title": "Private Enterprise Search Portal",
      "description": "Deploy a private, citation-backed AI search engine for corporate employees.",
      "badge": "Enterprise"
    },
    {
      "title": "Real-Time Information Verification",
      "description": "Verify breaking news and current events with direct source links.",
      "badge": "Fact Checking"
    },
    {
      "title": "Developer API for Grounded Search",
      "description": "Integrate live web-grounded AI answers into third-party customer apps.",
      "badge": "API"
    },
    {
      "title": "Cost-Effective AI Search",
      "description": "Host your own AI search engine using affordable API keys or local models.",
      "badge": "Cost Savings"
    }
  ]
},
  "researchrabbit": {
  "longDescription": "**ResearchRabbit** is an AI-powered visual literature exploration platform often described as the 'Spotify for Academic Papers'. ResearchRabbit allows researchers to create visual collections of research papers, generate interactive citation networks, discover related studies, and receive personalized recommendations as new papers are published.",
  "architecturePillars": [
    {
      "title": "Visual Paper Graph & Network Engine",
      "description": "Builds interactive 2D node graphs visualizing citation networks, co-authorships, and institutional affiliations.",
      "badge": "Network Graph"
    },
    {
      "title": "Collaborative Research Collections",
      "description": "Organize papers into shared collections with live synchronization with Zotero.",
      "badge": "Collections"
    },
    {
      "title": "Automated Recommendation Engine",
      "description": "Learns researcher interests from saved collections to recommend new relevant papers.",
      "badge": "Recommendations"
    },
    {
      "title": "Semantic Scholar Bibliographic Core",
      "description": "Indexed across 200M+ academic publications with real-time citation tracking.",
      "badge": "Paper Index"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Interactive Visual Literature Networks",
      "description": "Explore citation webs, early work, and later work in an intuitive visual canvas.",
      "tag": "Visual Canvas"
    },
    {
      "title": "Author & Co-Authorship Mapping",
      "description": "Discover top researchers in a field and explore their collaborative networks.",
      "tag": "Authors"
    },
    {
      "title": "Personalized Daily Paper Alerts",
      "description": "Receive notifications when new papers matching your collections are published.",
      "tag": "Alerts"
    },
    {
      "title": "Two-Way Zotero Synchronization",
      "description": "Sync paper collections bidirectionally with your Zotero reference library.",
      "tag": "Zotero Sync"
    },
    {
      "title": "One-Click Abstract & PDF Access",
      "description": "Read paper abstracts and access open-access PDFs directly in the app.",
      "tag": "PDFs"
    },
    {
      "title": "Free for Researchers",
      "description": "Freely accessible to academic researchers and students worldwide.",
      "tag": "Academic"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Collection Creation & Seed Paper Add",
      "description": "User creates a collection and adds a few initial seed papers.",
      "badge": "Collection"
    },
    {
      "step": 2,
      "title": "Citation Network Graph Building",
      "description": "ResearchRabbit maps all interconnected citations and co-authors.",
      "badge": "Graph"
    },
    {
      "step": 3,
      "title": "Interactive Canvas Exploration",
      "description": "User explores 'Similar Work', 'Earlier Work', and 'Later Work' branches visually.",
      "badge": "Exploration"
    },
    {
      "step": 4,
      "title": "Collection Refinement & Zotero Sync",
      "description": "Adds relevant papers to collection; automatically syncs to Zotero.",
      "badge": "Sync"
    },
    {
      "step": 5,
      "title": "Automated Monitoring Activation",
      "description": "Monitors scientific databases for newly published papers matching the collection.",
      "badge": "Monitoring"
    }
  ],
  "integrationEcosystem": "ResearchRabbit is accessible via web at `researchrabbit.ai` and integrates seamlessly with Zotero.",
  "useCases": [
    {
      "title": "Literature Review Scoping",
      "description": "Map out the complete landscape of an unfamiliar research domain in hours.",
      "badge": "Literature Review"
    },
    {
      "title": "Discovering Emerging Authors & Labs",
      "description": "Identify leading research groups and prolific authors working on niche problems.",
      "badge": "Authors"
    },
    {
      "title": "Ongoing Dissertation Monitoring",
      "description": "Track new publications in your doctoral field throughout your PhD studies.",
      "badge": "PhD"
    },
    {
      "title": "Interdisciplinary Research Mapping",
      "description": "Discover how adjacent scientific fields tackle similar research questions.",
      "badge": "Interdisciplinary"
    }
  ]
},
  "scholarcy": {
  "longDescription": "**Scholarcy** is an AI-powered academic article summarizer and study tool that turns complex research papers, book chapters, and reports into interactive **Summary Flashcards**. Scholarcy extracts key findings, study limitations, methodology details, data tables, and references—enabling researchers to screen papers in minutes.",
  "architecturePillars": [
    {
      "title": "Interactive Summary Flashcard Generator",
      "description": "Converts long PDF papers into modular flashcards (Key Highlights, Methodology, Results, Limitations).",
      "badge": "Flashcards"
    },
    {
      "title": "Automated Table & Figure Extraction",
      "description": "Extracts data tables from PDFs and converts them into downloadable Excel sheets.",
      "badge": "Table Extraction"
    },
    {
      "title": "Reference Link Resolver",
      "description": "Converts in-text citations into direct one-click links to open-access PDFs on Unpaywall and Google Scholar.",
      "badge": "References"
    },
    {
      "title": "Browser Extension & Cloud Library",
      "description": "Summarize papers directly from publisher websites with the Scholarcy Chrome extension.",
      "badge": "Extension"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Key Findings & Summary Flashcards",
      "description": "Read concise, structured summaries highlighting core research contributions.",
      "tag": "Summaries"
    },
    {
      "title": "Table-to-Excel Extraction",
      "description": "Extract complex data tables embedded inside PDFs directly into editable Excel files.",
      "tag": "Table Export"
    },
    {
      "title": "Study Limitations & Critique",
      "description": "Automatically extracts author-acknowledged limitations and future work directions.",
      "tag": "Limitations"
    },
    {
      "title": "One-Click Citation Resolver",
      "description": "Click any in-text reference to open the source paper instantly.",
      "tag": "Citations"
    },
    {
      "title": "Zotero & Notion Export",
      "description": "Export summary flashcards to Zotero, Notion, Word, and RIS files.",
      "tag": "Export"
    },
    {
      "title": "Chrome & Edge Extension",
      "description": "Summarize research papers with one click on ScienceDirect, Nature, and arXiv.",
      "tag": "Browser Ext"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "PDF Upload / Browser Extension Trigger",
      "description": "User uploads PDF or clicks Scholarcy extension on publisher page.",
      "badge": "Upload"
    },
    {
      "step": 2,
      "title": "Structural PDF Decomposition",
      "description": "Extracts sections, headers, tables, figures, and reference list.",
      "badge": "Parsing"
    },
    {
      "step": 3,
      "title": "AI Information Extraction",
      "description": "Extracts key contributions, methodology parameters, and limitations.",
      "badge": "Extraction"
    },
    {
      "step": 4,
      "title": "Flashcard Generation",
      "description": "Organizes extracted insights into interactive modular summary cards.",
      "badge": "Flashcards"
    },
    {
      "step": 5,
      "title": "Export to Notion / Zotero",
      "description": "Exports summary flashcard to Notion database or reference manager.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Scholarcy is available via web at `scholarcy.com`, Chrome extension, and Edge extension. It integrates with Notion, Zotero, and Word.",
  "useCases": [
    {
      "title": "Rapid Research Paper Screening",
      "description": "Screen 50 academic papers in an afternoon to identify the 5 essential to your research.",
      "badge": "Screening"
    },
    {
      "title": "Data Table Extraction from PDFs",
      "description": "Extract numerical data tables from PDF reports without manual re-typing.",
      "badge": "Data Extraction"
    },
    {
      "title": "Accessible Learning for Students",
      "description": "Help undergraduate and graduate students digest dense scientific papers.",
      "badge": "Education"
    },
    {
      "title": "Literature Review Note Taking",
      "description": "Build an organized Notion database of paper summaries with one click.",
      "badge": "Notion Sync"
    }
  ]
},
  "scispace": {
  "longDescription": "**SciSpace** (formerly Typeset) is an all-in-one AI research platform that simplifies reading, understanding, and writing scientific papers. Featuring **Copilot for Papers**, SciSpace lets researchers highlight confusing text, mathematical equations, or complex tables in any research paper to get instant plain-English explanations.",
  "architecturePillars": [
    {
      "title": "Interactive PDF Copilot Engine",
      "description": "Highlight text, math equations, or charts in any PDF to get conversational explanations.",
      "badge": "Copilot Core"
    },
    {
      "title": "200M+ Academic Literature Search",
      "description": "Search across 200M+ research papers with AI-generated multi-paper consensus summaries.",
      "badge": "Literature Search"
    },
    {
      "title": "AI Citation & Literature Review Matrix",
      "description": "Extract key insights, methodologies, and conclusions into comparative research tables.",
      "badge": "Review Matrix"
    },
    {
      "title": "Automated Paraphrasing & Writing Suite",
      "description": "Paraphrase text, detect AI content, and format citations across thousands of journal styles.",
      "badge": "Writing Suite"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Explain Math Equations & Tables",
      "description": "Highlight complex formulas in papers to get step-by-step mathematical breakdowns.",
      "tag": "Math Explain"
    },
    {
      "title": "Chat with Research Papers",
      "description": "Ask questions across single or multiple papers simultaneously in natural language.",
      "tag": "Paper Chat"
    },
    {
      "title": "Literature Review Comparison Tables",
      "description": "Extract study parameters into side-by-side comparison tables.",
      "tag": "Tables"
    },
    {
      "title": "Multi-Language Paper Explanations",
      "description": "Read foreign-language papers with explanations translated into your native language.",
      "tag": "Multilingual"
    },
    {
      "title": "Chrome Extension for Nature & arXiv",
      "description": "Use SciSpace Copilot directly on publisher websites and preprint servers.",
      "tag": "Extension"
    },
    {
      "title": "Journal Formatting Templates",
      "description": "Format manuscripts for IEEE, Elsevier, Springer, and Nature with one click.",
      "tag": "Formatting"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "PDF Ingestion / Search",
      "description": "User searches research topic or uploads paper PDF.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Interactive Reader Mount",
      "description": "PDF renders in interactive viewer with OCR for text, math, and tables.",
      "badge": "Reader"
    },
    {
      "step": 3,
      "title": "Highlight / Question Trigger",
      "description": "User highlights formula or asks question in sidebar.",
      "badge": "Query"
    },
    {
      "step": 4,
      "title": "Contextual AI Explanation",
      "description": "SciSpace generates plain English breakdown of highlighted concept.",
      "badge": "Explanation"
    },
    {
      "step": 5,
      "title": "Save to Research Library",
      "description": "Saves highlighted notes and explanations to user's research workspace.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "SciSpace is accessible via web at `scispace.com` and Chrome extension.",
  "useCases": [
    {
      "title": "Understanding Dense Scientific Papers",
      "description": "Break down complex mathematical equations, algorithms, and methodologies in papers.",
      "badge": "Comprehension"
    },
    {
      "title": "Systematic Literature Reviews",
      "description": "Extract insights across 20+ papers into a structured comparison table.",
      "badge": "Review"
    },
    {
      "title": "Academic Manuscript Writing & Formatting",
      "description": "Format academic papers to match publisher guidelines (IEEE, APA, Nature).",
      "badge": "Publishing"
    },
    {
      "title": "Interdisciplinary Research Learning",
      "description": "Help researchers quickly grasp concepts in unfamiliar scientific disciplines.",
      "badge": "Learning"
    }
  ]
},
  "scite": {
  "longDescription": "**Scite AI** is an award-winning academic platform that introduces **Smart Citations** to evaluate scientific research. Unlike traditional citation counts that treat all citations identically, Scite uses deep learning to classify citations—showing whether a citing study **supports**, **contrasts**, or **mentions** the original claim, backed by the exact citation context snippet.",
  "architecturePillars": [
    {
      "title": "Smart Citations Classification Engine",
      "description": "Deep learning models classify 1.2B+ citation statements into Supporting, Contrasting, or Mentioning.",
      "badge": "Smart Citations"
    },
    {
      "title": "Citation Context Snippet Extractor",
      "description": "Displays the exact sentence where a paper was cited along with surrounding context.",
      "badge": "Context Snippets"
    },
    {
      "title": "Scite Assistant Grounded Chat",
      "description": "Conversational research assistant that answers questions backed strictly by Smart Citations.",
      "badge": "Scite Assistant"
    },
    {
      "title": "Publisher Direct Partnerships",
      "description": "Direct agreements with Wiley, Elsevier, Springer, and IEEE to index full-text paywalled literature.",
      "badge": "Publishers"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Smart Citations Classification",
      "description": "Instantly see how many subsequent studies supported, disputed, or mentioned a paper.",
      "tag": "Smart Citations"
    },
    {
      "title": "Citation Context Snippets",
      "description": "Read the exact sentence in citing papers explaining why they agreed or disagreed.",
      "tag": "Snippets"
    },
    {
      "title": "Scite Assistant Evidence Q&A",
      "description": "Ask scientific questions and get answers grounded in verified supporting citations.",
      "tag": "Assistant"
    },
    {
      "title": "Paper Reliability Screening",
      "description": "Identify if a paper has been contradicted or questioned by subsequent research.",
      "tag": "Reliability"
    },
    {
      "title": "Zotero & Browser Extension",
      "description": "View Smart Citation badges directly inside Zotero and on Google Scholar / PubMed.",
      "tag": "Extension"
    },
    {
      "title": "1.2B+ Indexed Citations",
      "description": "The world's largest dataset of classified citation statements.",
      "tag": "Scale"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Paper / Question Ingestion",
      "description": "User searches paper title or asks research question in Scite Assistant.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Smart Citation Database Query",
      "description": "Queries 1.2B+ citation statement database for supporting and contrasting evidence.",
      "badge": "Query"
    },
    {
      "step": 3,
      "title": "Citation Snippet Extraction",
      "description": "Extracts exact sentences from citing papers showing experimental validation.",
      "badge": "Extraction"
    },
    {
      "step": 4,
      "title": "Evidence Synthesis",
      "description": "Synthesizes answer classifying consensus and highlighting conflicting studies.",
      "badge": "Synthesis"
    },
    {
      "step": 5,
      "title": "Delivery with Smart Badges",
      "description": "Presents answer with Supporting (Green) and Contrasting (Blue) citation badges.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Scite is accessible via web at `scite.ai`, Zotero plugin, and Chrome/Firefox extensions.",
  "useCases": [
    {
      "title": "Evaluating Scientific Paper Reliability",
      "description": "Check whether a medical or scientific claim has stood up to subsequent replication attempts.",
      "badge": "Reliability"
    },
    {
      "title": "Finding Supporting & Contrasting Evidence",
      "description": "Discover all papers that have empirically disputed or confirmed a specific theory.",
      "badge": "Evidence"
    },
    {
      "title": "Grant Proposal Defense",
      "description": "Strengthen research proposals with validated supporting evidence from the literature.",
      "badge": "Grants"
    },
    {
      "title": "Pharma Drug Target Validation",
      "description": "Verify target validity by examining contrasting citations across biomedical studies.",
      "badge": "Pharma"
    }
  ]
},
  "tavily-agent": {
  "longDescription": "**Tavily Agent** is an AI-native search engine and web intelligence API built specifically for autonomous AI agents and LLMs by Tavily. Unlike consumer search engines designed for humans (which return bloated HTML, ads, and SEO spam), Tavily delivers high-signal, clean factual text snippets tailored specifically for agent prompt context windows.",
  "architecturePillars": [
    {
      "title": "Agent-First Web Search Architecture",
      "description": "Optimized specifically for LLM context windows, returning high-signal text snippets with zero SEO fluff.",
      "badge": "Agent Search"
    },
    {
      "title": "Real-Time Web Scraping & Content Cleaning",
      "description": "Scrapes and parses raw web pages into clean markdown in real time.",
      "badge": "Real-Time"
    },
    {
      "title": "Domain & Topic Filtering Controls",
      "description": "Filter searches by domain whitelist/blacklist, topic category (news, finance), and publication date.",
      "badge": "Filtering"
    },
    {
      "title": "Native LangChain & CrewAI Connectors",
      "description": "The default, recommended search tool for LangChain, CrewAI, AutoGen, and LlamaIndex.",
      "badge": "Connectors"
    }
  ],
  "keyCapabilities": [
    {
      "title": "LLM-Optimized Search Results",
      "description": "Returns concise, factual text snippets ready for direct injection into prompt context.",
      "tag": "Clean Data"
    },
    {
      "title": "Full Page Content Scraping (`include_raw_content`)",
      "description": "Optionally returns complete, parsed markdown of target web pages.",
      "tag": "Full Content"
    },
    {
      "title": "Fast Sub-Second API Response",
      "description": "High-speed API designed for real-time agent decision loops.",
      "tag": "Speed"
    },
    {
      "title": "Trusted Source Filtering",
      "description": "Prioritize verified news, academic, and financial domains while filtering out spam.",
      "tag": "Trusted Sources"
    },
    {
      "title": "Deep Search Mode",
      "description": "Executes multi-query deep search across dozens of sources for complex research.",
      "tag": "Deep Search"
    },
    {
      "title": "Official SDKs for Python & JS",
      "description": "Official client libraries (`tavily-python`, `@tavily/core`) for instant integration.",
      "tag": "SDKs"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Agent Search Request",
      "description": "AI agent dispatches search query via Tavily API with search depth and domain filters.",
      "badge": "Request"
    },
    {
      "step": 2,
      "title": "Multi-Source Web Crawling",
      "description": "Tavily queries web indexes and crawls top matching pages in real time.",
      "badge": "Crawling"
    },
    {
      "step": 3,
      "title": "Content Filtering & Extraction",
      "description": "Strips ads, boilerplate, and navigation menus to isolate primary factual text.",
      "badge": "Extraction"
    },
    {
      "step": 4,
      "title": "Context Ranking",
      "description": "Ranks extracted snippets by semantic relevance to the agent's objective.",
      "badge": "Ranking"
    },
    {
      "step": 5,
      "title": "Structured JSON Response",
      "description": "Returns clean JSON array of results with titles, URLs, and high-density text content.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Tavily installs via pip (`pip install tavily-python`) or npm (`npm install @tavily/core`). It is built into LangChain (`TavilySearchResults`) and CrewAI.",
  "useCases": [
    {
      "title": "Autonomous Research Agent Web Tooling",
      "description": "Provide AI research and coding agents with reliable real-time web search capabilities.",
      "badge": "Agent Tools"
    },
    {
      "title": "Real-Time Financial & Market Tracking",
      "description": "Feed live stock earnings, commodity prices, and news into financial AI models.",
      "badge": "Finance"
    },
    {
      "title": "Automated Competitor Intelligence",
      "description": "Monitor competitor press releases, product updates, and pricing changes.",
      "badge": "Intelligence"
    },
    {
      "title": "Grounded RAG Pipeline Enrichment",
      "description": "Augment static RAG knowledge bases with real-time web search results.",
      "badge": "RAG"
    }
  ]
},
};
