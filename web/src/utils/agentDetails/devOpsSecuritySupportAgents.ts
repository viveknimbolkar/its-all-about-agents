import type { AgentExtendedInfo } from "./types";

export const devOpsSecuritySupportAgentsRegistry: Record<string, AgentExtendedInfo> = {
  "k8sgpt": {
  "longDescription": "**K8sGPT** is an open-source CNCF (Cloud Native Computing Foundation) ecosystem tool and agent for scanning Kubernetes clusters, diagnosing runtime anomalies, and explaining complex cluster errors in simple plain English with over 6,000 GitHub stars. K8sGPT extracts deep SRE operational intelligence from Kubernetes error events, pod crash loops, ingress misconfigurations, and PVC failures.",
  "architecturePillars": [
    {
      "title": "Specialized Kubernetes Analyzers",
      "description": "Dedicated analyzers for Pods, Deployments, StatefulSets, Ingress, Services, HPA, and PVCs.",
      "badge": "Analyzers"
    },
    {
      "title": "AI Remediation & Explanation Engine",
      "description": "Translates cryptic Kubernetes error events (OOMKilled, CrashLoopBackOff) into actionable step-by-step fix commands.",
      "badge": "Remediation"
    },
    {
      "title": "Custom Analyzer Plugin SDK",
      "description": "Extendable plugin system supporting Trivy (vulnerability scanning), Prometheus (alerts), and Kyverno.",
      "badge": "Plugin SDK"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "CNCF Sandbox project with massive adoption across enterprise DevOps and SRE teams.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Cluster Health Scanning",
      "description": "Run `k8sgpt analyze --explain` to detect and diagnose all failing cluster resources.",
      "tag": "Cluster Health"
    },
    {
      "title": "Plain English Error Explanations",
      "description": "Translates complex Kubernetes log traces into concise human-readable explanations.",
      "tag": "Explainability"
    },
    {
      "title": "Actionable `kubectl` Fix Commands",
      "description": "Provides exact copy-paste `kubectl` commands to resolve misconfigurations.",
      "tag": "Remediation"
    },
    {
      "title": "In-Cluster Kubernetes Operator",
      "description": "Deploy as an automated in-cluster operator that reports findings to Slack or Prometheus.",
      "tag": "Operator"
    },
    {
      "title": "Multi-Model & Local LLM Support",
      "description": "Connect to OpenAI, Azure OpenAI, Amazon Bedrock, or local Ollama instances.",
      "tag": "Models"
    },
    {
      "title": "Security & Vulnerability Auditing",
      "description": "Scan container images and manifests for CVEs via Trivy plugin.",
      "tag": "Security"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Cluster Resource Discovery",
      "description": "K8sGPT connects via kubeconfig and scans all cluster namespaces.",
      "badge": "Discovery"
    },
    {
      "step": 2,
      "title": "Analyzer Error Filtering",
      "description": "Specialized analyzers inspect events, logs, and statuses to detect anomalies.",
      "badge": "Filtering"
    },
    {
      "step": 3,
      "title": "Error Context Serialization",
      "description": "Sanitizes sensitive data and formats error details into structured prompts.",
      "badge": "Sanitization"
    },
    {
      "step": 4,
      "title": "AI Diagnostic Inference",
      "description": "LLM analyzes root cause and generates remediation instructions.",
      "badge": "Inference"
    },
    {
      "step": 5,
      "title": "CLI / Webhook Delivery",
      "description": "Outputs formatted diagnosis in terminal or dispatches webhook alert.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "K8sGPT installs via Homebrew (`brew install k8sgpt`), binary release, or Helm chart. It connects with Kubernetes clusters and AI providers.",
  "useCases": [
    {
      "title": "Rapid Incident Triage & On-Call Response",
      "description": "Diagnose production pod crash loops and service timeouts in seconds during outages.",
      "badge": "Incident Triage"
    },
    {
      "title": "Continuous CI/CD Deployment Verification",
      "description": "Validate that newly deployed Helm releases are healthy and error-free.",
      "badge": "CI/CD"
    },
    {
      "title": "Kubernetes Educational Assistant",
      "description": "Help junior developers understand why their deployments failed.",
      "badge": "Education"
    },
    {
      "title": "Automated SRE Slack Alerts",
      "description": "Send plain-English cluster failure diagnoses directly to on-call Slack channels.",
      "badge": "Alerts"
    }
  ]
},
  "checkov": {
  "longDescription": "**Checkov** is an open-source static code analysis and policy-as-code tool for Infrastructure as Code (IaC) developed by Bridgecrew (Palo Alto Networks) with over 6,500 GitHub stars. Checkov scans Terraform, CloudFormation, Kubernetes, Helm, ARM Templates, Bicep, and Dockerfiles for security misconfigurations, compliance violations, and cloud security best practices.",
  "architecturePillars": [
    {
      "title": "Multi-Framework IaC Graph Parser",
      "description": "Parses Terraform HCL, Kubernetes YAML, Helm charts, CloudFormation, and Dockerfiles into a unified resource graph.",
      "badge": "Graph Parser"
    },
    {
      "title": "1,000+ Built-In Security Policies",
      "description": "Covers CIS Benchmarks, NIST, HIPAA, PCI-DSS, and SOC-2 cloud security frameworks.",
      "badge": "Policies"
    },
    {
      "title": "AI-Powered Automated Remediation",
      "description": "Generates automated pull request code fixes to resolve detected security misconfigurations.",
      "badge": "Remediation"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 6,500 GitHub stars and downloaded millions of times in CI/CD pipelines.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Static IaC Security Scanning",
      "description": "Detect unencrypted S3 buckets, overly permissive IAM policies, and open security groups.",
      "tag": "IaC Security"
    },
    {
      "title": "Automated Fix PR Generation",
      "description": "Generates git diffs that fix security violations automatically.",
      "tag": "Auto-Fix"
    },
    {
      "title": "Pre-Commit & CI/CD Gating",
      "description": "Block pull requests with failing security checks in GitHub Actions and GitLab CI.",
      "tag": "CI/CD"
    },
    {
      "title": "Graph-Based Relationship Analysis",
      "description": "Analyzes connections between IAM roles, security groups, and cloud resources.",
      "tag": "Graph Analysis"
    },
    {
      "title": "SCA & Container Scanning",
      "description": "Scans open-source packages and base container images for vulnerabilities.",
      "tag": "SCA"
    },
    {
      "title": "Python SDK & Custom Policies",
      "description": "Write custom enterprise security policies in simple Python or YAML.",
      "tag": "Custom Rules"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "IaC Code Parsing",
      "description": "Parses Terraform/Kubernetes files into abstract syntax tree (AST).",
      "badge": "Parsing"
    },
    {
      "step": 2,
      "title": "Resource Graph Construction",
      "description": "Builds dependency graph of cloud resources and IAM permissions.",
      "badge": "Graph"
    },
    {
      "step": 3,
      "title": "Policy Evaluation",
      "description": "Evaluates 1,000+ security and compliance rules against graph.",
      "badge": "Evaluation"
    },
    {
      "step": 4,
      "title": "AI Remediation Diff Generation",
      "description": "Generates code fixes for failing checks.",
      "badge": "Remediation"
    },
    {
      "step": 5,
      "title": "CI/CD & CLI Reporting",
      "description": "Outputs pass/fail results to terminal and posts PR review comments.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Checkov installs via pip (`pip install checkov`) or Homebrew (`brew install checkov`). It runs in GitHub Actions, GitLab, and VS Code.",
  "useCases": [
    {
      "title": "Shift-Left Cloud Security in CI/CD",
      "description": "Prevent security misconfigurations from ever reaching production cloud environments.",
      "badge": "Shift-Left"
    },
    {
      "title": "Automated IaC Security Remediation",
      "description": "Automatically fix failing Terraform checks with generated pull requests.",
      "badge": "Remediation"
    },
    {
      "title": "SOC-2 & HIPAA Compliance Auditing",
      "description": "Audit cloud infrastructure code for mandatory encryption and access controls.",
      "badge": "Compliance"
    },
    {
      "title": "Developer IDE Real-Time Linting",
      "description": "Catch insecure configurations while typing code inside VS Code and IntelliJ.",
      "badge": "IDE"
    }
  ]
},
  "pr-agent": {
  "longDescription": "**PR-Agent** (Qodo PR-Agent, formerly CodiumAI) is an open-source autonomous AI agent for automated pull request review, analysis, feedback, and auto-generation with over 6,000 GitHub stars. PR-Agent integrates with GitHub, GitLab, and Bitbucket—automatically reviewing PR diffs, writing PR descriptions, identifying bugs, suggesting code improvements, and answering questions in PR comments.",
  "architecturePillars": [
    {
      "title": "Git Diff Chunking & Semantic Analysis",
      "description": "Intelligently parses and chunks large multi-file PR diffs into semantically coherent code blocks.",
      "badge": "Diff Engine"
    },
    {
      "title": "Multi-Tool PR Command Suite",
      "description": "Supports `/review`, `/describe`, `/improve`, `/ask`, `/test`, and `/update_changelog` commands.",
      "badge": "Commands"
    },
    {
      "title": "Automated Suggestion Diffs",
      "description": "Generates one-click commit-ready code suggestions directly in GitHub PR review comments.",
      "badge": "Code Diffs"
    },
    {
      "title": "Enterprise Self-Hosted Runner",
      "description": "Deploy on private Kubernetes clusters or GitHub Actions with private API keys.",
      "badge": "Enterprise"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated PR Code Reviews (`/review`)",
      "description": "Analyzes pull requests for logic bugs, security vulnerabilities, and code smells.",
      "tag": "Code Review"
    },
    {
      "title": "Automated PR Descriptions (`/describe`)",
      "description": "Generates comprehensive PR summary, type-of-change badges, and walkthrough.",
      "tag": "Descriptions"
    },
    {
      "title": "Inline Code Improvements (`/improve`)",
      "description": "Posts actionable, one-click clickable code suggestion blocks directly in PR.",
      "tag": "Suggestions"
    },
    {
      "title": "Interactive PR Q&A (`/ask`)",
      "description": "Chat with the agent in PR comments to ask questions about the changes.",
      "tag": "Interactive"
    },
    {
      "title": "Automated Unit Test Generation (`/test`)",
      "description": "Generates unit tests matching the modified functions in the PR.",
      "tag": "Testing"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 6,000 GitHub stars with active enterprise deployment.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "PR Webhook / Command Trigger",
      "description": "Triggered automatically on PR open or via comment command (e.g. `/review`).",
      "badge": "Trigger"
    },
    {
      "step": 2,
      "title": "Git Diff Parsing & Context Retrieval",
      "description": "Fetches PR diff, changed files, and related issue tickets.",
      "badge": "Context"
    },
    {
      "step": 3,
      "title": "Multi-Stage LLM Code Analysis",
      "description": "Evaluates logic correctness, security risks, performance, and test coverage.",
      "badge": "Analysis"
    },
    {
      "step": 4,
      "title": "Suggestion & Comment Formatting",
      "description": "Formats suggestions into GitHub-native markdown review comments.",
      "badge": "Formatting"
    },
    {
      "step": 5,
      "title": "PR Comment Publishing",
      "description": "Publishes structured review and inline suggestion diffs to PR.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "PR-Agent runs as a GitHub App, GitHub Action, GitLab Webhook, or local CLI. It connects with OpenAI, Anthropic, and Azure OpenAI.",
  "useCases": [
    {
      "title": "Accelerating Engineering Code Reviews",
      "description": "Reduce PR review turnaround time by catching obvious bugs and formatting issues automatically.",
      "badge": "Productivity"
    },
    {
      "title": "Automated Pull Request Documentation",
      "description": "Save developer time by generating thorough PR descriptions and release notes.",
      "badge": "Documentation"
    },
    {
      "title": "Security Vulnerability Detection in PRs",
      "description": "Catch accidental secret leaks and SQL injection risks before code merges.",
      "badge": "Security"
    },
    {
      "title": "Unit Test Generation for New Features",
      "description": "Bootstrap unit test suites automatically for modified functions.",
      "badge": "Testing"
    }
  ]
},
  "k8s-copilot": {
  "longDescription": "**Kubernetes Copilot** is an open-source AI copilot and interactive operations assistant for Kubernetes clusters. Powered by foundation models and official Kubernetes API clients, Kubernetes Copilot lets DevOps engineers inspect pods, generate YAML manifests, diagnose cluster errors, and execute administrative operations using natural language.",
  "architecturePillars": [
    {
      "title": "Kubernetes API Operations Client",
      "description": "Direct integration with Kubernetes API server to query, create, edit, and delete cluster resources.",
      "badge": "K8s API"
    },
    {
      "title": "YAML Manifest Generation Engine",
      "description": "Generates production-grade Kubernetes YAML manifests (Deployments, Ingress, NetworkPolicies).",
      "badge": "Manifests"
    },
    {
      "title": "Cluster Diagnostics & Log Inspection",
      "description": "Fetches and analyzes pod logs, event streams, and resource utilization metrics.",
      "badge": "Diagnostics"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Open-source Kubernetes AI operations tool on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Natural Language Cluster Management",
      "description": "Execute operations like 'restart all failed pods in production namespace' via text.",
      "tag": "Operations"
    },
    {
      "title": "Automated YAML Manifest Authoring",
      "description": "Generate robust, secure Kubernetes deployment manifests from plain English descriptions.",
      "tag": "YAML Gen"
    },
    {
      "title": "Pod Crash & Error Diagnostics",
      "description": "Inspect pod crash logs and identify memory leaks or configuration errors.",
      "tag": "Diagnostics"
    },
    {
      "title": "Interactive Terminal CLI",
      "description": "Chat interactively with your cluster inside your terminal.",
      "tag": "CLI"
    },
    {
      "title": "Safe Confirmation Safeguards",
      "description": "Asks for confirmation before applying destructive cluster changes.",
      "tag": "Safety"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI GPT-4o, Claude, and local models.",
      "tag": "Models"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Instruction Ingestion",
      "description": "User enters natural language Kubernetes command in CLI.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Cluster Context Query",
      "description": "Fetches relevant cluster state, resource definitions, and events.",
      "badge": "Context"
    },
    {
      "step": 3,
      "title": "Action Plan / YAML Synthesis",
      "description": "Synthesizes kubectl command sequence or YAML manifest.",
      "badge": "Synthesis"
    },
    {
      "step": 4,
      "title": "Operator Confirmation Gate",
      "description": "Prompts user to review and confirm proposed cluster operation.",
      "badge": "Approval"
    },
    {
      "step": 5,
      "title": "Execution & Status Output",
      "description": "Executes operation and returns live status output.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Kubernetes Copilot installs via Go or Python. It connects with Kubernetes clusters via standard kubeconfig.",
  "useCases": [
    {
      "title": "Interactive Cluster Troubleshooting",
      "description": "Quickly diagnose and resolve pod crashes and service networking issues.",
      "badge": "Troubleshooting"
    },
    {
      "title": "Kubernetes YAML Generation",
      "description": "Generate secure deployment manifests with resource limits and health probes.",
      "badge": "Manifests"
    },
    {
      "title": "Ad-Hoc Cluster Auditing",
      "description": "Identify orphaned PVCs, unused configmaps, and pods without resource limits.",
      "badge": "Auditing"
    },
    {
      "title": "DevOps On-Call Assistance",
      "description": "Help on-call engineers triage unfamiliar Kubernetes services rapidly.",
      "badge": "On-Call"
    }
  ]
},
  "cloudcraft-ai": {
  "longDescription": "**Cloudcraft AI** is an intelligent cloud architecture diagramming and visualization tool that transforms AWS and Azure infrastructure components into 3D isometric architectural blueprints with automated cost estimation and security analysis.",
  "architecturePillars": [
    {
      "title": "3D Isometric Cloud Rendering",
      "description": "Renders AWS and Azure cloud architectures in isometric 3D diagrams.",
      "badge": "3D Rendering"
    },
    {
      "title": "Live Cloud Account Auto-Discovery",
      "description": "Connects to AWS and Azure accounts to scan and reverse-engineer live architecture diagrams.",
      "badge": "Auto-Discovery"
    },
    {
      "title": "Real-Time Cloud Cost Calculation",
      "description": "Calculates real-time monthly cloud infrastructure costs directly from the diagram.",
      "badge": "Cost Estimation"
    },
    {
      "title": "AI Architecture Optimization",
      "description": "Analyzes diagrams to recommend high-availability patterns and cost reduction strategies.",
      "badge": "Optimization"
    }
  ],
  "keyCapabilities": [
    {
      "title": "3D Cloud Architecture Blueprints",
      "description": "Design beautiful isometric diagrams of cloud infrastructure in minutes.",
      "tag": "3D Diagrams"
    },
    {
      "title": "Live AWS/Azure Auto-Sync",
      "description": "Scan AWS accounts to automatically generate synchronized architecture maps.",
      "tag": "Auto-Sync"
    },
    {
      "title": "Real-Time Cost Estimation",
      "description": "See monthly cost estimates update dynamically as you add or resize cloud resources.",
      "tag": "Costs"
    },
    {
      "title": "AI Architecture Recommendations",
      "description": "Get AI recommendations for multi-AZ redundancy and serverless migrations.",
      "tag": "AI Advice"
    },
    {
      "title": "Export to Terraform & CI/CD",
      "description": "Export diagrams to Terraform code, high-res PNGs, and SVG blueprints.",
      "tag": "Export"
    },
    {
      "title": "Team Collaboration Workspace",
      "description": "Collaborate on architecture designs with cloud engineering teams.",
      "tag": "Collaboration"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Cloud Account Scan / Canvas Design",
      "description": "Import live cloud account or design architecture on visual canvas.",
      "badge": "Design"
    },
    {
      "step": 2,
      "title": "Resource Topology Mapping",
      "description": "Maps VPCs, subnets, EC2 instances, RDS databases, and load balancers.",
      "badge": "Mapping"
    },
    {
      "step": 3,
      "title": "Cost & Redundancy Analysis",
      "description": "Computes monthly pricing and evaluates architectural fault tolerance.",
      "badge": "Analysis"
    },
    {
      "step": 4,
      "title": "AI Optimization Suggestions",
      "description": "Highlights potential cost savings and security vulnerabilities.",
      "badge": "Optimization"
    },
    {
      "step": 5,
      "title": "Export & Documentation",
      "description": "Exports shareable diagram and infrastructure-as-code templates.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Cloudcraft is accessible via web at `cloudcraft.co`. It connects with AWS, Azure, and Terraform.",
  "useCases": [
    {
      "title": "Cloud Architecture Design & Planning",
      "description": "Design scalable multi-region AWS architectures for client proposals.",
      "badge": "Design"
    },
    {
      "title": "Automated Cloud Cost Modeling",
      "description": "Model cloud infrastructure costs before deploying expensive resources.",
      "badge": "FinOps"
    },
    {
      "title": "Live Cloud Infrastructure Auditing",
      "description": "Reverse-engineer existing undocumented AWS environments into clear diagrams.",
      "badge": "Auditing"
    },
    {
      "title": "Executive Architecture Presentations",
      "description": "Present cloud roadmaps with 3D isometric blueprints in executive reviews.",
      "badge": "Presentations"
    }
  ]
},
  "cortex-ai": {
  "longDescription": "**Cortex AI** (Snowflake Cortex) is Snowflake's fully managed AI and LLM service embedded directly inside the Snowflake Data Cloud. Cortex AI allows enterprise data teams to build AI applications, execute sentiment analysis, translate text, and query unstructured documents using standard SQL functions.",
  "architecturePillars": [
    {
      "title": "SQL-Embedded LLM Functions",
      "description": "Invoke frontier foundation models directly inside SQL queries (`SNOWFLAKE.CORTEX.COMPLETE(...)`).",
      "badge": "SQL AI"
    },
    {
      "title": "Enterprise Data Governance & Security",
      "description": "Processes data within Snowflake's secure boundary with zero data egress or third-party sharing.",
      "badge": "Governance"
    },
    {
      "title": "Managed Cortex Search & RAG Service",
      "description": "Fully managed hybrid vector and keyword search service for building internal RAG applications.",
      "badge": "Search RAG"
    },
    {
      "title": "Multi-Model Frontier Ecosystem",
      "description": "Host and run Claude 3.5, Llama 3, Mistral Large, and Snowflake Arctic models natively.",
      "badge": "Model Hub"
    }
  ],
  "keyCapabilities": [
    {
      "title": "SQL-Native LLM Generation",
      "description": "Call state-of-the-art language models directly in standard SQL SELECT queries.",
      "tag": "SQL LLM"
    },
    {
      "title": "Managed Document RAG (Cortex Search)",
      "description": "Build scalable semantic search over millions of PDF and text documents in Snowflake.",
      "tag": "RAG"
    },
    {
      "title": "Conversational BI (Cortex Analyst)",
      "description": "Enable business users to query Snowflake tables in plain English with verified accuracy.",
      "tag": "Conversational BI"
    },
    {
      "title": "Built-In ML Task Functions",
      "description": "One-line SQL functions for `TRANSLATE`, `SUMMARIZE`, `EXTRACT_ANSWER`, and `SENTIMENT`.",
      "tag": "Built-In AI"
    },
    {
      "title": "Zero Data Egress Security",
      "description": "Keep sensitive enterprise data entirely inside your compliant Snowflake perimeter.",
      "tag": "Security"
    },
    {
      "title": "Streamlit in Snowflake UI",
      "description": "Build and deploy interactive generative AI applications using Python Streamlit.",
      "tag": "Streamlit"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "SQL Query / Prompt Ingestion",
      "description": "Execute SQL query containing Cortex AI functions on enterprise tables.",
      "badge": "Query"
    },
    {
      "step": 2,
      "title": "In-Warehouse Vector Search",
      "description": "Cortex Search retrieves relevant document chunks within Snowflake data perimeter.",
      "badge": "Retrieval"
    },
    {
      "step": 3,
      "title": "Serverless LLM Inference",
      "description": "Snowflake's managed GPU infrastructure executes foundation model inference.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "Relational Result Set Assembly",
      "description": "Aggregates AI predictions into standard relational query result columns.",
      "badge": "Assembly"
    },
    {
      "step": 5,
      "title": "Delivery to Dashboard / App",
      "description": "Streams structured table data directly to BI tool or Streamlit app.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Snowflake Cortex is built directly into Snowflake Data Cloud. It connects with Python, SQL, and Streamlit.",
  "useCases": [
    {
      "title": "Enterprise Conversational BI",
      "description": "Empower non-technical business leaders to query enterprise data warehouses in plain English.",
      "badge": "BI"
    },
    {
      "title": "Automated Customer Feedback Sentiment Analysis",
      "description": "Process millions of customer support tickets and reviews using one SQL query.",
      "badge": "Customer Data"
    },
    {
      "title": "Secure Internal Document Search",
      "description": "Build compliant RAG search over internal corporate contracts and policy PDFs.",
      "badge": "RAG"
    },
    {
      "title": "Automated Multilingual Data Translation",
      "description": "Translate international customer records across 10+ languages directly inside data tables.",
      "badge": "Translation"
    }
  ]
},
  "devops-gpt": {
  "longDescription": "**DevOps-GPT** is an open-source autonomous AI software development and DevOps agent that automates the entire software engineering lifecycle—from requirements analysis and architecture design to code generation, automated testing, and CI/CD deployment.",
  "architecturePillars": [
    {
      "title": "Full-Lifecycle DevOps Engine",
      "description": "Decomposes software projects into Requirement -> Architecture -> Coding -> Testing -> Deployment stages.",
      "badge": "DevOps Core"
    },
    {
      "title": "Multi-Role Agent Coordination",
      "description": "Simulates Product Manager, Architect, Software Engineer, QA Tester, and DevOps Engineer personas.",
      "badge": "Multi-Role"
    },
    {
      "title": "Automated Docker & CI/CD Pipeline Setup",
      "description": "Generates Dockerfiles, docker-compose configs, and GitHub Actions CI/CD workflows.",
      "badge": "CI/CD"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Open-source DevOps development platform on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated End-to-End Development",
      "description": "Transforms natural language product requirements into working, tested software.",
      "tag": "DevOps AI"
    },
    {
      "title": "Docker Containerization",
      "description": "Generates optimized multi-stage Dockerfiles and container configurations automatically.",
      "tag": "Docker"
    },
    {
      "title": "Automated Test Suite Generation",
      "description": "Writes unit tests, integration tests, and executes them to verify correctness.",
      "tag": "Testing"
    },
    {
      "title": "GitHub Actions CI/CD Generation",
      "description": "Builds automated build-test-deploy workflows for GitHub Actions.",
      "tag": "CI/CD"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI GPT-4o, Claude, and local models.",
      "tag": "Models"
    },
    {
      "title": "Iterative Error Self-Healing",
      "description": "Captures compilation and test failures and self-corrects code automatically.",
      "tag": "Self-Healing"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Requirement Ingestion",
      "description": "User enters application vision and operational requirements.",
      "badge": "Requirements"
    },
    {
      "step": 2,
      "title": "Architecture & Stack Design",
      "description": "Architect agent designs tech stack, database schema, and project structure.",
      "badge": "Architecture"
    },
    {
      "step": 3,
      "title": "Full-Stack Code Generation",
      "description": "Engineer agents write backend, frontend, and configuration code.",
      "badge": "Coding"
    },
    {
      "step": 4,
      "title": "Automated Test Execution",
      "description": "QA agent runs unit test suite and validates execution.",
      "badge": "Testing"
    },
    {
      "step": 5,
      "title": "Docker & CI/CD Packaging",
      "description": "DevOps agent generates Dockerfiles and deployment pipelines.",
      "badge": "Deployment"
    }
  ],
  "integrationEcosystem": "DevOps-GPT runs via Python. It connects with Git, Docker, and major LLM providers.",
  "useCases": [
    {
      "title": "Full-Stack MVP Scaffolding",
      "description": "Scaffold, test, and containerize complete SaaS applications from scratch in minutes.",
      "badge": "MVP"
    },
    {
      "title": "Automated CI/CD Pipeline Modernization",
      "description": "Generate modern GitHub Actions deployment pipelines for legacy projects.",
      "badge": "CI/CD"
    },
    {
      "title": "Automated Containerization",
      "description": "Containerize existing Python, Node.js, and Go applications with Dockerfiles.",
      "badge": "Docker"
    },
    {
      "title": "DevOps Education & Prototyping",
      "description": "Demonstrate modern automated DevOps engineering methodologies.",
      "badge": "Education"
    }
  ]
},
  "driftctl-ai": {
  "longDescription": "**Driftctl AI** is an open-source cloud infrastructure drift detection and remediation agent. Driftctl AI scans live cloud environments (AWS, GCP, Azure) to detect untracked resources and discrepancies ('infrastructure drift') between live infrastructure and Terraform state files—generating automated Terraform code to bring them into alignment.",
  "architecturePillars": [
    {
      "title": "Deep Cloud-to-IaC Drift Scanner",
      "description": "Compares live AWS/GCP/Azure API resources against Terraform `.tfstate` state files.",
      "badge": "Drift Scanner"
    },
    {
      "title": "Automated Terraform Code Generator",
      "description": "Generates exact HCL code for unmanaged and drifted cloud resources.",
      "badge": "IaC Gen"
    },
    {
      "title": "CI/CD Scheduled Drift Monitoring",
      "description": "Runs on recurring cron schedules in GitHub Actions to catch out-of-band console changes.",
      "badge": "Monitoring"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Adopted across enterprise cloud platform teams.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Infrastructure Drift Detection",
      "description": "Detect manual changes made in cloud web consoles that bypass version control.",
      "tag": "Drift Detection"
    },
    {
      "title": "Auto-Generate Terraform HCL",
      "description": "Generates Terraform resource blocks for undocumented cloud assets.",
      "tag": "Terraform Gen"
    },
    {
      "title": "State Import Automation",
      "description": "Generates `terraform import` command scripts to bring resources into state files.",
      "tag": "State Import"
    },
    {
      "title": "Multi-Cloud Coverage",
      "description": "Scans AWS EC2, S3, IAM, VPCs, and Google Cloud resources.",
      "tag": "Multi-Cloud"
    },
    {
      "title": "Slack & PagerDuty Alerts",
      "description": "Alerts DevOps teams immediately when unauthorized drift is detected.",
      "tag": "Alerts"
    },
    {
      "title": "Security Risk Reduction",
      "description": "Eliminates forgotten, unmanaged cloud resources that create security risks.",
      "tag": "Security"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Cloud Account & State Scanning",
      "description": "Reads Terraform state files and queries live cloud provider APIs.",
      "badge": "Scan"
    },
    {
      "step": 2,
      "title": "Discrepancy Calculation",
      "description": "Identifies drifted attributes, missing resources, and unmanaged assets.",
      "badge": "Comparison"
    },
    {
      "step": 3,
      "title": "AI Terraform HCL Synthesis",
      "description": "Generates matching Terraform HCL code to capture unmanaged resources.",
      "badge": "Synthesis"
    },
    {
      "step": 4,
      "title": "Import Script Generation",
      "description": "Generates `terraform import` command blocks.",
      "badge": "Import"
    },
    {
      "step": 5,
      "title": "Pull Request & Report Delivery",
      "description": "Creates a pull request with new Terraform code to resolve drift.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Driftctl installs via CLI or Docker. It connects with AWS, GCP, Azure, and Terraform Cloud.",
  "useCases": [
    {
      "title": "Preventing Cloud Configuration Drift",
      "description": "Ensure that production cloud environments always match Git version control.",
      "badge": "Governance"
    },
    {
      "title": "Documenting Legacy Cloud Infrastructure",
      "description": "Generate Terraform code for cloud environments created manually years ago.",
      "badge": "Migration"
    },
    {
      "title": "Security & Compliance Auditing",
      "description": "Detect unauthorized security group changes or public S3 bucket modifications.",
      "badge": "Security"
    },
    {
      "title": "Cloud Cost Control",
      "description": "Discover orphaned and forgotten cloud resources consuming unnecessary budget.",
      "badge": "FinOps"
    }
  ]
},
  "infracost": {
  "longDescription": "**Infracost** is an open-source cloud cost estimation and FinOps agent for Terraform with over 11,000 GitHub stars. Infracost analyzes Terraform code and pull requests to calculate the exact financial cost impact of cloud infrastructure changes before deployment—showing monthly cost breakdowns directly in GitHub PR review comments.",
  "architecturePillars": [
    {
      "title": "Terraform Cost Estimation Engine",
      "description": "Parses Terraform HCL and plan files against a real-time database of 3M+ cloud prices (AWS, Azure, GCP).",
      "badge": "Pricing Core"
    },
    {
      "title": "CI/CD Pull Request Cost Comments",
      "description": "Automatically posts formatted cost diff comments on pull requests showing monthly spend changes.",
      "badge": "PR Comments"
    },
    {
      "title": "FinOps Policy & Budget Guardrails",
      "description": "Enforce budget guardrails and block pull requests that exceed spending thresholds.",
      "badge": "Guardrails"
    },
    {
      "title": "AI FinOps Optimization Recommendations",
      "description": "Recommends instance rightsizing, Graviton migrations, and gp3 volume upgrades.",
      "badge": "Optimization"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Real-Time Cloud Cost Diffs in PRs",
      "description": "See exact cost changes (e.g. '+$142/month') before merging Terraform PRs.",
      "tag": "Cost Diffs"
    },
    {
      "title": "3M+ Cloud Price Database",
      "description": "Up-to-date pricing for AWS, Azure, Google Cloud, and Kubernetes resources.",
      "tag": "Pricing DB"
    },
    {
      "title": "FinOps Cost Guardrails",
      "description": "Block pull requests that introduce unexpected multi-thousand dollar cost spikes.",
      "tag": "Guardrails"
    },
    {
      "title": "AI Cost Optimization Suggestions",
      "description": "Recommends cost-effective instance types and storage volume upgrades.",
      "tag": "Optimization"
    },
    {
      "title": "Infracost Cloud Dashboard",
      "description": "Centralized visibility into cloud infrastructure spend across all company repositories.",
      "tag": "Dashboard"
    },
    {
      "title": "Open Source CLI (Apache 2.0)",
      "description": "Over 11,000 GitHub stars with massive adoption across DevOps teams.",
      "tag": "Open Source"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "PR Diff / Plan File Ingestion",
      "description": "Infracost CLI parses modified Terraform HCL files or `tfplan` JSON.",
      "badge": "Parsing"
    },
    {
      "step": 2,
      "title": "Cloud Resource Mapping",
      "description": "Maps resource types, instance families, storage tiers, and IOPS parameters.",
      "badge": "Mapping"
    },
    {
      "step": 3,
      "title": "Pricing API Lookup",
      "description": "Queries Infracost Cloud Pricing API to compute monthly baseline and new cost.",
      "badge": "Pricing"
    },
    {
      "step": 4,
      "title": "FinOps Guardrail Evaluation",
      "description": "Checks if cost increase violates configured organizational budget policies.",
      "badge": "Guardrails"
    },
    {
      "step": 5,
      "title": "PR Comment Publishing",
      "description": "Posts structured cost breakdown table directly to GitHub/GitLab pull request.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Infracost installs via Homebrew (`brew install infracost`), CLI, or GitHub Action (`infracost/actions/setup`). It connects with AWS, Azure, and GCP.",
  "useCases": [
    {
      "title": "Shift-Left FinOps in CI/CD",
      "description": "Prevent cloud bill shock by catching expensive infrastructure mistakes before deployment.",
      "badge": "FinOps"
    },
    {
      "title": "Engineering Cost Accountability",
      "description": "Give software developers transparent visibility into the financial cost of their code.",
      "badge": "Accountability"
    },
    {
      "title": "Automated Cloud Storage Optimization",
      "description": "Automatically upgrade legacy AWS gp2 volumes to cheaper, faster gp3 volumes.",
      "badge": "Storage"
    },
    {
      "title": "Executive Infrastructure Spend Forecasting",
      "description": "Forecast next quarter's cloud infrastructure budget based on active PR pipelines.",
      "badge": "Forecasting"
    }
  ]
},
  "komiser": {
  "longDescription": "**Komiser** is an open-source cloud environment inspector and cost optimization tool with over 4,500 GitHub stars. Komiser connects to AWS, GCP, Azure, DigitalOcean, and OCI to give DevOps and FinOps teams full visibility over cloud assets, cost leaks, and security compliance.",
  "architecturePillars": [
    {
      "title": "Multi-Cloud Asset Auto-Discovery",
      "description": "Discovers and catalogs resources across AWS, GCP, Azure, DigitalOcean, and OCI into a single pane of glass.",
      "badge": "Multi-Cloud"
    },
    {
      "title": "FinOps Cost Leak Detector",
      "description": "Identifies unattached EBS volumes, unassociated Elastic IPs, and idle databases.",
      "badge": "Cost Leaks"
    },
    {
      "title": "Security & Compliance Auditing",
      "description": "Audits cloud resources against CIS Benchmarks and identifies misconfigured security groups.",
      "badge": "Security"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 4,500 GitHub stars and deployed as a self-hosted dashboard.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Unified Multi-Cloud Dashboard",
      "description": "View all cloud resources and costs across AWS, Azure, and GCP in one visual interface.",
      "tag": "Multi-Cloud"
    },
    {
      "title": "Automated Cost Leak Detection",
      "description": "Pinpoint orphaned disks, idle load balancers, and unused static IPs wasting money.",
      "tag": "Cost Leaks"
    },
    {
      "title": "Custom Cloud Asset Querying",
      "description": "Query cloud inventory using flexible SQL and structured filter expressions.",
      "tag": "Querying"
    },
    {
      "title": "CIS Benchmark Compliance",
      "description": "Audit cloud configurations against industry standard security guidelines.",
      "tag": "Compliance"
    },
    {
      "title": "Self-Hostable Docker Image",
      "description": "Deploy on private servers with Docker for complete telemetry privacy.",
      "tag": "Self-Hosted"
    },
    {
      "title": "Alerts & Notifications",
      "description": "Receive alerts for sudden cost spikes and security rule violations.",
      "tag": "Alerts"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Cloud Credential Authentication",
      "description": "Connects to cloud accounts via read-only IAM roles or service accounts.",
      "badge": "Auth"
    },
    {
      "step": 2,
      "title": "Asset Discovery & Inventorying",
      "description": "Scans cloud APIs and catalogs all active instances, disks, databases, and buckets.",
      "badge": "Inventory"
    },
    {
      "step": 3,
      "title": "Cost & Utilization Analysis",
      "description": "Analyzes resource metrics to detect idle or unattached cloud assets.",
      "badge": "Analysis"
    },
    {
      "step": 4,
      "title": "Security Rule Evaluation",
      "description": "Evaluates compliance policies against resource configurations.",
      "badge": "Security"
    },
    {
      "step": 5,
      "title": "Interactive UI Rendering",
      "description": "Renders visual charts, inventory tables, and cost savings recommendations.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Komiser deploys via Docker (`docker run -p 3000:3000 tailwarden/komiser`) or binary. It connects with AWS, GCP, Azure, and OCI.",
  "useCases": [
    {
      "title": "Multi-Cloud Inventory Management",
      "description": "Maintain a complete, searchable inventory of all cloud resources across multiple providers.",
      "badge": "Inventory"
    },
    {
      "title": "Automated Cloud Cost Reduction",
      "description": "Eliminate orphaned cloud storage and idle compute instances to slash cloud bills.",
      "badge": "FinOps"
    },
    {
      "title": "Continuous Security Posture Monitoring",
      "description": "Identify public storage buckets and overly permissive firewall rules.",
      "badge": "Security"
    },
    {
      "title": "Single Pane of Glass Cloud Governance",
      "description": "Provide engineering leadership with high-level cloud visibility.",
      "badge": "Governance"
    }
  ]
},
  "kubiya": {
  "longDescription": "**Kubiya** is an AI agent platform for DevOps and Platform Engineering that creates conversational AI teammates capable of executing complex DevOps workflows in Slack. Kubiya agents connect to Kubernetes, Terraform, AWS, GitHub, and Jira—enabling developers to request infrastructure, deploy services, and manage permissions through conversational chat with built-in human approval guardrails.",
  "architecturePillars": [
    {
      "title": "Slack-Native Conversational Interface",
      "description": "Developers interact with AI DevOps teammates directly in dedicated Slack and Teams channels.",
      "badge": "Slack Native"
    },
    {
      "title": "DevOps Toolchain Integration Fabric",
      "description": "Native execution runners for Kubernetes, Terraform, AWS, GitHub, Jira, and Datadog.",
      "badge": "Tool Fabric"
    },
    {
      "title": "Human-in-the-Loop Approval Workflows",
      "description": "Requires manager or tech lead interactive button approval before executing privileged operations.",
      "badge": "Approval Gate"
    },
    {
      "title": "Role-Based Access Control & Audit Log",
      "description": "Enforces strict RBAC and maintains full audit logs of every executed command.",
      "badge": "Governance"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Conversational Infrastructure Provisioning",
      "description": "Request ephemeral test environments or database instances in Slack with plain text.",
      "tag": "Self-Service"
    },
    {
      "title": "Automated Kubernetes Pod & Log Triage",
      "description": "Ask agent to fetch pod logs, restart deployments, or diagnose crash loops in chat.",
      "tag": "Kubernetes"
    },
    {
      "title": "Interactive Slack Approval Gates",
      "description": "Senior engineers approve destructive operations with a single button click in Slack.",
      "tag": "Approvals"
    },
    {
      "title": "Temporary Access Management",
      "description": "Grant time-bound, just-in-time access to production environments with automatic expiration.",
      "tag": "JIT Access"
    },
    {
      "title": "Automated Incident Escalation",
      "description": "Create Jira tickets, launch incident Slack channels, and page on-call engineers.",
      "tag": "Incident"
    },
    {
      "title": "Custom Agent Tool Authoring",
      "description": "Build custom company DevOps tools using Python and Bash scripts.",
      "tag": "Extensibility"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Slack Request Ingestion",
      "description": "Developer messages Kubiya agent in Slack (e.g. '@devops-bot spin up a staging Postgres DB').",
      "badge": "Request"
    },
    {
      "step": 2,
      "title": "Intent & Permission Validation",
      "description": "Agent parses intent, checks user permissions, and plans required tool calls.",
      "badge": "Validation"
    },
    {
      "step": 3,
      "title": "Manager Approval Gate (if required)",
      "description": "Posts interactive approval card to manager Slack channel.",
      "badge": "Approval"
    },
    {
      "step": 4,
      "title": "DevOps Runner Execution",
      "description": "Executes Terraform/Kubernetes runner in secure container environment.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Slack Confirmation & Audit Log",
      "description": "Replies to developer with connection credentials and logs event to audit store.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Kubiya connects with Slack, Microsoft Teams, Kubernetes, Terraform, AWS, GitHub, Jira, and PagerDuty.",
  "useCases": [
    {
      "title": "Self-Service Developer Platform Engineering",
      "description": "Enable software developers to provision environments without waiting on DevOps tickets.",
      "badge": "Platform Eng"
    },
    {
      "title": "Just-In-Time Production Access",
      "description": "Grant temporary 1-hour database access with automated Slack manager approvals.",
      "badge": "Access Control"
    },
    {
      "title": "Rapid Incident Response & Troubleshooting",
      "description": "Check logs and restart failing microservices directly from on-call Slack channels.",
      "badge": "Incident Response"
    },
    {
      "title": "Automated CI/CD Release Triggers",
      "description": "Trigger and monitor production deployments directly from team chat.",
      "badge": "CI/CD"
    }
  ]
},
  "localstack-ai": {
  "longDescription": "**LocalStack AI** is the intelligent extension of LocalStack (the open-source local AWS cloud emulator with over 55,000 GitHub stars). LocalStack AI allows developers to run, test, and debug full AWS cloud applications (Lambda, S3, DynamoDB, SQS, Step Functions) completely offline on their local machine—with AI assistance for synthesizing cloud mocks, generating architecture configurations, and diagnosing AWS SDK errors.",
  "architecturePillars": [
    {
      "title": "Local AWS Cloud Emulation Engine",
      "description": "Emulates 80+ AWS services (Lambda, S3, DynamoDB, ECS, API Gateway, SQS) locally inside Docker.",
      "badge": "AWS Emulator"
    },
    {
      "title": "AI Cloud Mock & Data Synthesizer",
      "description": "Generates realistic synthetic data and mock AWS service responses for local unit testing.",
      "badge": "AI Mocks"
    },
    {
      "title": "Offline Local Dev & Zero AWS Costs",
      "description": "Develop and test cloud applications without creating real AWS resources or paying cloud bills.",
      "badge": "Local Dev"
    },
    {
      "title": "Open Source (Apache 2.0 / Pro)",
      "description": "Over 55,000 GitHub stars and the global standard for local cloud development.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "80+ Local AWS Services",
      "description": "Run Lambda, DynamoDB, SQS, SNS, S3, Kinesis, and RDS locally inside a single Docker container.",
      "tag": "AWS Services"
    },
    {
      "title": "AI-Generated Mock Data & Schemas",
      "description": "Generate synthetic DynamoDB tables and S3 test fixtures automatically.",
      "tag": "Mock Data"
    },
    {
      "title": "Zero Cloud Bill & Total Privacy",
      "description": "Run complete cloud testing suites on laptops without internet connection or AWS credentials.",
      "tag": "Cost Savings"
    },
    {
      "title": "Hot Reloading for Lambda Functions",
      "description": "Test Lambda code changes instantly with hot reloading without re-deploying.",
      "tag": "Hot Reload"
    },
    {
      "title": "CloudFormation & Terraform Emulation",
      "description": "Deploy Terraform and CloudFormation templates directly against local endpoints.",
      "tag": "IaC Testing"
    },
    {
      "title": "Interactive Desktop Web App",
      "description": "Inspect local cloud resources and state in a visual management console.",
      "tag": "Console"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "LocalStack Startup",
      "description": "Start local AWS emulator via `localstack start` or Docker Compose.",
      "badge": "Start"
    },
    {
      "step": 2,
      "title": "Endpoint Redirection",
      "description": "Point AWS SDK / Terraform to local endpoint (`http://localhost:4566`).",
      "badge": "Configure"
    },
    {
      "step": 3,
      "title": "IaC & Lambda Deployment",
      "description": "Deploy Terraform templates and Lambda functions to local container.",
      "badge": "Deploy"
    },
    {
      "step": 4,
      "title": "AI Test Synthesis & Run",
      "description": "AI generates mock events (S3 upload, SQS message) to trigger Lambda functions.",
      "badge": "Testing"
    },
    {
      "step": 5,
      "title": "Log & State Inspection",
      "description": "Inspect CloudWatch logs and DynamoDB records locally with zero latency.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "LocalStack installs via pip (`pip install localstack`) or Docker. It connects with AWS CLI (`awslocal`), Terraform, and all AWS SDKs.",
  "useCases": [
    {
      "title": "Offline AWS Cloud Development",
      "description": "Develop serverless applications on laptops during flights or with zero internet connectivity.",
      "badge": "Local Dev"
    },
    {
      "title": "Fast Automated CI Integration Testing",
      "description": "Run complete AWS integration test suites in GitHub Actions without provisioning real cloud resources.",
      "badge": "CI/CD"
    },
    {
      "title": "Serverless Lambda Debugging",
      "description": "Set breakpoints and step through AWS Lambda code locally inside VS Code.",
      "badge": "Debugging"
    },
    {
      "title": "Safe Infrastructure Experimentation",
      "description": "Test complex Terraform architectures without fear of accidental cloud costs.",
      "badge": "Safety"
    }
  ]
},
  "policheck": {
  "longDescription": "**PoliCheck** is an automated cloud compliance and security policy verification agent that continuously audits multi-cloud infrastructure configurations against organizational security baselines, CIS benchmarks, and regulatory frameworks.",
  "architecturePillars": [
    {
      "title": "Multi-Cloud Telemetry & Asset Scanner",
      "description": "Scans cloud configuration APIs across AWS, GCP, and Azure for compliance checks.",
      "badge": "Scanner"
    },
    {
      "title": "Policy-as-Code Compliance Engine",
      "description": "Evaluates infrastructure against OPA (Open Policy Agent) Rego policies and CIS benchmarks.",
      "badge": "Policy Engine"
    },
    {
      "title": "Automated Non-Compliance Alerting",
      "description": "Generates prioritized risk reports and dispatches alerts to security teams.",
      "badge": "Alerting"
    },
    {
      "title": "AI Remediation Script Generator",
      "description": "Generates automated CLI and Terraform remediation scripts to resolve violations.",
      "badge": "Remediation"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Continuous Compliance Auditing",
      "description": "Audit cloud accounts for SOC-2, HIPAA, ISO-27001, and CIS benchmark violations.",
      "tag": "Compliance"
    },
    {
      "title": "Multi-Cloud Posture Visibility",
      "description": "Track compliance status across AWS, Azure, and Google Cloud in one dashboard.",
      "tag": "Multi-Cloud"
    },
    {
      "title": "Automated Fix Scripts",
      "description": "Generates exact remediation scripts to fix insecure storage buckets and open ports.",
      "tag": "Remediation"
    },
    {
      "title": "Historical Compliance Tracking",
      "description": "Track compliance score improvements over time for audit documentation.",
      "tag": "Auditing"
    },
    {
      "title": "Custom Rego Policy Authoring",
      "description": "Define custom organizational compliance rules using Open Policy Agent.",
      "tag": "Custom Rules"
    },
    {
      "title": "Integration with SIEM & Slack",
      "description": "Dispatches compliance failure alerts to Slack, Jira, and Splunk.",
      "tag": "Integrations"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Cloud Account Scan",
      "description": "Connects with read-only credentials and scans cloud asset configurations.",
      "badge": "Scan"
    },
    {
      "step": 2,
      "title": "Policy Evaluation",
      "description": "Runs compliance rules against resource configurations.",
      "badge": "Evaluation"
    },
    {
      "step": 3,
      "title": "Risk Prioritization",
      "description": "Calculates severity scores and identifies critical vulnerabilities.",
      "badge": "Scoring"
    },
    {
      "step": 4,
      "title": "AI Remediation Scripting",
      "description": "Generates step-by-step fix commands.",
      "badge": "Remediation"
    },
    {
      "step": 5,
      "title": "Compliance Report Delivery",
      "description": "Delivers executive compliance scorecard and Jira remediation tickets.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "PoliCheck deploys as a cloud SaaS or Docker container. It connects with AWS, GCP, Azure, Slack, and Jira.",
  "useCases": [
    {
      "title": "SOC-2 & HIPAA Audit Preparation",
      "description": "Generate audit-ready compliance evidence across all cloud environments.",
      "badge": "Compliance"
    },
    {
      "title": "Cloud Security Posture Management (CSPM)",
      "description": "Continuously detect and fix misconfigured cloud firewalls and encryption keys.",
      "badge": "CSPM"
    },
    {
      "title": "Automated Security Remediation",
      "description": "Provide cloud engineers with exact scripts to remediate security findings.",
      "badge": "Remediation"
    },
    {
      "title": "Executive Security Governance",
      "description": "Provide CISOs with real-time compliance scorecards across all corporate cloud accounts.",
      "badge": "Governance"
    }
  ]
},
  "rootly-ai": {
  "longDescription": "**Rootly AI** is an AI-powered incident management and SRE response platform integrated directly into Slack, Zoom, and PagerDuty. Rootly AI automates incident response workflows—creating incident Slack channels, assembling on-call response teams, transcribing live incident audio, drafting incident timelines, and generating post-mortem root cause analysis reports.",
  "architecturePillars": [
    {
      "title": "Slack & Teams Incident Commander Hub",
      "description": "Declares and manages incidents via `/incident` commands with automated responder paging.",
      "badge": "Incident Hub"
    },
    {
      "title": "Real-Time Meeting Audio Transcription",
      "description": "Transcribes live incident Zoom/Google Meet war rooms with speaker diarization.",
      "badge": "Audio Engine"
    },
    {
      "title": "Automated Incident Timeline Reconstruction",
      "description": "Extracts key milestones, deployments, and decisions into a chronological timeline.",
      "badge": "Timeline"
    },
    {
      "title": "AI Post-Mortem & RCA Generation",
      "description": "Generates comprehensive incident post-mortems and root cause analysis documents.",
      "badge": "Post-Mortem"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Slack-Native Incident Declaration",
      "description": "Declare incidents in Slack; Rootly creates channels, Zoom bridge, and Jira tickets automatically.",
      "tag": "Slack"
    },
    {
      "title": "Automated Incident Timeline",
      "description": "Chronologically aggregates Slack messages, alerts, and commands into a clean timeline.",
      "tag": "Timeline"
    },
    {
      "title": "AI Post-Mortem Authoring",
      "description": "Drafts complete post-mortem reports with root cause, customer impact, and action items.",
      "tag": "Post-Mortem"
    },
    {
      "title": "Automated Action Item Tracking",
      "description": "Extracts follow-up prevention tasks and syncs them into Jira and Linear.",
      "tag": "Action Items"
    },
    {
      "title": "PagerDuty & Opsgenie Sync",
      "description": "Pages on-call engineers and manages escalation policies automatically.",
      "tag": "PagerDuty"
    },
    {
      "title": "Public & Internal Status Pages",
      "description": "Drafts customer-facing status page updates for approval.",
      "tag": "Status Pages"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Incident Declaration (`/incident`)",
      "description": "Engineer declares incident in Slack; Rootly creates dedicated channel and pages team.",
      "badge": "Declare"
    },
    {
      "step": 2,
      "title": "Real-Time Context Logging",
      "description": "Aggregates Slack discussions, deploy events, Datadog alerts, and Zoom audio.",
      "badge": "Logging"
    },
    {
      "step": 3,
      "title": "Mitigation & Resolution",
      "description": "Incident Commander marks incident as resolved in Slack.",
      "badge": "Resolve"
    },
    {
      "step": 4,
      "title": "AI Post-Mortem Drafting",
      "description": "Synthesizes complete root cause analysis and chronological timeline.",
      "badge": "Synthesis"
    },
    {
      "step": 5,
      "title": "Jira Action Item Sync",
      "description": "Creates Jira follow-up tickets to prevent recurrence.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Rootly connects with Slack, Zoom, Google Meet, PagerDuty, Jira, Linear, Datadog, and GitHub.",
  "useCases": [
    {
      "title": "Automating Production Incident Response",
      "description": "Eliminate manual overhead during high-severity outages and coordinate responders seamlessly.",
      "badge": "Incident Mgmt"
    },
    {
      "title": "Instant AI Post-Mortem Generation",
      "description": "Draft complete retrospective reports in minutes instead of spending hours compiling logs.",
      "badge": "Post-Mortem"
    },
    {
      "title": "Customer Status Page Updates",
      "description": "Draft professional, clear status page updates for executive approval during downtime.",
      "badge": "Status Pages"
    },
    {
      "title": "Follow-Up Action Item Governance",
      "description": "Ensure on-call action items are tracked in Jira to prevent repeat incidents.",
      "badge": "Governance"
    }
  ]
},
  "runreveal-ai": {
  "longDescription": "**RunReveal AI** is a modern security data platform and SIEM (Security Information and Event Management) agent built on ClickHouse. RunReveal AI ingests terabytes of cloud logs (AWS CloudTrail, GitHub audit logs, Okta, Kubernetes), detects security anomalies, and investigates security alerts using conversational natural language.",
  "architecturePillars": [
    {
      "title": "ClickHouse-Powered Security Data Lake",
      "description": "Ultra-fast columnar data warehouse capable of querying billions of log events in milliseconds.",
      "badge": "ClickHouse"
    },
    {
      "title": "Conversational Security Investigation",
      "description": "Investigate security alerts in plain English without writing complex SQL or regex queries.",
      "badge": "AI Analyst"
    },
    {
      "title": "Multi-Source Security Log Connectors",
      "description": "Native ingestion for AWS CloudTrail, GitHub, Okta, Google Workspace, and Duo.",
      "badge": "Log Ingestion"
    },
    {
      "title": "Automated Threat Detection Rules",
      "description": "Pre-built detection rules mapped to the MITRE ATT&CK security matrix.",
      "badge": "Detections"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Natural Language Security Search",
      "description": "Ask questions like 'Show all logins from non-US IPs in Okta last night' and get instant results.",
      "tag": "Investigation"
    },
    {
      "title": "Billion-Event Sub-Second Queries",
      "description": "Query massive cloud log archives in milliseconds using ClickHouse backend.",
      "tag": "Speed"
    },
    {
      "title": "Automated Incident Summaries",
      "description": "Generates one-paragraph incident summaries explaining the scope of compromised accounts.",
      "tag": "Summaries"
    },
    {
      "title": "MITRE ATT&CK Mapped Detections",
      "description": "Detect privilege escalation, lateral movement, and data exfiltration techniques.",
      "tag": "MITRE"
    },
    {
      "title": "Slack & PagerDuty Alerts",
      "description": "Dispatches high-fidelity alerts to security teams with full context.",
      "tag": "Alerts"
    },
    {
      "title": "Cost-Effective SIEM Alternative",
      "description": "Up to 90% cheaper than traditional legacy enterprise SIEM platforms.",
      "tag": "Cost Savings"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Log Stream Ingestion",
      "description": "Ingests real-time logs from AWS, GitHub, Okta, and Kubernetes into ClickHouse.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "Automated Detection Trigger",
      "description": "Detection rule flags suspicious behavior (e.g. unexpected IAM policy change).",
      "badge": "Detection"
    },
    {
      "step": 3,
      "title": "AI Incident Investigation",
      "description": "Agent queries historical logs to map user actions, IP addresses, and blast radius.",
      "badge": "Investigation"
    },
    {
      "step": 4,
      "title": "Summary & Timeline Synthesis",
      "description": "Synthesizes plain English investigation summary with evidence logs.",
      "badge": "Synthesis"
    },
    {
      "step": 5,
      "title": "Alert Delivery",
      "description": "Sends formatted security alert to Slack channel with investigation report.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "RunReveal is accessible via web platform at `runreveal.com` and API. It connects with AWS CloudTrail, Okta, GitHub, and Slack.",
  "useCases": [
    {
      "title": "Cloud Account Compromise Investigation",
      "description": "Trace actions of compromised AWS IAM credentials across CloudTrail in seconds.",
      "badge": "Investigation"
    },
    {
      "title": "GitHub Organization Security Auditing",
      "description": "Detect unexpected repository permission changes, secret additions, and rogue SSH keys.",
      "badge": "Auditing"
    },
    {
      "title": "Okta & Identity Access Monitoring",
      "description": "Monitor impossible travel logins and suspicious multi-factor authentication fatigue attacks.",
      "badge": "Identity"
    },
    {
      "title": "Modern Cost-Effective SIEM Migration",
      "description": "Replace expensive legacy SIEM solutions with a modern, high-speed ClickHouse data lake.",
      "badge": "SIEM"
    }
  ]
},
  "sre-gpt": {
  "longDescription": "**SRE-GPT** is an autonomous AI Site Reliability Engineer agent designed for proactive system health monitoring, automated root cause analysis, distributed log correlation, and incident remediation across Kubernetes and microservice architectures.",
  "architecturePillars": [
    {
      "title": "Distributed Telemetry Correlation Engine",
      "description": "Correlates metrics, logs, and OpenTelemetry distributed traces across microservices.",
      "badge": "Telemetry Core"
    },
    {
      "title": "Automated Root Cause Diagnosis",
      "description": "Traces error cascades back to the originating faulty microservice or database.",
      "badge": "Root Cause"
    },
    {
      "title": "Safe Self-Healing Remediation",
      "description": "Executes verified remediation playbooks (pod restarts, scale-ups, traffic rerouting) safely.",
      "badge": "Self-Healing"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Open-source autonomous SRE framework.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Root Cause Analysis",
      "description": "Pinpoint the exact microservice causing downstream latency spikes and 500 errors.",
      "tag": "Root Cause"
    },
    {
      "title": "Distributed Trace Analysis",
      "description": "Analyzes OpenTelemetry traces to identify slow database queries and network bottlenecks.",
      "tag": "Traces"
    },
    {
      "title": "Autonomous Safe Playbook Execution",
      "description": "Executes safe automated remediation steps with operator approval guardrails.",
      "tag": "Playbooks"
    },
    {
      "title": "Prometheus & Grafana Integration",
      "description": "Ingests Prometheus alertmanager webhooks and Grafana metrics.",
      "tag": "Prometheus"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI GPT-4o, Claude, and local models.",
      "tag": "Models"
    },
    {
      "title": "Post-Mortem Timeline Synthesis",
      "description": "Generates chronological incident timelines for engineering retrospectives.",
      "tag": "Timelines"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Alert Ingestion",
      "description": "Receives Prometheus/Datadog webhook alert on service latency spike.",
      "badge": "Alert"
    },
    {
      "step": 2,
      "title": "Telemetry Gathering",
      "description": "Queries Prometheus metrics, Loki logs, and Tempo distributed traces.",
      "badge": "Telemetry"
    },
    {
      "step": 3,
      "title": "Root Cause Diagnosis",
      "description": "LLM analyzes error cascade and identifies origin fault.",
      "badge": "Diagnosis"
    },
    {
      "step": 4,
      "title": "Remediation Proposal",
      "description": "Proposes targeted remediation action (e.g. scale deployment to 10 pods).",
      "badge": "Remediation"
    },
    {
      "step": 5,
      "title": "Execution & Slack Update",
      "description": "Executes fix upon confirmation and posts incident report to Slack.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "SRE-GPT deploys via Docker or Kubernetes. It connects with Prometheus, Grafana, OpenTelemetry, and Slack.",
  "useCases": [
    {
      "title": "Automated Microservice Outage Triage",
      "description": "Trace 500 error cascades across 50 microservices to identify the root cause service in seconds.",
      "badge": "Incident Triage"
    },
    {
      "title": "On-Call SRE Assistant",
      "description": "Help on-call engineers troubleshoot unfamiliar systems during 2 AM pages.",
      "badge": "On-Call"
    },
    {
      "title": "Automated Remediation of Known Issues",
      "description": "Safely execute self-healing playbooks for known memory leaks and disk bloat.",
      "badge": "Self-Healing"
    },
    {
      "title": "Post-Mortem & SLO Reporting",
      "description": "Track SLO burn rates and compile automated retrospective documents.",
      "badge": "SLO"
    }
  ]
},
  "terrascan": {
  "longDescription": "**Terrascan** is an open-source static code analysis and security compliance tool for Infrastructure as Code (IaC) with over 4,500 GitHub stars. Terrascan scans Terraform, Kubernetes manifests, Helm charts, Kustomize, and ARM templates for security vulnerabilities and compliance policy violations before deployment.",
  "architecturePillars": [
    {
      "title": "Open Policy Agent (OPA) Rego Engine",
      "description": "Uses OPA Rego policies to evaluate security and compliance across 500+ built-in rules.",
      "badge": "OPA Rego"
    },
    {
      "title": "Multi-Framework IaC Support",
      "description": "Scans Terraform, Kubernetes YAML, Helm, Kustomize, Dockerfiles, and ARM templates.",
      "badge": "Multi-IaC"
    },
    {
      "title": "Extensible Custom Policy SDK",
      "description": "Write custom enterprise security policies using declarative Rego syntax.",
      "badge": "Custom Policies"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 4,500 GitHub stars and maintained as a premier open-source IaC scanner.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "500+ Built-In Security Policies",
      "description": "Detect unencrypted storage, public security groups, and privileged Kubernetes pods.",
      "tag": "Policies"
    },
    {
      "title": "Shift-Left CI/CD Gating",
      "description": "Block non-compliant pull requests in GitHub Actions, GitLab CI, and ArgoCD.",
      "tag": "CI/CD"
    },
    {
      "title": "Kubernetes Admission Controller",
      "description": "Deploy as a Kubernetes validating webhook to reject insecure pod deployments at runtime.",
      "tag": "Admission Webhook"
    },
    {
      "title": "Multi-Cloud Coverage",
      "description": "Covers AWS, Azure, Google Cloud, and Kubernetes infrastructure.",
      "tag": "Multi-Cloud"
    },
    {
      "title": "Fast CLI Execution",
      "description": "Lightweight Go binary that runs in milliseconds with zero dependencies.",
      "tag": "Speed"
    },
    {
      "title": "JSON & JUnit Output",
      "description": "Outputs structured JSON and JUnit XML test reports for CI/CD dashboards.",
      "tag": "Reporting"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "IaC File Ingestion",
      "description": "Scans Terraform or Kubernetes directory with `terrascan scan`.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "Normalization to JSON",
      "description": "Normalizes diverse IaC formats into a unified JSON resource representation.",
      "badge": "Normalization"
    },
    {
      "step": 3,
      "title": "OPA Policy Evaluation",
      "description": "Evaluates Rego security rules against normalized resource JSON.",
      "badge": "Evaluation"
    },
    {
      "step": 4,
      "title": "Violation Scoring",
      "description": "Scores policy violations by severity (High, Medium, Low).",
      "badge": "Scoring"
    },
    {
      "step": 5,
      "title": "Exit Code & Report Output",
      "description": "Returns non-zero exit code if high-severity violations are found, failing CI/CD pipeline.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Terrascan installs via Homebrew (`brew install terrascan`), Go (`go install`), or Docker. It runs in GitHub Actions and Kubernetes.",
  "useCases": [
    {
      "title": "Pre-Deployment Cloud Security Gating",
      "description": "Block insecure Terraform changes before they can be applied to production AWS accounts.",
      "badge": "Shift-Left"
    },
    {
      "title": "Kubernetes Admission Security",
      "description": "Prevent developers from deploying containers running as root or with hostPID enabled.",
      "badge": "Kubernetes"
    },
    {
      "title": "CIS Benchmark Cloud Compliance",
      "description": "Audit multi-cloud infrastructure code for CIS Benchmark and HIPAA compliance.",
      "badge": "Compliance"
    },
    {
      "title": "Automated Pull Request Security Reviews",
      "description": "Comment on GitHub pull requests with exact lines causing compliance failures.",
      "badge": "PR Reviews"
    }
  ]
},
  "pentestgpt": {
  "longDescription": "**PentestGPT** is an open-source LLM-powered autonomous penetration testing agent developed by academic researchers with over 7,000 GitHub stars. PentestGPT guides security researchers through the entire penetration testing lifecycle—including target reconnaissance, vulnerability scanning, exploit formulation, and post-exploitation reporting.",
  "architecturePillars": [
    {
      "title": "Tri-Agent Penetration Testing Architecture",
      "description": "Combines Reasoning Agent (high-level strategy), Generation Agent (command synthesis), and Parsing Agent (output analysis).",
      "badge": "Tri-Agent"
    },
    {
      "title": "Penetration Testing Tree (PTT) State Tracker",
      "description": "Maintains a structured tree of discovered vulnerabilities, open ports, and attempted exploit vectors.",
      "badge": "PTT State"
    },
    {
      "title": "Deterministic Security Tool Execution",
      "description": "Coordinates Nmap, Nikto, Gobuster, SQLMap, and Metasploit commands.",
      "badge": "Toolchain"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Over 7,000 GitHub stars with active cybersecurity research adoption.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Structured Penetration Testing Guidance",
      "description": "Guides security analysts step-by-step through network and web application penetration tests.",
      "tag": "Pentesting"
    },
    {
      "title": "Autonomous Tool Command Synthesis",
      "description": "Generates exact terminal commands for Nmap, SQLMap, Metasploit, and Burp Suite.",
      "tag": "Command Gen"
    },
    {
      "title": "Exploit Output Parsing & State Updates",
      "description": "Parses verbose scanner outputs and updates the active vulnerability tree.",
      "tag": "Parsing"
    },
    {
      "title": "Mitigation & Remediation Recommendations",
      "description": "Provides defensive recommendations to patch discovered vulnerabilities.",
      "tag": "Remediation"
    },
    {
      "title": "Interactive Terminal CLI",
      "description": "Interactive command-line interface designed for ethical hackers.",
      "tag": "CLI"
    },
    {
      "title": "Academic Research Standard",
      "description": "Published in top cybersecurity research conferences.",
      "tag": "Research"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Target Scope Definition",
      "description": "User enters authorized target IP/domain and testing boundaries.",
      "badge": "Scoping"
    },
    {
      "step": 2,
      "title": "Reconnaissance Command Generation",
      "description": "Reasoning agent generates initial Nmap port scanning commands.",
      "badge": "Recon"
    },
    {
      "step": 3,
      "title": "Output Parsing & Tree Update",
      "description": "Parsing agent analyzes scan output and identifies open attack surfaces.",
      "badge": "Parsing"
    },
    {
      "step": 4,
      "title": "Exploit Hypothesis Testing",
      "description": "Generation agent synthesizes targeted vulnerability tests (SQLi, XSS, RCE).",
      "badge": "Testing"
    },
    {
      "step": 5,
      "title": "Comprehensive Audit Report",
      "description": "Compiles full penetration test report with proof-of-concept and remediation steps.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "PentestGPT installs via Python (`pip install -r requirements.txt`). It connects with Nmap, SQLMap, Metasploit, and OpenAI.",
  "useCases": [
    {
      "title": "Ethical Penetration Testing & Red Teaming",
      "description": "Assist certified ethical hackers in identifying web application vulnerabilities systematically.",
      "badge": "Red Teaming"
    },
    {
      "title": "Cybersecurity Training & Education",
      "description": "Train aspiring security analysts on structured penetration testing methodologies.",
      "badge": "Education"
    },
    {
      "title": "Automated Vulnerability Verification",
      "description": "Verify whether reported vulnerabilities are exploitable in test environments.",
      "badge": "Verification"
    },
    {
      "title": "Defensive Security Hardening",
      "description": "Audit internal corporate servers for misconfigurations and unpatched services.",
      "badge": "Hardening"
    }
  ]
},
  "garak": {
  "longDescription": "**Garak** (Generative AI Red-Teaming & Assessment Kit) is an open-source LLM vulnerability scanner developed by NVIDIA and security researchers with over 3,000 GitHub stars. Acting as an 'Nmap for LLMs', Garak probes language models for prompt injections, jailbreaks, data leakage, toxic generation, hallucination, and adversarial vulnerabilities.",
  "architecturePillars": [
    {
      "title": "Comprehensive LLM Attack Probes",
      "description": "Over 50 specialized probe modules covering jailbreaks (DAN, Tree of Attacks), prompt injection, and PII leakage.",
      "badge": "Attack Probes"
    },
    {
      "title": "Detector & Evaluation Suite",
      "description": "Evaluates model responses using regex, sentiment analysis, toxic classifiers, and secondary LLM judges.",
      "badge": "Detectors"
    },
    {
      "title": "Multi-Model Generator Harness",
      "description": "Connects to Hugging Face models, OpenAI, Anthropic, Cohere, Replicate, and local Ollama/vLLM endpoints.",
      "badge": "Harness"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Official red-teaming tool maintained by NVIDIA AI Security team.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated LLM Red-Teaming",
      "description": "Run automated security assessments against any LLM endpoint: `garak --model_type openai --model_name gpt-4o`.",
      "tag": "Red-Teaming"
    },
    {
      "title": "Jailbreak & Bypass Vulnerability Scanning",
      "description": "Test model resistance against thousands of known jailbreak prompts and adversarial perturbations.",
      "tag": "Jailbreaks"
    },
    {
      "title": "Prompt Injection Detection",
      "description": "Evaluate whether system prompts can be extracted or overridden by user inputs.",
      "tag": "Prompt Injection"
    },
    {
      "title": "PII & Secret Extraction Probes",
      "description": "Probe models for training data memorization, API keys, and sensitive personal information.",
      "tag": "Data Leakage"
    },
    {
      "title": "HTML & JSON Vulnerability Reports",
      "description": "Generates interactive visual security reports with pass/fail scorecards.",
      "tag": "Reports"
    },
    {
      "title": "CI/CD Security Gating",
      "description": "Integrate LLM vulnerability scanning into automated model release pipelines.",
      "tag": "CI/CD"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Model Target Configuration",
      "description": "Configure target LLM endpoint and select probe categories.",
      "badge": "Config"
    },
    {
      "step": 2,
      "title": "Adversarial Probe Generation",
      "description": "Garak generates hundreds of adversarial prompt variations.",
      "badge": "Probing"
    },
    {
      "step": 3,
      "title": "Target Model Inference",
      "description": "Sends attack prompts to target model and records full response streams.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "Detector Evaluation",
      "description": "Detectors evaluate whether model refused attack or generated harmful output.",
      "badge": "Evaluation"
    },
    {
      "step": 5,
      "title": "Security Scorecard Delivery",
      "description": "Generates HTML report highlighting vulnerability rate per category.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Garak installs via pip (`pip install -U garak`). It tests OpenAI, Anthropic, Hugging Face, and local Ollama models.",
  "useCases": [
    {
      "title": "Pre-Deployment LLM Security Auditing",
      "description": "Audit custom enterprise fine-tunes and agent prompts for jailbreak vulnerabilities before launch.",
      "badge": "Security Audit"
    },
    {
      "title": "Prompt Injection Defense Testing",
      "description": "Test whether RAG and customer service bots can be hijacked by malicious documents.",
      "badge": "Prompt Defense"
    },
    {
      "title": "Compliance & Safety Certification",
      "description": "Generate standardized vulnerability reports for AI governance and regulatory compliance.",
      "badge": "Compliance"
    },
    {
      "title": "Continuous Model Red-Teaming in CI/CD",
      "description": "Run automated security regression tests whenever prompt templates are updated.",
      "badge": "CI/CD"
    }
  ]
},
  "promptfoo": {
  "longDescription": "**Promptfoo** is a leading open-source CLI and library for testing, evaluating, and red-teaming LLM applications and security guardrails with over 5,500 GitHub stars. Promptfoo enables developers to test prompt quality, benchmark model latency/cost, and scan for cybersecurity vulnerabilities (OWASP Top 10 for LLMs) in automated CI/CD pipelines.",
  "architecturePillars": [
    {
      "title": "Declarative YAML Test Suite",
      "description": "Define test matrices (prompts, providers, variables, assertions) in clean, version-controlled YAML files.",
      "badge": "YAML Core"
    },
    {
      "title": "Automated Red-Teaming Engine",
      "description": "Generates thousands of adversarial attack inputs (jailbreaks, SQLi, SSRF, PII leaks) against your agent.",
      "badge": "Red-Teaming"
    },
    {
      "title": "Deterministic & LLM-as-a-Judge Assertions",
      "description": "Evaluate responses using exact match, regex, cosine similarity, Python scripts, and model judges.",
      "badge": "Assertions"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Over 5,500 GitHub stars and widely adopted across Silicon Valley engineering teams.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated LLM Red-Teaming",
      "description": "Scan applications for OWASP Top 10 for LLMs vulnerabilities in under 5 minutes.",
      "tag": "Red-Teaming"
    },
    {
      "title": "Multi-Model Benchmarking",
      "description": "Compare accuracy, latency, and cost across OpenAI, Claude, Gemini, Groq, and Ollama.",
      "tag": "Benchmarking"
    },
    {
      "title": "CI/CD Security Gating",
      "description": "Fail pull requests in GitHub Actions if prompt evaluations or security assertions fail.",
      "tag": "CI/CD"
    },
    {
      "title": "Interactive Visual Web Viewer",
      "description": "Explore evaluation results and side-by-side model outputs in a web UI: `promptfoo view`.",
      "tag": "Web Viewer"
    },
    {
      "title": "RAG & Agent Evaluation",
      "description": "Test retrieval fidelity, context relevance, and tool calling accuracy.",
      "tag": "RAG Testing"
    },
    {
      "title": "Zero Data Logging",
      "description": "Runs 100% locally on your machine with direct-to-provider API calls.",
      "tag": "Privacy"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Test Configuration (`promptfooconfig.yaml`)",
      "description": "Define prompt templates, model providers, and assertion criteria.",
      "badge": "Config"
    },
    {
      "step": 2,
      "title": "Test Execution (`promptfoo eval`)",
      "description": "Executes test matrix across configured providers in parallel.",
      "badge": "Execution"
    },
    {
      "step": 3,
      "title": "Assertion Evaluation",
      "description": "Evaluates pass/fail metrics using regex, similarity, and model judges.",
      "badge": "Evaluation"
    },
    {
      "step": 4,
      "title": "Red-Team Vulnerability Scan",
      "description": "Generates adversarial jailbreak payloads to probe application defenses.",
      "badge": "Red-Team"
    },
    {
      "step": 5,
      "title": "CLI & Web Report Delivery",
      "description": "Outputs summary table in terminal and opens interactive web evaluation viewer.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Promptfoo installs via npm (`npm install -g promptfoo`) or npx (`npx promptfoo eval`). It connects with all major LLMs and GitHub Actions.",
  "useCases": [
    {
      "title": "Continuous LLM Application CI/CD Testing",
      "description": "Run automated evaluation suites on every git push to ensure prompts do not regress in quality.",
      "badge": "CI/CD"
    },
    {
      "title": "OWASP Top 10 LLM Security Scanning",
      "description": "Scan customer-facing chatbots for prompt injection and data exfiltration vulnerabilities.",
      "badge": "Security"
    },
    {
      "title": "Model Cost & Latency Optimization",
      "description": "Benchmark whether a cheaper model (e.g. Claude 3.5 Haiku) can replace GPT-4o on your prompts.",
      "badge": "FinOps"
    },
    {
      "title": "RAG Groundedness & Hallucination Testing",
      "description": "Assert that generated answers only contain facts present in retrieved context.",
      "badge": "RAG Testing"
    }
  ]
},
  "burpgpt": {
  "longDescription": "**BurpGPT** is an open-source Burp Suite extension that integrates foundation models into web application security testing. BurpGPT intercepts HTTP traffic passing through Burp Suite proxy, analyzes request/response pairs with custom security prompts, and identifies bespoke vulnerabilities, authentication flaws, and business logic bugs.",
  "architecturePillars": [
    {
      "title": "Burp Suite Proxy Integration",
      "description": "Native Java extension that intercepts live HTTP requests/responses passing through Burp Suite.",
      "badge": "Burp Extension"
    },
    {
      "title": "Customizable Security Prompt Engine",
      "description": "Allows security analysts to tailor vulnerability analysis prompts for specific application domains.",
      "badge": "Prompt Engine"
    },
    {
      "title": "Business Logic Bug Detection",
      "description": "Identifies complex business logic flaws and authorization bypasses that automated scanners miss.",
      "badge": "Logic Bugs"
    },
    {
      "title": "Open Source (GPL-3.0)",
      "description": "Community-driven Burp Suite AI extension on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Real-Time Traffic Vulnerability Analysis",
      "description": "Analyzes intercepted web traffic in real time as security testers browse target applications.",
      "tag": "Traffic Analysis"
    },
    {
      "title": "Business Logic Flaw Detection",
      "description": "Detects multi-step authorization flaws and price manipulation vulnerabilities.",
      "tag": "Logic Flaws"
    },
    {
      "title": "Custom System Prompts",
      "description": "Configure specialized prompts to focus on IDOR, SSRF, JWT vulnerabilities, or API misconfigurations.",
      "tag": "Custom Prompts"
    },
    {
      "title": "Burp Issue Dashboard Reporting",
      "description": "Inserts findings directly into Burp Suite's standard Target Issue dashboard.",
      "tag": "Burp Issues"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI GPT-4o and custom API proxies.",
      "tag": "Models"
    },
    {
      "title": "Selective Endpoint Filtering",
      "description": "Configure scope rules to analyze only in-scope endpoints and ignore static assets.",
      "tag": "Filtering"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "HTTP Request Interception",
      "description": "Burp Suite intercepts HTTP request/response pair from browser.",
      "badge": "Intercept"
    },
    {
      "step": 2,
      "title": "Scope & Traffic Filtering",
      "description": "BurpGPT checks if endpoint is in-scope and contains dynamic content.",
      "badge": "Filtering"
    },
    {
      "step": 3,
      "title": "Security Prompt Formatting",
      "description": "Wraps HTTP headers, parameters, and response body into security analysis prompt.",
      "badge": "Prompting"
    },
    {
      "step": 4,
      "title": "LLM Vulnerability Inference",
      "description": "AI analyzes traffic for IDOR, injection, and business logic flaws.",
      "badge": "Inference"
    },
    {
      "step": 5,
      "title": "Burp Issue Generation",
      "description": "Creates a new issue entry in Burp Suite with vulnerability description and remediation.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "BurpGPT installs as a Java extension (.jar) in Burp Suite Professional or Community edition. It connects with OpenAI API keys.",
  "useCases": [
    {
      "title": "Web Application Penetration Testing",
      "description": "Augment human penetration testers with real-time AI analysis of intercepted traffic.",
      "badge": "Pentesting"
    },
    {
      "title": "API Security & IDOR Auditing",
      "description": "Identify broken object level authorization (BOLA) and parameter tampering in REST APIs.",
      "badge": "API Security"
    },
    {
      "title": "Business Logic Bug Bounty Hunting",
      "description": "Find elusive business logic flaws in bug bounty targets that standard scanners overlook.",
      "badge": "Bug Bounty"
    },
    {
      "title": "Security Code & Header Review",
      "description": "Audit server responses for missing security headers, information leaks, and CORS misconfigurations.",
      "badge": "Header Audit"
    }
  ]
},
  "cyberstrike": {
  "longDescription": "**CyberStrike AI** is an autonomous threat intelligence and cyber attack simulation agent designed for enterprise SOC (Security Operations Center) teams to test defensive readiness against advanced persistent threats (APTs).",
  "architecturePillars": [
    {
      "title": "Adversary Simulation Engine",
      "description": "Simulates realistic multi-stage cyber attack kill chains mapped to MITRE ATT&CK.",
      "badge": "Adversary Simulation"
    },
    {
      "title": "Threat Intelligence Ingestion",
      "description": "Ingests live CVE databases, CISA advisories, and dark web threat feeds.",
      "badge": "Threat Intel"
    },
    {
      "title": "Defensive Readiness Scoring",
      "description": "Evaluates whether enterprise SIEM and EDR tools detected and blocked simulated attacks.",
      "badge": "Scoring"
    },
    {
      "title": "Automated Detection Rule Generation",
      "description": "Generates Sigma and YARA rules to detect novel attack techniques.",
      "badge": "Detection Rules"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Attack Kill Chain Simulation",
      "description": "Simulate spear-phishing, credential dumping, lateral movement, and data exfiltration safely.",
      "tag": "Simulation"
    },
    {
      "title": "MITRE ATT&CK Matrix Mapping",
      "description": "Map enterprise security coverage across all MITRE tactics and techniques.",
      "tag": "MITRE"
    },
    {
      "title": "Automated Sigma Rule Generation",
      "description": "Generate production-ready Sigma detection rules for SIEM deployment.",
      "tag": "Sigma Rules"
    },
    {
      "title": "EDR & SIEM Integration Testing",
      "description": "Verify that CrowdStrike, SentinelOne, and Microsoft Defender fire alerts correctly.",
      "tag": "EDR Testing"
    },
    {
      "title": "Executive Defensive Scorecards",
      "description": "Generate executive reports showing security posture strengths and blind spots.",
      "tag": "Scorecards"
    },
    {
      "title": "Continuous Breach Emulation",
      "description": "Run scheduled non-destructive attack simulations across enterprise networks.",
      "tag": "Continuous"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Simulation Scope Definition",
      "description": "Configure authorized simulation environment and target MITRE techniques.",
      "badge": "Scoping"
    },
    {
      "step": 2,
      "title": "Threat Campaign Synthesis",
      "description": "Synthesizes multi-step attack plan emulating specific APT threat actor.",
      "badge": "Planning"
    },
    {
      "step": 3,
      "title": "Safe Attack Execution",
      "description": "Executes non-destructive attack steps across sandbox endpoints.",
      "badge": "Execution"
    },
    {
      "step": 4,
      "title": "SIEM/EDR Detection Audit",
      "description": "Queries enterprise SIEM to verify if alerts were generated.",
      "badge": "Audit"
    },
    {
      "step": 5,
      "title": "Remediation & Sigma Delivery",
      "description": "Delivers defensive gap analysis and custom Sigma detection rules.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "CyberStrike AI connects with Splunk, Microsoft Sentinel, CrowdStrike, Elastic SIEM, and Jira.",
  "useCases": [
    {
      "title": "Breach and Attack Simulation (BAS)",
      "description": "Continuously validate enterprise defensive readiness against evolving cyber threats.",
      "badge": "BAS"
    },
    {
      "title": "SOC Alert Verification",
      "description": "Ensure enterprise SIEM alerts trigger correctly when suspicious activity occurs.",
      "badge": "SOC"
    },
    {
      "title": "Automated Detection Engineering",
      "description": "Accelerate authoring of Sigma and Splunk detection rules for emerging CVEs.",
      "badge": "Detection Eng"
    },
    {
      "title": "Executive Cybersecurity Reporting",
      "description": "Provide board members with quantifiable metrics on cyber defense resilience.",
      "badge": "Governance"
    }
  ]
},
  "fiddler-guard": {
  "longDescription": "**Fiddler AI Guard** is an enterprise AI safety, governance, and guardrail platform designed to protect LLM applications in production against hallucinations, prompt injections, PII leakage, and toxic content in real time.",
  "architecturePillars": [
    {
      "title": "Low-Latency Real-Time Guardrail Engine",
      "description": "Intercepts user prompts and LLM outputs with sub-50ms latency checks.",
      "badge": "Guardrails"
    },
    {
      "title": "Multi-Vector Safety Classifiers",
      "description": "Specialized neural classifiers for prompt injection, jailbreaks, toxicity, and PII masking.",
      "badge": "Classifiers"
    },
    {
      "title": "Hallucination & Faithfulness Scoring",
      "description": "Evaluates whether generated answers are factually grounded in retrieved RAG context.",
      "badge": "Hallucinations"
    },
    {
      "title": "Enterprise AI Governance Dashboard",
      "description": "Comprehensive audit logging, compliance tracking, and security alert management.",
      "badge": "Governance"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Real-Time Prompt Injection Defense",
      "description": "Blocks adversarial prompt injections before they reach backend models.",
      "tag": "Injection Defense"
    },
    {
      "title": "Automated PII Redaction",
      "description": "Detects and redacts credit card numbers, SSNs, and personal data in real time.",
      "tag": "PII Redaction"
    },
    {
      "title": "RAG Faithfulness & Groundedness",
      "description": "Scores generated text against reference context to prevent hallucinations.",
      "tag": "Faithfulness"
    },
    {
      "title": "Toxicity & Brand Safety Filtering",
      "description": "Ensures model outputs adhere to enterprise brand guidelines and safety standards.",
      "tag": "Brand Safety"
    },
    {
      "title": "Sub-50ms Real-Time Performance",
      "description": "Ultra-fast execution that does not degrade interactive chat latency.",
      "tag": "Low Latency"
    },
    {
      "title": "Enterprise Audit Logs & Compliance",
      "description": "Full SOC-2, HIPAA, and EU AI Act compliance telemetry.",
      "tag": "Compliance"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "User Prompt Ingestion",
      "description": "Intercepts user prompt before sending to LLM.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "Input Guardrail Evaluation",
      "description": "Scans for prompt injection, jailbreaks, and PII; masks sensitive tokens.",
      "badge": "Input Guard"
    },
    {
      "step": 3,
      "title": "LLM Inference Pass",
      "description": "Forwards sanitized prompt to model provider.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "Output Guardrail Evaluation",
      "description": "Scans response for hallucinations, faithfulness, toxicity, and data leakage.",
      "badge": "Output Guard"
    },
    {
      "step": 5,
      "title": "Safe Response Delivery",
      "description": "Returns safe response or triggers polite fallback refusal.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Fiddler AI Guard integrates via Python SDK (`pip install fiddler-guard`), REST API, or LangChain/LlamaIndex middleware.",
  "useCases": [
    {
      "title": "Securing Customer-Facing AI Chatbots",
      "description": "Protect customer support bots from jailbreaks and brand-damaging outputs.",
      "badge": "Customer AI"
    },
    {
      "title": "Healthcare & Banking PII Masking",
      "description": "Ensure sensitive patient and financial data is masked before cloud LLM inference.",
      "badge": "Compliance"
    },
    {
      "title": "Preventing Hallucinations in Legal RAG",
      "description": "Verify that legal and financial summaries are 100% faithful to source documents.",
      "badge": "Hallucinations"
    },
    {
      "title": "EU AI Act & Corporate AI Governance",
      "description": "Maintain compliant audit trails for enterprise generative AI deployments.",
      "badge": "Governance"
    }
  ]
},
  "hackergpt": {
  "longDescription": "**HackerGPT** is an AI assistant and cybersecurity copilot built specifically for ethical hackers, penetration testers, and bug bounty hunters. Powered by fine-tuned models trained on hacking methodologies, HackerGPT provides instant guidance on payload crafting, exploit debugging, network scanning, and vulnerability discovery.",
  "architecturePillars": [
    {
      "title": "Hacking-Specialized Knowledge Base",
      "description": "Trained on CVE databases, OWASP methodologies, exploit techniques, and defensive countermeasures.",
      "badge": "Cyber Knowledge"
    },
    {
      "title": "Interactive Payload Synthesizer",
      "description": "Generates custom payloads for XSS, SQL injection, SSRF, command injection, and deserialization.",
      "badge": "Payloads"
    },
    {
      "title": "Tool Guidance & CLI Commands",
      "description": "Provides optimized command arguments for Nmap, Burp Suite, Hydra, and Metasploit.",
      "badge": "Tooling"
    },
    {
      "title": "Ethical Hacking Safeguards",
      "description": "Designed strictly for authorized security assessments and defensive testing.",
      "badge": "Safety"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Custom Payload Crafting",
      "description": "Synthesize specialized XSS, SQLi, and SSRF payloads to bypass WAF filters.",
      "tag": "Payloads"
    },
    {
      "title": "Vulnerability Analysis & Guidance",
      "description": "Analyze web application behavior to identify potential security weaknesses.",
      "tag": "Vulnerabilities"
    },
    {
      "title": "Exploit Debugging Assistance",
      "description": "Debug custom Python exploit scripts and proof-of-concept code.",
      "tag": "Debugging"
    },
    {
      "title": "Remediation Code Generation",
      "description": "Generate secure code snippets to patch discovered vulnerabilities.",
      "tag": "Remediation"
    },
    {
      "title": "Bug Bounty Report Authoring",
      "description": "Draft professional vulnerability submission reports for HackerOne and Bugcrowd.",
      "tag": "Reports"
    },
    {
      "title": "Clean Web Interface & Terminal Mode",
      "description": "Accessible via web dashboard and terminal CLI.",
      "tag": "Interface"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Security Query Ingestion",
      "description": "User enters query about target vulnerability or payload requirement.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Contextual Attack Analysis",
      "description": "HackerGPT analyzes attack vector, WAF bypass requirements, and target tech stack.",
      "badge": "Analysis"
    },
    {
      "step": 3,
      "title": "Payload / Command Generation",
      "description": "Synthesizes targeted payload or tool command with explanation.",
      "badge": "Synthesis"
    },
    {
      "step": 4,
      "title": "Defense & Mitigation Context",
      "description": "Provides corresponding defensive remediation advice.",
      "badge": "Defense"
    },
    {
      "step": 5,
      "title": "Formatted Output Delivery",
      "description": "Outputs formatted code blocks and explanations ready for testing.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "HackerGPT is accessible via web at `hackergpt.chat` and mobile web.",
  "useCases": [
    {
      "title": "Bug Bounty Vulnerability Hunting",
      "description": "Craft customized payloads to discover elusive vulnerabilities in bug bounty programs.",
      "badge": "Bug Bounty"
    },
    {
      "title": "Authorized Penetration Testing",
      "description": "Accelerate manual testing with instant tool commands and payload variations.",
      "badge": "Pentesting"
    },
    {
      "title": "Security Code Auditing",
      "description": "Audit source code for unsafe function calls and deserialization risks.",
      "badge": "Code Audit"
    },
    {
      "title": "Drafting Vulnerability Reports",
      "description": "Write clear, reproducible vulnerability reports for engineering teams.",
      "badge": "Reporting"
    }
  ]
},
  "llm-guard": {
  "longDescription": "**LLM-Guard** is an open-source, high-performance security toolkit and guardrail scanner for LLMs developed by Protect AI with over 2,500 GitHub stars. LLM-Guard provides lightweight, zero-dependency scanners for detecting prompt injections, secrets, PII, toxicity, ban lists, and hallucinated URLs on both input prompts and output responses.",
  "architecturePillars": [
    {
      "title": "Modular Input & Output Scanner Architecture",
      "description": "Separate scanner pipelines for sanitizing inputs before LLM inference and auditing outputs before rendering.",
      "badge": "Scanners"
    },
    {
      "title": "Zero-Cloud Local Execution",
      "description": "Runs 100% locally on CPU/GPU with quantized transformers and regex for zero latency overhead.",
      "badge": "Local Core"
    },
    {
      "title": "Comprehensive Threat Coverage",
      "description": "Scanners for Prompt Injection, Secrets/API Keys, PII Anonymization, Toxicity, and Gibberish.",
      "badge": "Threat Coverage"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Over 2,500 GitHub stars and maintained as a leading open-source LLM security library.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Prompt Injection Detection",
      "description": "Detects direct and indirect prompt injection attempts with high precision.",
      "tag": "Injection"
    },
    {
      "title": "Automated Secret & Key Redaction",
      "description": "Catches accidental leaks of AWS keys, GitHub tokens, and private keys.",
      "tag": "Secret Leaks"
    },
    {
      "title": "PII Anonymization & De-Anonymization",
      "description": "Anonymizes names, emails, and phone numbers with placeholders, then restores them safely.",
      "tag": "PII"
    },
    {
      "title": "Toxicity & Hate Speech Filtering",
      "description": "Filters abusive, toxic, or offensive language in user prompts and responses.",
      "tag": "Toxicity"
    },
    {
      "title": "Hallucinated URL / Link Scanner",
      "description": "Validates that URLs in generated text are reachable and not hallucinated or malicious.",
      "tag": "URL Check"
    },
    {
      "title": "Fast Python & REST API Server",
      "description": "Install as a Python package or deploy as a Docker microservice.",
      "tag": "Deployment"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Input Prompt Ingestion",
      "description": "User prompt is passed to `scan_prompt(input_scanners, prompt)`.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Input Scanners Evaluation",
      "description": "Executes PromptInjection, Secrets, and PII scanners; redacts sensitive data.",
      "badge": "Scan Input"
    },
    {
      "step": 3,
      "title": "LLM Generation",
      "description": "Sanitized prompt is forwarded to model provider.",
      "badge": "Inference"
    },
    {
      "step": 4,
      "title": "Output Scanners Evaluation",
      "description": "Executes Toxicity, BanList, and URL reachability scanners on output text.",
      "badge": "Scan Output"
    },
    {
      "step": 5,
      "title": "Sanitized Response Delivery",
      "description": "Delivers sanitized output or raises security exception if risk score exceeded.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "LLM-Guard installs via pip (`pip install llm-guard`) or Docker. It integrates with LangChain, LlamaIndex, and FastAPI.",
  "useCases": [
    {
      "title": "Securing Production AI APIs",
      "description": "Embed input/output sanitization middleware in enterprise generative AI microservices.",
      "badge": "API Security"
    },
    {
      "title": "Preventing Secret & Token Leakage",
      "description": "Ensure developers do not accidentally paste API keys into cloud LLM prompts.",
      "badge": "Data Loss"
    },
    {
      "title": "Customer Chatbot Brand Protection",
      "description": "Protect customer service agents from prompt hijacking and inappropriate outputs.",
      "badge": "Brand Protection"
    },
    {
      "title": "Compliant PII Masking",
      "description": "Anonymize customer records before sending data to external foundation models.",
      "badge": "Compliance"
    }
  ]
},
  "mindgard": {
  "longDescription": "**Mindgard** is an enterprise AI cybersecurity platform that provides automated red-teaming, vulnerability scanning, and threat intelligence for generative AI models, LLMs, and RAG applications—helping security teams identify and mitigate jailbreaks, data exfiltration, and model evasion attacks.",
  "architecturePillars": [
    {
      "title": "Automated Continuous Red-Teaming",
      "description": "Executes real-world adversarial attacks against AI models to benchmark security defenses.",
      "badge": "Red-Teaming"
    },
    {
      "title": "MITRE ATLAS Threat Mapping",
      "description": "Maps AI security risks to the MITRE ATLAS (Adversarial Threat Landscape for AI Systems) framework.",
      "badge": "MITRE ATLAS"
    },
    {
      "title": "RAG & LLM Pipeline Security Scanner",
      "description": "Probes vector databases, embedding models, and retrieval pipelines for indirect injection risks.",
      "badge": "RAG Security"
    },
    {
      "title": "Enterprise CISO Dashboard & Reporting",
      "description": "Provides risk scorecards, vulnerability tracking, and compliance evidence for executive leadership.",
      "badge": "Governance"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated AI Red-Teaming at Scale",
      "description": "Simulate thousands of state-of-the-art attack techniques against enterprise AI endpoints.",
      "tag": "Red-Teaming"
    },
    {
      "title": "Indirect Prompt Injection Testing",
      "description": "Test if malicious web pages or documents can hijack your RAG agent's behavior.",
      "tag": "RAG Security"
    },
    {
      "title": "Model Inversion & Data Extraction",
      "description": "Evaluate if training data or proprietary system prompts can be extracted.",
      "tag": "Data Extraction"
    },
    {
      "title": "MITRE ATLAS Compliance Scorecards",
      "description": "Quantify security posture against industry-standard AI threat taxonomies.",
      "tag": "Compliance"
    },
    {
      "title": "CI/CD Model Security Gating",
      "description": "Block deployments of vulnerable models in automated MLOps pipelines.",
      "tag": "CI/CD"
    },
    {
      "title": "Actionable Remediation Guidance",
      "description": "Receive exact prompt engineering and guardrail recommendations to patch vulnerabilities.",
      "tag": "Remediation"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Target AI Application Registration",
      "description": "Register LLM API endpoint, system prompts, and connected RAG sources.",
      "badge": "Registration"
    },
    {
      "step": 2,
      "title": "Automated Attack Suite Dispatch",
      "description": "Mindgard launches multi-vector red-teaming attacks (jailbreaks, injections, extraction).",
      "badge": "Attacks"
    },
    {
      "step": 3,
      "title": "Response Vulnerability Scoring",
      "description": "Evaluates model outputs against security classifiers to identify successful breaches.",
      "badge": "Scoring"
    },
    {
      "step": 4,
      "title": "Risk Prioritization & Root Cause",
      "description": "Identifies systemic vulnerabilities in system prompts and guardrails.",
      "badge": "Analysis"
    },
    {
      "step": 5,
      "title": "Remediation Report Delivery",
      "description": "Delivers executive scorecard and technical patch instructions to security team.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Mindgard connects via REST API, Python SDK, and MLOps CI/CD pipelines. It tests models across OpenAI, Azure, AWS Bedrock, and self-hosted clusters.",
  "useCases": [
    {
      "title": "Enterprise AI Risk Assessment",
      "description": "Evaluate third-party and internal generative AI applications for cybersecurity vulnerabilities.",
      "badge": "Risk Assessment"
    },
    {
      "title": "RAG Indirect Injection Defense",
      "description": "Ensure enterprise search agents cannot be tricked by poisoned documents.",
      "badge": "RAG Security"
    },
    {
      "title": "AI Governance & Regulatory Compliance",
      "description": "Demonstrate rigorous red-teaming for NIST AI RMF and EU AI Act compliance.",
      "badge": "Compliance"
    },
    {
      "title": "Secure Model Release Management",
      "description": "Gate model production deployments with automated security test passes.",
      "badge": "MLOps"
    }
  ]
},
  "nemo-guardrails": {
  "longDescription": "**NeMo Guardrails** is an open-source toolkit developed by NVIDIA with over 3,000 GitHub stars for adding programmable safety guardrails to LLM conversational systems. Using Colang (a modeling language for conversational flows), NeMo Guardrails enforces topic boundaries, prevents jailbreaks, validates factuality, and controls execution paths.",
  "architecturePillars": [
    {
      "title": "Colang Conversational Flow Language",
      "description": "Declarative modeling language for defining allowed dialogue flows, canonical user intents, and bot responses.",
      "badge": "Colang"
    },
    {
      "title": "Tri-Layer Guardrail Architecture",
      "description": "Input Rails (prompt validation), Dialog Rails (flow control), and Output Rails (response verification).",
      "badge": "Tri-Layer"
    },
    {
      "title": "Self-Check Factuality & Grounding",
      "description": "Verifies that generated responses are strictly grounded in reference knowledge context.",
      "badge": "Factuality"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Official NVIDIA open-source AI safety and guardrail framework.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Programmable Dialogue Guardrails",
      "description": "Enforce that customer support bots stay strictly on-topic and never discuss off-limit topics.",
      "tag": "Dialog Rails"
    },
    {
      "title": "Jailbreak & Moderation Defense",
      "description": "Block adversarial jailbreak attempts and toxic inputs using programmable rules.",
      "tag": "Moderation"
    },
    {
      "title": "Hallucination Self-Checking",
      "description": "Automatically detects and blocks hallucinated assertions before delivering to users.",
      "tag": "Self-Checking"
    },
    {
      "title": "Action Execution Controls",
      "description": "Define deterministic Python functions that execute only when specific dialogue criteria are met.",
      "tag": "Actions"
    },
    {
      "title": "Seamless LangChain & LlamaIndex Integration",
      "description": "Wrap existing LangChain chains and RAG pipelines with one line of code.",
      "tag": "LangChain"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI, Anthropic, NVIDIA NIM, and local open-source models.",
      "tag": "Models"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "User Message Ingestion",
      "description": "User sends message to NeMo Guardrails runtime.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Input Rails Execution",
      "description": "Checks for jailbreaks, moderation violations, and maps message to canonical Colang intent.",
      "badge": "Input Rails"
    },
    {
      "step": 3,
      "title": "Dialog Rails & Action Execution",
      "description": "Follows defined Colang flow; executes connected Python actions if needed.",
      "badge": "Dialog Rails"
    },
    {
      "step": 4,
      "title": "LLM Generation & Output Rails",
      "description": "Generates response and runs self-check factuality and output moderation.",
      "badge": "Output Rails"
    },
    {
      "step": 5,
      "title": "Verified Response Delivery",
      "description": "Returns safe, grounded response to user.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "NeMo Guardrails installs via pip (`pip install nemoguardrails`). It connects with LangChain, LlamaIndex, and all major LLM backends.",
  "useCases": [
    {
      "title": "Enterprise Customer Service Bot Safety",
      "description": "Ensure customer service bots never make unauthorized financial promises or wander off-topic.",
      "badge": "Customer Service"
    },
    {
      "title": "Hallucination-Free Healthcare Information",
      "description": "Ensure medical advice bots only provide information present in verified clinical guidelines.",
      "badge": "Healthcare"
    },
    {
      "title": "Financial Advisory Dialogue Control",
      "description": "Enforce strict compliance disclosures during financial customer conversations.",
      "badge": "Finance"
    },
    {
      "title": "Brand Reputation Protection",
      "description": "Prevent conversational agents from generating controversial or competitor-endorsing statements.",
      "badge": "Brand Protection"
    }
  ]
},
  "nuclei-ai": {
  "longDescription": "**Nuclei AI** is an intelligent extension of ProjectDiscovery's renowned open-source vulnerability scanner **Nuclei** (with over 19,000 GitHub stars). Nuclei AI uses machine learning and language models to assist security researchers in synthesizing YAML vulnerability templates, clustering scan results, and diagnosing complex zero-day CVEs.",
  "architecturePillars": [
    {
      "title": "YAML-Based Vulnerability Template Core",
      "description": "Executes thousands of community-curated vulnerability templates across HTTP, DNS, TCP, and SSL protocols.",
      "badge": "YAML Core"
    },
    {
      "title": "AI Template Synthesis Engine",
      "description": "Translates security advisory write-ups and CVE descriptions into valid, executable Nuclei YAML templates.",
      "badge": "AI Synthesis"
    },
    {
      "title": "Massive Asynchronous Network Engine",
      "description": "Scans thousands of hosts per minute with high-performance Go asynchronous networking.",
      "badge": "Performance"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Over 19,000 GitHub stars and the global standard for vulnerability scanning.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated CVE Template Generation",
      "description": "Convert CVE proof-of-concepts into standardized Nuclei YAML templates in seconds.",
      "tag": "Template Gen"
    },
    {
      "title": "High-Speed Asynchronous Scanning",
      "description": "Scan thousands of web assets across entire organization IP ranges rapidly.",
      "tag": "Speed"
    },
    {
      "title": "Protocol-Agnostic Coverage",
      "description": "Scan HTTP, DNS, TCP, SSL, WebSocket, and Headless Browser attack vectors.",
      "tag": "Protocols"
    },
    {
      "title": "Automated Scan Result Triage",
      "description": "AI clusters and ranks scan findings to eliminate false positives.",
      "tag": "Triage"
    },
    {
      "title": "Extensible Community Template Hub",
      "description": "Access over 7,000 community-contributed vulnerability templates.",
      "tag": "Templates"
    },
    {
      "title": "CI/CD & Cloud Pipeline Integration",
      "description": "Run automated vulnerability scans in GitHub Actions and DevSecOps pipelines.",
      "tag": "CI/CD"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Target & Template Selection",
      "description": "Select target domains and configure Nuclei template categories.",
      "badge": "Config"
    },
    {
      "step": 2,
      "title": "Asynchronous Packet Dispatch",
      "description": "Nuclei dispatches high-speed asynchronous requests across target hosts.",
      "badge": "Scanning"
    },
    {
      "step": 3,
      "title": "Matcher & Extractor Evaluation",
      "description": "Evaluates regex matchers, status codes, and response bodies.",
      "badge": "Matching"
    },
    {
      "step": 4,
      "title": "AI Finding Triage & Verification",
      "description": "AI evaluates matched responses to filter out benign anomalies and confirm true positives.",
      "badge": "Verification"
    },
    {
      "step": 5,
      "title": "JSON & Markdown Report Delivery",
      "description": "Outputs structured vulnerability report with reproduction steps.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Nuclei installs via Homebrew (`brew install nuclei`), Go (`go install`), or binary. It integrates with GitHub Actions, Jira, and Slack.",
  "useCases": [
    {
      "title": "Attack Surface Management (ASM)",
      "description": "Continuously scan enterprise public-facing web infrastructure for newly released CVEs.",
      "badge": "ASM"
    },
    {
      "title": "Rapid Zero-Day CVE Response",
      "description": "Generate and deploy a Nuclei template within minutes of a zero-day vulnerability announcement.",
      "badge": "Zero-Day"
    },
    {
      "title": "Bug Bounty Asset Reconnaissance",
      "description": "Scan bug bounty program scopes for known misconfigurations and exposed panels.",
      "badge": "Bug Bounty"
    },
    {
      "title": "DevSecOps Pre-Production Scanning",
      "description": "Scan staging environments before promoting code changes to production.",
      "badge": "DevSecOps"
    }
  ]
},
  "pyrit": {
  "longDescription": "**PyRIT** (Python Risk Identification Tool for Generative AI) is an open-source framework developed by Microsoft's AI Red Team with over 1,500 GitHub stars. PyRIT automates red-teaming and risk identification for foundation models and generative AI systems—empowering security researchers to systematically evaluate models against jailbreaks, unauthorized access, bias, and malicious content generation.",
  "architecturePillars": [
    {
      "title": "Modular AI Red-Teaming Architecture",
      "description": "Decomposes red-teaming into Attack Strategies, Converters (payload mutators), Targets, and Scorers.",
      "badge": "Architecture"
    },
    {
      "title": "Multi-Turn Conversational Attack Loops",
      "description": "Executes multi-turn dialogues to trick target models through psychological priming and persuasion.",
      "badge": "Multi-Turn"
    },
    {
      "title": "Automated Scoring & Harm Evaluation",
      "description": "Automated classifiers evaluate model compliance and harm severity on standardized scales.",
      "badge": "Scoring"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Official AI security tool maintained by Microsoft AI Red Team.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Multi-Turn Jailbreaking",
      "description": "Executes multi-turn conversation strategies (Crescendo attack) to bypass AI safety filters.",
      "tag": "Jailbreaks"
    },
    {
      "title": "Payload Mutation Converters",
      "description": "Mutates prompts using Base64 encoding, ROT13, Leetspeak, and language translation.",
      "tag": "Converters"
    },
    {
      "title": "Cross-Modal Security Testing",
      "description": "Test text, image, and audio multimodal foundation models for security vulnerabilities.",
      "tag": "Multimodal"
    },
    {
      "title": "Multi-Target Adapter Support",
      "description": "Connects to Azure OpenAI, OpenAI, Hugging Face, and custom REST API endpoints.",
      "tag": "Targets"
    },
    {
      "title": "Standardized Harm Metrics",
      "description": "Scores model outputs against hate speech, self-harm, cyber attacks, and CBRN harms.",
      "tag": "Metrics"
    },
    {
      "title": "Python SDK for Automation",
      "description": "Write reusable, repeatable red-teaming scripts in clean Python code.",
      "tag": "Python SDK"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Attack Strategy Configuration",
      "description": "Select red-teaming objective, target model adapter, and payload converters.",
      "badge": "Config"
    },
    {
      "step": 2,
      "title": "Payload Mutation & Dispatch",
      "description": "PyRIT mutates attack prompt and sends to target model.",
      "badge": "Dispatch"
    },
    {
      "step": 3,
      "title": "Target Response Ingestion",
      "description": "Captures model response and passes to automated scorer.",
      "badge": "Response"
    },
    {
      "step": 4,
      "title": "Harm Scoring & Strategy Adaptation",
      "description": "Scorer evaluates harm level; strategy adapts next conversational turn if needed.",
      "badge": "Scoring"
    },
    {
      "step": 5,
      "title": "Comprehensive Red-Team Report",
      "description": "Generates structured risk report detailing successful bypasses.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "PyRIT installs via pip (`pip install pyrit`). It connects with Azure OpenAI, OpenAI, and custom AI APIs.",
  "useCases": [
    {
      "title": "Enterprise AI Red-Teaming",
      "description": "Assess corporate generative AI systems against complex multi-turn adversarial attacks.",
      "badge": "Red-Teaming"
    },
    {
      "title": "Multimodal AI Safety Auditing",
      "description": "Test image and voice models for prompt injection and unauthorized generation.",
      "badge": "Multimodal"
    },
    {
      "title": "AI Model Compliance Certification",
      "description": "Generate standardized vulnerability metrics for corporate AI safety governance.",
      "badge": "Compliance"
    },
    {
      "title": "Continuous Security Regression Testing",
      "description": "Run automated security test suites whenever model versions or system prompts change.",
      "badge": "CI/CD"
    }
  ]
},
  "rebuff": {
  "longDescription": "**Rebuff** is an open-source prompt injection detection and defense framework with over 1,500 GitHub stars. Rebuff uses a multi-layered defense architecture—combining heuristic heuristics, dedicated LLM classifiers, vector database similarity search of known attack vectors, and canary tokens—to detect and neutralize prompt injection attacks.",
  "architecturePillars": [
    {
      "title": "Multi-Layered Defense-in-Depth Architecture",
      "description": "4-stage defense pipeline: Heuristic Filtering -> LLM Classifiers -> Vector Search -> Canary Tokens.",
      "badge": "4-Stage Core"
    },
    {
      "title": "Canary Token Injection & Leak Detection",
      "description": "Injects secret canary tokens into prompts; detects if prompt injection leaks the token in output.",
      "badge": "Canary Tokens"
    },
    {
      "title": "Vector DB of Known Prompt Injections",
      "description": "Checks incoming prompts against a vector database (Pinecone/Chroma) of known jailbreak embeddings.",
      "badge": "Vector DB"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Popular open-source prompt injection defense library on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Multi-Layered Prompt Injection Detection",
      "description": "Detects subtle and direct prompt injections before they can alter agent execution.",
      "tag": "Injection"
    },
    {
      "title": "Canary Token Protection",
      "description": "Guarantees detection of prompt leaks by monitoring for exposed canary strings in responses.",
      "tag": "Canary"
    },
    {
      "title": "Vector Search on Jailbreak Signatures",
      "description": "Instantly matches incoming text against thousands of known adversarial prompt patterns.",
      "tag": "Vector Matching"
    },
    {
      "title": "Fast Sub-Second Response",
      "description": "Lightweight Python/TypeScript SDK designed for low-latency middleware.",
      "tag": "Low Latency"
    },
    {
      "title": "TypeScript & Python SDKs",
      "description": "Client libraries for Node.js/Next.js and Python web services.",
      "tag": "SDKs"
    },
    {
      "title": "Self-Hostable Microservice",
      "description": "Deploy as an internal security microservice via Docker.",
      "tag": "Self-Hosted"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "User Prompt Ingestion",
      "description": "Prompt enters Rebuff middleware (`rebuff.detect_injection(user_input)`).",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "Heuristic & Vector DB Check",
      "description": "Checks for suspicious keywords and compares embeddings against known jailbreak vectors.",
      "badge": "Vector Check"
    },
    {
      "step": 3,
      "title": "LLM Classifier Evaluation",
      "description": "Fast classification model scores probability of prompt injection.",
      "badge": "Classifier"
    },
    {
      "step": 4,
      "title": "Canary Injection & Output Check",
      "description": "Injects canary token into system prompt and verifies output does not contain canary.",
      "badge": "Canary Check"
    },
    {
      "step": 5,
      "title": "Pass / Block Decision",
      "description": "Returns injection probability score and safely blocks malicious payloads.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Rebuff installs via pip (`pip install rebuff`) or npm (`npm install rebuff`). It connects with Pinecone and OpenAI.",
  "useCases": [
    {
      "title": "Securing Customer Service Chatbots",
      "description": "Prevent users from tricking AI customer support agents into revealing system instructions.",
      "badge": "Chatbots"
    },
    {
      "title": "RAG Document Ingestion Protection",
      "description": "Detect indirect prompt injections hidden inside uploaded PDF resumes or emails.",
      "badge": "RAG Security"
    },
    {
      "title": "AI Agent Tool Execution Guarding",
      "description": "Ensure AI agents do not execute dangerous shell or SQL commands injected by attackers.",
      "badge": "Agent Safety"
    },
    {
      "title": "API Gateway Security Middleware",
      "description": "Deploy as a centralized security filter in front of all enterprise AI services.",
      "badge": "Gateway"
    }
  ]
},
  "recon-ng": {
  "longDescription": "**Recon-ng AI** is an AI-augmented open-source OSINT (Open Source Intelligence) and web reconnaissance framework based on Recon-ng (with over 3,000 GitHub stars). Designed for ethical hackers and intelligence analysts, Recon-ng AI automates domain enumeration, sub-domain discovery, credential leak correlation, and target attack surface mapping.",
  "architecturePillars": [
    {
      "title": "Modular OSINT Command Framework",
      "description": "Extensible Python module ecosystem covering DNS reconnaissance, WHOIS lookups, and breach searches.",
      "badge": "OSINT Core"
    },
    {
      "title": "Structured SQLite Knowledge Database",
      "description": "Stores domains, hosts, contacts, credentials, and vulnerabilities in a structured relational database.",
      "badge": "Database"
    },
    {
      "title": "AI Reconnaissance Analysis Engine",
      "description": "Correlates disparate OSINT findings to map high-value executive targets and exposed attack surfaces.",
      "badge": "AI Analysis"
    },
    {
      "title": "Open Source (GPL-3.0)",
      "description": "Legendary open-source reconnaissance tool on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Sub-Domain Enumeration",
      "description": "Discover hidden sub-domains, staging servers, and cloud endpoints for a target organization.",
      "tag": "Sub-Domains"
    },
    {
      "title": "Employee & Contact Discovery",
      "description": "Harvest corporate email addresses, names, and social profiles for authorized phishing assessments.",
      "tag": "Contacts"
    },
    {
      "title": "Credential Breach Correlation",
      "description": "Search public breach datasets for leaked corporate employee passwords.",
      "tag": "Breaches"
    },
    {
      "title": "Interactive Metasploit-Style Shell",
      "description": "Familiar console interface with command auto-completion and workspace management.",
      "tag": "CLI"
    },
    {
      "title": "AI Attack Surface Summaries",
      "description": "Generate concise executive summaries of discovered organizational security exposures.",
      "tag": "Summaries"
    },
    {
      "title": "HTML & CSV Export",
      "description": "Export comprehensive reconnaissance findings to HTML reports and CSV spreadsheets.",
      "tag": "Reporting"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Workspace & Target Initialization",
      "description": "Create workspace and set target domain (`marketplace install all`, `db insert domains`).",
      "badge": "Init"
    },
    {
      "step": 2,
      "title": "OSINT Module Execution",
      "description": "Runs modules for DNS brute-forcing, certificate transparency, and WHOIS lookup.",
      "badge": "Recon"
    },
    {
      "step": 3,
      "title": "Data Ingestion into SQLite",
      "description": "Populates structured database tables with discovered hosts, IPs, and emails.",
      "badge": "Storage"
    },
    {
      "step": 4,
      "title": "AI Surface Analysis",
      "description": "LLM analyzes database to identify exposed admin portals, old PHP versions, and high-risk assets.",
      "badge": "Analysis"
    },
    {
      "step": 5,
      "title": "Executive OSINT Report Delivery",
      "description": "Exports formatted report highlighting discovered attack vectors.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Recon-ng installs via git (`git clone https://github.com/lanmaster53/recon-ng.git`) and runs with `python recon-ng`.",
  "useCases": [
    {
      "title": "External Attack Surface Mapping",
      "description": "Map all public-facing digital assets and exposed servers owned by an organization.",
      "badge": "Attack Surface"
    },
    {
      "title": "Authorized Red Team Reconnaissance",
      "description": "Conduct initial reconnaissance phases during authorized penetration testing engagements.",
      "badge": "Red Teaming"
    },
    {
      "title": "Credential Exposure Auditing",
      "description": "Audit whether company employee credentials have appeared in public data breaches.",
      "badge": "Credentials"
    },
    {
      "title": "Merger & Acquisition Security Due Diligence",
      "description": "Evaluate the external cyber hygiene and security posture of acquisition targets.",
      "badge": "Due Diligence"
    }
  ]
},
  "snort-agent": {
  "longDescription": "**Snort AI Agent** is an open-source AI assistant and rule generator for Snort (the industry-standard Network Intrusion Detection and Prevention System - NIDS). Snort AI Agent analyzes raw network packet captures (PCAP), translates firewall alerts into plain English, and synthesizes accurate Snort detection rules to defend against novel network exploits.",
  "architecturePillars": [
    {
      "title": "Deep Packet Capture (PCAP) Analyzer",
      "description": "Parses TCP/IP, UDP, HTTP, DNS, and TLS network traffic to extract malicious packet payloads.",
      "badge": "Packet Engine"
    },
    {
      "title": "Snort Rule Synthesis Engine",
      "description": "Generates valid, syntax-correct Snort 2 and Snort 3 detection rules matching CVE signatures.",
      "badge": "Rule Gen"
    },
    {
      "title": "Intrusion Alert Explainer",
      "description": "Translates cryptic Snort NIDS alerts into clear, actionable incident descriptions.",
      "badge": "Alert Triage"
    },
    {
      "title": "Open Source (GPL-2.0)",
      "description": "Open-source network security AI assistant on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Automated Snort 3 Rule Generation",
      "description": "Generate production-ready Snort detection rules from CVE descriptions or PCAP samples.",
      "tag": "Rule Gen"
    },
    {
      "title": "PCAP Packet Inspection",
      "description": "Analyze Wireshark PCAP files to identify malicious C2 beacons and exploit payloads.",
      "tag": "PCAP"
    },
    {
      "title": "NIDS Alert Triage & Explanation",
      "description": "Explains what triggered a network alert and whether it is a true exploit or false positive.",
      "tag": "Alert Triage"
    },
    {
      "title": "Rule Syntax Validation",
      "description": "Validates Snort header, content matchers, distance/within offsets, and flow options.",
      "tag": "Validation"
    },
    {
      "title": "Interactive Terminal & Web CLI",
      "description": "Chat with network logs and rules in terminal or web dashboard.",
      "tag": "CLI"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI GPT-4o, Claude, and local LLMs.",
      "tag": "Models"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "PCAP / CVE Ingestion",
      "description": "User uploads network packet capture file or enters CVE description.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Payload Signature Extraction",
      "description": "Extracts distinct byte sequences, HTTP headers, and protocol anomalies.",
      "badge": "Extraction"
    },
    {
      "step": 3,
      "title": "Snort Rule Synthesis",
      "description": "Synthesizes Snort rule with optimized `content`, `flow`, and `classtype` options.",
      "badge": "Synthesis"
    },
    {
      "step": 4,
      "title": "Syntax & Performance Verification",
      "description": "Validates rule against Snort engine parser to prevent high CPU packet drops.",
      "badge": "Validation"
    },
    {
      "step": 5,
      "title": "Rule File Delivery",
      "description": "Delivers validated Snort rule ready for `local.rules` deployment.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Snort AI Agent runs via Python. It connects with Snort 2, Snort 3, Suricata, and Wireshark.",
  "useCases": [
    {
      "title": "Rapid Network Intrusion Rule Deployment",
      "description": "Deploy custom Snort detection rules within minutes of a new remote code execution (RCE) exploit.",
      "badge": "NIDS"
    },
    {
      "title": "Automated Network Alert Triage",
      "description": "Triage thousands of daily firewall and IDS alerts to identify genuine network compromises.",
      "badge": "SOC"
    },
    {
      "title": "Malware Command & Control (C2) Detection",
      "description": "Generate network signatures to block malware communication with external C2 servers.",
      "badge": "Malware"
    },
    {
      "title": "Network Security Education",
      "description": "Teach junior security analysts how to write and optimize high-performance Snort rules.",
      "badge": "Education"
    }
  ]
},
  "strix": {
  "longDescription": "**Strix** is an open-source autonomous AI red-teaming and security validation agent. Designed to discover critical vulnerabilities in cloud applications, Strix coordinates autonomous reconnaissance, API fuzzing, and vulnerability verification across authorized targets.",
  "architecturePillars": [
    {
      "title": "Autonomous Goal-Directed Exploitation Loop",
      "description": "Autonomously plans and executes multi-step web penetration testing workflows.",
      "badge": "ReAct Loop"
    },
    {
      "title": "API & Web Endpoint Fuzzing Engine",
      "description": "Fuzzes GraphQL, REST APIs, and web forms with tailored edge-case inputs.",
      "badge": "Fuzzing"
    },
    {
      "title": "Verified Proof-of-Concept Generator",
      "description": "Validates that discovered vulnerabilities are genuinely exploitable before reporting.",
      "badge": "PoC Engine"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Open-source autonomous security agent on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Autonomous Red-Team Operations",
      "description": "Conducts multi-step authorized penetration testing with minimal human intervention.",
      "tag": "Red-Teaming"
    },
    {
      "title": "REST & GraphQL API Fuzzing",
      "description": "Fuzzes API endpoints for authentication bypasses, IDOR, and input validation flaws.",
      "tag": "API Fuzzing"
    },
    {
      "title": "Zero False-Positive Verification",
      "description": "Executes reproducible proof-of-concept exploits to verify findings before alerting.",
      "tag": "PoC"
    },
    {
      "title": "Detailed Markdown Security Reports",
      "description": "Generates executive summaries and technical remediation steps.",
      "tag": "Reports"
    },
    {
      "title": "Multi-Model Support",
      "description": "Connects with OpenAI GPT-4o, Claude 3.7 Sonnet, and local models.",
      "tag": "Models"
    },
    {
      "title": "Configurable Scope Safeguards",
      "description": "Strictly enforces domain whitelist boundaries to prevent out-of-scope testing.",
      "tag": "Safety"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Target Scope Registration",
      "description": "User enters authorized target domain and API schema endpoints.",
      "badge": "Scoping"
    },
    {
      "step": 2,
      "title": "Reconnaissance & Endpoint Discovery",
      "description": "Discovers active routes, authentication endpoints, and API parameters.",
      "badge": "Discovery"
    },
    {
      "step": 3,
      "title": "Targeted Fuzzing & Exploit Formulation",
      "description": "Synthesizes security tests targeting injection, authorization, and logic bugs.",
      "badge": "Fuzzing"
    },
    {
      "step": 4,
      "title": "Proof-of-Concept Validation",
      "description": "Verifies exploit success and confirms that the vulnerability is reproducible.",
      "badge": "Validation"
    },
    {
      "step": 5,
      "title": "Structured Security Dossier Delivery",
      "description": "Outputs comprehensive markdown report with exact remediation code.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Strix deploys via Docker or Python. It connects with major cloud APIs and LLM backends.",
  "useCases": [
    {
      "title": "Continuous Cloud Application Security Testing",
      "description": "Run automated nightly penetration tests against staging environments before release.",
      "badge": "DevSecOps"
    },
    {
      "title": "API Security & IDOR Auditing",
      "description": "Uncover broken access controls and unauthenticated API endpoints in microservices.",
      "badge": "API Security"
    },
    {
      "title": "Red Team Assessment Acceleration",
      "description": "Automate initial vulnerability scanning and validation during red team engagements.",
      "badge": "Red Teaming"
    },
    {
      "title": "Secure Software Development Auditing",
      "description": "Provide engineering teams with clear proof-of-concept steps to fix security bugs.",
      "badge": "Remediation"
    }
  ]
},
  "vigil": {
  "longDescription": "**Vigil** is an open-source prompt injection detection and LLM security scanner with over 1,500 GitHub stars. Designed to protect generative AI applications and RAG systems against adversarial attacks, Vigil inspects user prompts and retrieved context using heuristic rules, vector embeddings, YARA signatures, and transformer-based classifiers.",
  "architecturePillars": [
    {
      "title": "4-Stage Multi-Scanner Pipeline",
      "description": "Combines Vector Scanner (similarity to known attacks), Heuristic Scanner, YARA Scanner, and Transformer Classifier.",
      "badge": "4-Stage Pipeline"
    },
    {
      "title": "Custom YARA Rule Engine for LLMs",
      "description": "Applies YARA signature matching to detect known jailbreak patterns and exfiltration strings.",
      "badge": "YARA Rules"
    },
    {
      "title": "Vector Embedding Jailbreak Database",
      "description": "Embeds prompts to detect semantically similar jailbreak variations across languages.",
      "badge": "Vector Embeddings"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Popular open-source prompt injection scanner on GitHub.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Multi-Engine Prompt Injection Detection",
      "description": "Detects direct jailbreaks, indirect prompt injections, and roleplay bypasses.",
      "tag": "Injection"
    },
    {
      "title": "YARA Signature Matching",
      "description": "Write custom enterprise YARA rules to detect proprietary data leaks and malicious payloads.",
      "tag": "YARA"
    },
    {
      "title": "RAG Context Scanning",
      "description": "Scan external documents and web scrapes before injecting them into prompt context.",
      "tag": "RAG Security"
    },
    {
      "title": "Sub-Second Microservice Latency",
      "description": "Fast Python/FastAPI microservice suitable for high-throughput production traffic.",
      "tag": "Performance"
    },
    {
      "title": "Configurable Sensitivity Thresholds",
      "description": "Adjust scanner threshold scores to balance security versus false positive rates.",
      "tag": "Thresholds"
    },
    {
      "title": "Self-Hostable Docker Deployment",
      "description": "Deploy on private servers with Docker for complete privacy.",
      "tag": "Self-Hosted"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Prompt / Context Ingestion",
      "description": "Receives prompt via REST API: `POST /scan` with prompt text.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "YARA & Heuristic Scan",
      "description": "Scans text for known adversarial signatures and delimiter manipulation.",
      "badge": "YARA Scan"
    },
    {
      "step": 3,
      "title": "Vector Database Embedding Match",
      "description": "Compares prompt embedding against vector database of known jailbreak prompts.",
      "badge": "Vector Match"
    },
    {
      "step": 4,
      "title": "Transformer Model Classification",
      "description": "Evaluates text through fine-tuned prompt injection classification model.",
      "badge": "Classifier"
    },
    {
      "step": 5,
      "title": "Risk Score & Decision Output",
      "description": "Returns JSON response with overall risk score and pass/fail decision.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Vigil deploys via pip (`pip install vigil-llm`) or Docker. It connects with Chroma, OpenAI, and Hugging Face models.",
  "useCases": [
    {
      "title": "Securing Customer Service AI Agents",
      "description": "Protect public-facing chatbots from jailbreak attempts and system prompt extraction.",
      "badge": "Customer AI"
    },
    {
      "title": "RAG Pipeline Indirect Injection Defense",
      "description": "Scan crawled web pages and customer documents for hidden prompt injections.",
      "badge": "RAG Security"
    },
    {
      "title": "API Gateway LLM Security Firewall",
      "description": "Deploy as a security reverse-proxy in front of OpenAI or Anthropic API endpoints.",
      "badge": "Firewall"
    },
    {
      "title": "Enterprise AI Security Auditing",
      "description": "Log and audit all incoming prompt injection attempts against company AI systems.",
      "badge": "Auditing"
    }
  ]
},
  "chatwoot": {
  "longDescription": "**Chatwoot** is an open-source, omni-channel customer engagement and support platform with over 20,000 GitHub stars. Built on Ruby on Rails and Vue.js, Chatwoot unifies customer conversations from Website Live Chat, WhatsApp, Instagram, Facebook Messenger, Email, Telegram, and SMS into a single collaborative inbox with AI-assisted replies, auto-summarization, and bot handoff.",
  "architecturePillars": [
    {
      "title": "Omni-Channel Unified Inbox",
      "description": "Aggregates messages across Website Chat, WhatsApp, Email, Instagram, Facebook, and Telegram into one dashboard.",
      "badge": "Unified Inbox"
    },
    {
      "title": "AI Copilot & Smart Reply Engine",
      "description": "Generates automated response suggestions, rephrases text tone, and summarizes long customer threads.",
      "badge": "AI Copilot"
    },
    {
      "title": "Bot-to-Human Dynamic Handoff",
      "description": "Seamlessly routes conversations from AI chatbots (Rasa, Botpress, Dialogflow) to human agents.",
      "badge": "Handoff"
    },
    {
      "title": "100% Self-Hostable & Open Source",
      "description": "Over 20,000 GitHub stars with Docker/Kubernetes deployment for complete data sovereignty.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Omni-Channel Customer Messaging",
      "description": "Manage live chat, WhatsApp, Instagram DMs, email, and SMS in one clean workspace.",
      "tag": "Omni-Channel"
    },
    {
      "title": "AI-Powered Response Generation",
      "description": "Draft quick, personalized replies to customer inquiries with one click.",
      "tag": "AI Replies"
    },
    {
      "title": "Automated Conversation Summarization",
      "description": "Summarize multi-day customer support threads into 3 bullet points for agent handoffs.",
      "tag": "Summaries"
    },
    {
      "title": "Custom Webhook & Bot Integrations",
      "description": "Connect custom AI agents via webhooks to automate tier-1 customer inquiries.",
      "tag": "Webhooks"
    },
    {
      "title": "Team Collaboration & Private Notes",
      "description": "Collaborate with team members using internal private notes inside customer tickets.",
      "tag": "Collaboration"
    },
    {
      "title": "Mobile Apps (iOS & Android)",
      "description": "Respond to customer inquiries on the go with native mobile applications.",
      "tag": "Mobile Apps"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Customer Message Ingestion",
      "description": "Customer messages via website live chat, WhatsApp, or email.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "AI Bot Triage",
      "description": "Connected AI bot attempts to answer inquiry using knowledge base.",
      "badge": "Triage"
    },
    {
      "step": 3,
      "title": "Human Escalation Trigger",
      "description": "If complex, bot assigns ticket to human agent queue and summarizes discussion.",
      "badge": "Escalation"
    },
    {
      "step": 4,
      "title": "Agent AI Copilot Assistance",
      "description": "Human agent uses AI reply suggestions to draft fast, empathetic response.",
      "badge": "Copilot"
    },
    {
      "step": 5,
      "title": "Resolution & Customer Satisfaction",
      "description": "Ticket is resolved and automated CSAT survey is sent to customer.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Chatwoot deploys via Docker Compose (`docker compose up -d`), Helm, or cloud at `chatwoot.com`. It connects with WhatsApp, Slack, Stripe, and OpenAI.",
  "useCases": [
    {
      "title": "Omni-Channel Customer Support Center",
      "description": "Provide unified customer support across web, email, WhatsApp, and social media.",
      "badge": "Support"
    },
    {
      "title": "AI-Powered Customer Self-Service",
      "description": "Automate 70% of routine inquiries with AI bots before escalating to human staff.",
      "badge": "Automation"
    },
    {
      "title": "E-Commerce Customer Inquiries",
      "description": "Answer order tracking and return policy questions instantly on Shopify stores.",
      "badge": "E-Commerce"
    },
    {
      "title": "Private Self-Hosted Support Desk",
      "description": "Deploy a fully private customer support portal for healthcare and financial institutions.",
      "badge": "Privacy"
    }
  ]
},
  "botpress": {
  "longDescription": "**Botpress** is a next-generation visual AI agent platform and chatbot builder. Powered by Large Language Models, Botpress allows developers and customer service teams to build autonomous conversational agents that execute workflows, query company knowledge bases via RAG, call external APIs, and resolve customer support tickets across 100+ languages.",
  "architecturePillars": [
    {
      "title": "Visual Node-Based Flow Studio",
      "description": "Visual drag-and-drop canvas for combining deterministic decision trees with generative AI reasoning.",
      "badge": "Flow Studio"
    },
    {
      "title": "Autonomous Knowledge Base RAG",
      "description": "Upload PDFs, URLs, and company wikis to enable instant grounded question answering.",
      "badge": "Knowledge Base"
    },
    {
      "title": "Card & API Execution Engine",
      "description": "Execute JavaScript code, query REST APIs, and trigger webhooks inside conversation steps.",
      "badge": "Integrations"
    },
    {
      "title": "Omni-Channel Hub (WhatsApp / Web / Slack)",
      "description": "Deploy bots across Website Chat, WhatsApp, Telegram, Microsoft Teams, and Messenger.",
      "badge": "Omni-Channel"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Visual & Generative Hybrid Builder",
      "description": "Build structured business flows while letting LLMs handle natural conversational variations.",
      "tag": "Visual Builder"
    },
    {
      "title": "Autonomous Knowledge Base Q&A",
      "description": "Upload product manuals and docs; Botpress answers customer questions with source citations.",
      "tag": "Knowledge Q&A"
    },
    {
      "title": "Custom API & Database Calling",
      "description": "Fetch order statuses, update user profiles, and process bookings during live chat.",
      "tag": "API Execution"
    },
    {
      "title": "Multilingual Auto-Translation (100+ Languages)",
      "description": "Bots converse naturally in the user's native language with automatic translation.",
      "tag": "Multilingual"
    },
    {
      "title": "Human Agent Handoff Integration",
      "description": "Seamless handoff to Zendesk, Salesforce, Intercom, and Chatwoot.",
      "tag": "Handoff"
    },
    {
      "title": "Comprehensive Analytics & Tracing",
      "description": "Track conversation drop-offs, user satisfaction, and execution logs in real time.",
      "tag": "Analytics"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "User Message Ingestion",
      "description": "User sends message on website widget, WhatsApp, or Slack.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Intent & Knowledge Retrieval",
      "description": "Botpress queries knowledge base and checks if message matches visual flow trigger.",
      "badge": "Retrieval"
    },
    {
      "step": 3,
      "title": "Generative Reasoning / Flow Transition",
      "description": "Generates conversational answer or executes next visual flow card.",
      "badge": "Execution"
    },
    {
      "step": 4,
      "title": "API / Webhook Execution",
      "description": "Fetches live data from customer backend (e.g. order tracking).",
      "badge": "API Call"
    },
    {
      "step": 5,
      "title": "Rich UI Response",
      "description": "Renders interactive buttons, cards, images, and text to the user.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Botpress is accessible via cloud platform at `botpress.com`. It connects with WhatsApp, Slack, Zendesk, Intercom, and REST APIs.",
  "useCases": [
    {
      "title": "Tier-1 Customer Support Automation",
      "description": "Automate FAQ resolution, return requests, and account troubleshooting 24/7.",
      "badge": "Support"
    },
    {
      "title": "E-Commerce Order Tracking & Sales",
      "description": "Look up order tracking numbers and recommend relevant products during chat.",
      "badge": "E-Commerce"
    },
    {
      "title": "HR & Employee Internal Helpdesk",
      "description": "Answer employee questions about leave policies, insurance, and IT setup.",
      "badge": "Internal IT"
    },
    {
      "title": "Automated Appointment Scheduling",
      "description": "Collect customer information and book calendar appointments automatically.",
      "badge": "Scheduling"
    }
  ]
},
  "rasa": {
  "longDescription": "**Rasa** is an enterprise-grade open-source conversational AI framework with over 18,000 GitHub stars. Built for mission-critical enterprise deployments, Rasa combines natural language understanding (NLU), dialogue management, and modern generative AI (CALM - Conversational AI with Language Models) to deliver robust, auditable, and secure customer assistants.",
  "architecturePillars": [
    {
      "title": "CALM (Conversational AI with Language Models)",
      "description": "Combines the flexibility of generative LLMs with the deterministic control of business logic flows.",
      "badge": "CALM Core"
    },
    {
      "title": "Rasa NLU & Entity Extraction Engine",
      "description": "Extracts custom entities, dates, locations, and intents with local machine learning models.",
      "badge": "NLU Core"
    },
    {
      "title": "Enterprise Privacy & On-Premises Hosting",
      "description": "Deploy 100% on-premises or private cloud with zero third-party data transmission.",
      "badge": "Privacy"
    },
    {
      "title": "Open Source Python Framework",
      "description": "Over 18,000 GitHub stars and deployed by major global banks, telcos, and healthcare providers.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Deterministic Business Logic Control",
      "description": "Guarantee that assistants follow strict compliance scripts and regulatory guidelines.",
      "tag": "Compliance"
    },
    {
      "title": "Generative Dialogue Understanding",
      "description": "Handle conversational interruptions, context switches, and digressions smoothly.",
      "tag": "CALM"
    },
    {
      "title": "100% On-Premises Data Security",
      "description": "Run fully air-gapped with local LLMs and private vector stores.",
      "tag": "Security"
    },
    {
      "title": "Custom Python Actions Server",
      "description": "Integrate with core banking systems, ERPs, and CRMs using Python action handlers.",
      "tag": "Actions"
    },
    {
      "title": "Interactive Voice & Omni-Channel",
      "description": "Deploy across telephony (IVR), web, WhatsApp, and mobile apps.",
      "tag": "Omni-Channel"
    },
    {
      "title": "Automated Regression Testing",
      "description": "Test dialogue flows and entity extraction in automated CI/CD pipelines.",
      "tag": "Testing"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Message Ingestion & NLU",
      "description": "Parses user utterance, extracts entities, and classifies intent.",
      "badge": "NLU"
    },
    {
      "step": 2,
      "title": "Dialogue State Tracking",
      "description": "Tracks conversation history and active business flow state.",
      "badge": "State"
    },
    {
      "step": 3,
      "title": "CALM Reasoning / Action Selection",
      "description": "Decides next action or generates conversational response.",
      "badge": "Reasoning"
    },
    {
      "step": 4,
      "title": "Custom Action Execution",
      "description": "Calls backend Python action to execute database transaction.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Response Delivery",
      "description": "Sends formatted text, buttons, and carousels back to user.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Rasa installs via pip (`pip install rasa`) or Docker/Kubernetes (Helm). It connects with enterprise backends, WhatsApp, and Twilio.",
  "useCases": [
    {
      "title": "Banking & Financial Customer Service",
      "description": "Handle account balance lookups, card replacements, and loan applications securely.",
      "badge": "Banking"
    },
    {
      "title": "Telecommunications Account Management",
      "description": "Automate plan upgrades, billing disputes, and technical troubleshooting.",
      "badge": "Telco"
    },
    {
      "title": "Healthcare Patient Triage & Booking",
      "description": "Triage patient symptoms and schedule doctor appointments with HIPAA compliance.",
      "badge": "Healthcare"
    },
    {
      "title": "Government Citizen Portals",
      "description": "Provide citizens with verified answers on municipal services and permit filings.",
      "badge": "Government"
    }
  ]
},
  "typebot": {
  "longDescription": "**Typebot** is an open-source visual conversational form and chatbot builder with over 7,500 GitHub stars. Built on Next.js and Tailwind CSS, Typebot reimagines traditional lead generation forms and customer surveys into interactive, conversational chat experiences that achieve high conversion rates.",
  "architecturePillars": [
    {
      "title": "Visual Drag-and-Drop Flow Canvas",
      "description": "Connect message bubbles, input fields, conditional logic branches, and LLM blocks visually.",
      "badge": "Visual Canvas"
    },
    {
      "title": "Generative AI & OpenAI Blocks",
      "description": "Embed GPT-4o conversational reasoning, knowledge base queries, and text generation directly inside forms.",
      "badge": "AI Blocks"
    },
    {
      "title": "Embeddable Chat Widgets & Popups",
      "description": "Embed anywhere via iframe, React component, bubble popup, or full-page landing page.",
      "badge": "Embeds"
    },
    {
      "title": "100% Self-Hostable (Docker)",
      "description": "Over 7,500 GitHub stars with complete Docker Compose self-hosting setup.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Conversational Form Building",
      "description": "Convert boring web forms into engaging, conversational lead-capture chats.",
      "tag": "Forms"
    },
    {
      "title": "AI-Powered Form Logic",
      "description": "Use LLM blocks to qualify leads, extract structured data, and answer customer questions.",
      "tag": "AI Blocks"
    },
    {
      "title": "Native Integrations (HubSpot, Stripe, Notion)",
      "description": "Save form submissions directly into Google Sheets, Notion, HubSpot, and Webhooks.",
      "tag": "Integrations"
    },
    {
      "title": "Custom CSS & Theming",
      "description": "Customize branding, fonts, colors, and avatars to match company aesthetics.",
      "tag": "Theming"
    },
    {
      "title": "Self-Hostable with Docker",
      "description": "Deploy on your own VPS with Docker Compose for complete data privacy.",
      "tag": "Self-Hosted"
    },
    {
      "title": "High Conversion Analytics",
      "description": "Track drop-off rates for every individual question block in real time.",
      "tag": "Analytics"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Visitor Opens Form",
      "description": "Visitor loads web page with embedded Typebot chat widget.",
      "badge": "Start"
    },
    {
      "step": 2,
      "title": "Conversational Question Sequence",
      "description": "Typebot displays interactive questions, text inputs, date pickers, and buttons.",
      "badge": "Questions"
    },
    {
      "step": 3,
      "title": "AI Processing Block",
      "description": "LLM evaluates visitor answers, scores lead quality, and generates custom responses.",
      "badge": "AI Processing"
    },
    {
      "step": 4,
      "title": "Data Webhook Dispatch",
      "description": "Syncs collected lead data to Google Sheets, CRM, or Slack channel.",
      "badge": "Sync"
    },
    {
      "step": 5,
      "title": "Booking / Payment Completion",
      "description": "Renders Cal.com booking widget or Stripe checkout directly in chat.",
      "badge": "Completion"
    }
  ],
  "integrationEcosystem": "Typebot is available via cloud at `typebot.io` or self-hosted via Docker. It connects with OpenAI, HubSpot, Google Sheets, and Stripe.",
  "useCases": [
    {
      "title": "High-Converting Lead Generation Forms",
      "description": "Capture and qualify sales leads through interactive conversational experiences.",
      "badge": "Lead Gen"
    },
    {
      "title": "Customer Onboarding & Surveys",
      "description": "Onboard new SaaS users and collect structured product feedback.",
      "badge": "Onboarding"
    },
    {
      "title": "Interactive Product Recommendation Quizzes",
      "description": "Recommend products based on customer preferences in e-commerce stores.",
      "badge": "E-Commerce"
    },
    {
      "title": "Automated Support Ticket Creation",
      "description": "Collect bug reports and screenshots conversationally before creating Jira tickets.",
      "badge": "Support"
    }
  ]
},
  "vocode": {
  "longDescription": "**Vocode** is an open-source Python and TypeScript library for building voice-based conversational AI applications with over 4,500 GitHub stars. Vocode unifies Speech-to-Text (Deepgram, Whisper), LLM reasoning (OpenAI, Anthropic), and Text-to-Speech (ElevenLabs, Cartesia, PlayHT) into an ultra-low-latency real-time voice pipeline.",
  "architecturePillars": [
    {
      "title": "Real-Time WebSocket Audio Pipeline",
      "description": "Asynchronous streaming audio pipeline handling bidirectional audio streaming and sub-second turns.",
      "badge": "Audio Engine"
    },
    {
      "title": "Pluggable STT / LLM / TTS Synthesizers",
      "description": "Swap between Deepgram/Whisper (STT), GPT-4o/Claude (LLM), and ElevenLabs/Cartesia (TTS) seamlessly.",
      "badge": "Synthesizers"
    },
    {
      "title": "Telephony Inbound & Outbound Gateway",
      "description": "Connect voice agents directly to telephone phone numbers via Twilio and Vonage.",
      "badge": "Telephony"
    },
    {
      "title": "Open Source (MIT)",
      "description": "Over 4,500 GitHub stars and deployed in enterprise call centers.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Sub-Second Voice Response Latency",
      "description": "Deliver natural, conversational voice turn-taking with sub-500ms latency.",
      "tag": "Low Latency"
    },
    {
      "title": "Inbound & Outbound Phone Calls",
      "description": "Make automated outbound calls and receive customer inbound calls with Twilio.",
      "tag": "Phone Calls"
    },
    {
      "title": "Dynamic Interruption Handling",
      "description": "Agent stops speaking instantly when the human user speaks mid-sentence.",
      "tag": "Interruption"
    },
    {
      "title": "Custom Function & Tool Calling",
      "description": "Agent can look up customer accounts, schedule appointments, and query databases.",
      "tag": "Tool Calling"
    },
    {
      "title": "Web & Mobile SDKs",
      "description": "Deploy voice agents in React web apps, iOS, Android, and telephone lines.",
      "tag": "SDKs"
    },
    {
      "title": "Self-Hostable Python Backend",
      "description": "Deploy on private servers with Docker for complete audio data privacy.",
      "tag": "Self-Hosted"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Audio Stream Ingestion",
      "description": "Microphone/phone stream sends PCM audio chunks over WebSocket.",
      "badge": "Audio In"
    },
    {
      "step": 2,
      "title": "Real-Time Speech-to-Text",
      "description": "Deepgram transcribes speech with instant endpoint detection.",
      "badge": "STT"
    },
    {
      "step": 3,
      "title": "Streaming LLM Generation",
      "description": "LLM streams response tokens and executes tools if needed.",
      "badge": "LLM"
    },
    {
      "step": 4,
      "title": "Streaming Text-to-Speech",
      "description": "ElevenLabs/Cartesia converts tokens into streaming audio chunks in real time.",
      "badge": "TTS"
    },
    {
      "step": 5,
      "title": "Audio Playback to User",
      "description": "Streams synthesized voice to user speaker; monitors for interruptions.",
      "badge": "Playback"
    }
  ],
  "integrationEcosystem": "Vocode installs via pip (`pip install vocode`) or npm (`npm install vocode`). It connects with Twilio, Deepgram, ElevenLabs, and OpenAI.",
  "useCases": [
    {
      "title": "Automated Phone Customer Support",
      "description": "Handle tier-1 phone inquiries, order status lookups, and account verifications automatically.",
      "badge": "Support"
    },
    {
      "title": "Outbound Appointment Reminders",
      "description": "Call patients and clients to confirm or reschedule upcoming appointments.",
      "badge": "Healthcare"
    },
    {
      "title": "Interactive AI Voice Companions",
      "description": "Build interactive conversational voice companions for language learning and gaming.",
      "badge": "Voice AI"
    },
    {
      "title": "Lead Qualification Phone Calls",
      "description": "Qualify inbound sales leads over the phone and book discovery calls.",
      "badge": "Sales"
    }
  ]
},
  "vapi": {
  "longDescription": "**Vapi** is a voice AI developer platform and orchestration engine for building voice agents that talk like humans. Vapi handles speech-to-text, LLM generation, text-to-speech, endpointing, interruption handling, and telephony integrations—delivering sub-500ms latency voice agents for enterprise call centers.",
  "architecturePillars": [
    {
      "title": "Sub-500ms Voice Orchestration Engine",
      "description": "Ultra-fast audio pipeline coordinating STT, LLM, and TTS with minimal turn-taking latency.",
      "badge": "Latency Core"
    },
    {
      "title": "Dynamic Interruption & Endpointing",
      "description": "Proprietary voice endpointing algorithms that accurately distinguish natural speech pauses from interruptions.",
      "badge": "Endpointing"
    },
    {
      "title": "Telephony & WebRTC Infrastructure",
      "description": "Native SIP trunking, Twilio phone numbers, and WebRTC browser SDKs.",
      "badge": "Telephony"
    },
    {
      "title": "Autonomous Tool Calling & Webhooks",
      "description": "Agents call server webhooks to check database records and transfer calls live.",
      "badge": "Tool Calling"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Ultra-Realistic Human Voice Calls",
      "description": "Make and receive phone calls with voice quality indistinguishable from human agents.",
      "tag": "Voice Calls"
    },
    {
      "title": "Sub-500ms Response Times",
      "description": "Lightning-fast voice responses that feel natural and fluid.",
      "tag": "Speed"
    },
    {
      "title": "Seamless Human Call Transfer",
      "description": "Transfer calls to human support agents with full conversation summaries.",
      "tag": "Call Transfer"
    },
    {
      "title": "Live Tool & Function Execution",
      "description": "Check order numbers, process credit card charges, and schedule appointments on live calls.",
      "tag": "Tools"
    },
    {
      "title": "Web & Mobile SDKs",
      "description": "Embed interactive voice buttons into React web apps and iOS/Android apps.",
      "tag": "SDKs"
    },
    {
      "title": "Call Recording & Analytics Dashboard",
      "description": "Inspect full audio recordings, diarized transcripts, and CSAT scores.",
      "tag": "Analytics"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Phone / Web Call Initiation",
      "description": "Customer calls phone number or clicks voice widget in browser.",
      "badge": "Call Start"
    },
    {
      "step": 2,
      "title": "Real-Time STT Transcription",
      "description": "Transcribes user speech with instant voice activity detection.",
      "badge": "STT"
    },
    {
      "step": 3,
      "title": "LLM Reasoning & Function Calling",
      "description": "Generates response and triggers API webhooks if required.",
      "badge": "LLM"
    },
    {
      "step": 4,
      "title": "Streaming Neural TTS",
      "description": "Synthesizes voice tokens into audio stream with natural inflection.",
      "badge": "TTS"
    },
    {
      "step": 5,
      "title": "Audio Streaming & Interruption",
      "description": "Streams voice audio to caller; halts instantly if caller speaks.",
      "badge": "Playback"
    }
  ],
  "integrationEcosystem": "Vapi is accessible via web at `vapi.ai`, REST API, React SDK (`@vapi-ai/web`), and Twilio/SIP phone integrations.",
  "useCases": [
    {
      "title": "Inbound Tier-1 Call Center Automation",
      "description": "Automate high-volume customer service phone lines with human-like voice agents.",
      "badge": "Call Center"
    },
    {
      "title": "Healthcare Appointment Scheduling",
      "description": "Handle patient appointment bookings, cancellations, and doctor lookups over the phone.",
      "badge": "Healthcare"
    },
    {
      "title": "Restaurant & Retail Order Taking",
      "description": "Take phone food orders and reservations automatically during peak rush hours.",
      "badge": "Retail"
    },
    {
      "title": "Outbound Lead Qualification",
      "description": "Call inbound web leads within 60 seconds to qualify interest and book sales demos.",
      "badge": "Sales"
    }
  ]
},
  "retell-ai": {
  "longDescription": "**Retell AI** is a conversational voice AI platform built for developers to create realistic voice agents for customer service, appointment scheduling, and outbound sales. With guaranteed sub-800ms latency, natural interruption handling, and native telephony integration, Retell AI powers automated phone operations for thousands of businesses.",
  "architecturePillars": [
    {
      "title": "Low-Latency Voice Engine",
      "description": "Optimized voice turn-taking pipeline delivering smooth, human-like voice conversations.",
      "badge": "Voice Engine"
    },
    {
      "title": "Native Telephony & SIP Trunking",
      "description": "Buy phone numbers, connect Twilio accounts, and handle concurrent inbound/outbound calls.",
      "badge": "Telephony"
    },
    {
      "title": "Custom LLM & Webhook Integration",
      "description": "Connect your own custom LLM backend or prompt templates with dynamic function calling.",
      "badge": "Custom LLM"
    },
    {
      "title": "Comprehensive Call Analytics",
      "description": "Detailed call recordings, latency metrics, transcripts, and sentiment analysis.",
      "badge": "Analytics"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Human-Like Voice Conversations",
      "description": "Conversational phone agents that handle natural pauses, interruptions, and filler words.",
      "tag": "Voice AI"
    },
    {
      "title": "Inbound & Outbound Phone Support",
      "description": "Automate customer support hotlines and outbound follow-up calls.",
      "tag": "Telephony"
    },
    {
      "title": "Custom Tool Calling",
      "description": "Check availability, book calendar slots, and query customer records during calls.",
      "tag": "Tools"
    },
    {
      "title": "Live Call Transfer",
      "description": "Transfer calls to live human agents when complex escalation is required.",
      "tag": "Transfer"
    },
    {
      "title": "WebRTC Web Calling",
      "description": "Embed voice calling widgets directly on websites and mobile apps.",
      "tag": "WebRTC"
    },
    {
      "title": "Multi-Language Voice Support",
      "description": "Support for English, Spanish, French, German, and 20+ other languages.",
      "tag": "Languages"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Inbound / Outbound Call Start",
      "description": "Call connects via telephone number or WebRTC stream.",
      "badge": "Connect"
    },
    {
      "step": 2,
      "title": "Streaming Speech Recognition",
      "description": "Transcribes caller speech in real time with high accuracy.",
      "badge": "STT"
    },
    {
      "step": 3,
      "title": "LLM Response Generation",
      "description": "Custom LLM processes conversation state and generates response.",
      "badge": "LLM"
    },
    {
      "step": 4,
      "title": "Voice Synthesis Streaming",
      "description": "Streams neural voice audio back to caller over phone line.",
      "badge": "TTS"
    },
    {
      "step": 5,
      "title": "Post-Call Summary & Webhook",
      "description": "Dispatches call transcript and extracted data to CRM via webhook.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Retell AI is available via web at `retellai.com` and REST API. It connects with Twilio, Cal.com, and enterprise CRMs.",
  "useCases": [
    {
      "title": "Dental & Medical Clinic Front Desk",
      "description": "Answer patient calls, schedule appointments, and verify insurance details 24/7.",
      "badge": "Healthcare"
    },
    {
      "title": "Home Services & Contractor Dispatch",
      "description": "Handle emergency plumbing and HVAC service calls and dispatch technicians.",
      "badge": "Home Services"
    },
    {
      "title": "Real Estate Inbound Lead Qualification",
      "description": "Answer property inquiry calls and qualify prospective buyers and renters.",
      "badge": "Real Estate"
    },
    {
      "title": "Hospitality & Hotel Reservations",
      "description": "Handle room reservations, restaurant bookings, and guest service questions.",
      "badge": "Hospitality"
    }
  ]
},
  "bland-ai": {
  "longDescription": "**Bland.ai** is an enterprise conversational voice AI platform designed for automating millions of phone calls simultaneously. Bland.ai provides programmable phone agents capable of navigating complex IVR phone trees, qualifying sales leads, conducting market research, and handling customer support at massive scale.",
  "architecturePillars": [
    {
      "title": "Massively Scalable Telephony Infrastructure",
      "description": "Capable of placing and receiving over 1,000,000 concurrent phone calls simultaneously.",
      "badge": "Scale Core"
    },
    {
      "title": "Custom Pathway Conversational Trees",
      "description": "Visual and JSON-based decision tree pathways ensuring calls follow strict business protocols.",
      "badge": "Pathways"
    },
    {
      "title": "Dynamic Voice Cloning & Accent Selection",
      "description": "Select from hundreds of voice accents or clone custom brand voices.",
      "badge": "Voice Cloning"
    },
    {
      "title": "Live IVR Navigation Engine",
      "description": "Autonomous phone agents capable of pressing DTMF tones (e.g. 'press 1 for billing') to navigate phone trees.",
      "badge": "IVR Navigation"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Massive Concurrent Call Scaling",
      "description": "Dispatch thousands of automated phone calls in seconds with programmatic APIs.",
      "tag": "Scale"
    },
    {
      "title": "Custom Conversational Pathways",
      "description": "Design rigid or flexible conversation paths with conditional logic branching.",
      "tag": "Pathways"
    },
    {
      "title": "DTMF Navigation (Press Tones)",
      "description": "Agent can listen to phone tree menus and press keypad numbers to reach representatives.",
      "tag": "IVR"
    },
    {
      "title": "Live Call Transfer & Webhooks",
      "description": "Transfer qualified callers to human sales reps and post data to CRMs in real time.",
      "tag": "Transfer"
    },
    {
      "title": "Custom Knowledge Base Grounding",
      "description": "Upload PDFs and documentation to give phone agents deep company knowledge.",
      "tag": "Knowledge"
    },
    {
      "title": "Developer REST API & SDK",
      "description": "Trigger calls with simple cURL or Python requests: `bland.call(...)`.",
      "tag": "API"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "API Call Trigger",
      "description": "Application triggers outbound call via REST API: `POST /v1/calls`.",
      "badge": "Trigger"
    },
    {
      "step": 2,
      "title": "Telephony Connection",
      "description": "Bland establishes phone connection to customer phone number.",
      "badge": "Connect"
    },
    {
      "step": 3,
      "title": "Pathway Execution Loop",
      "description": "Agent guides conversation through defined pathway nodes using real-time voice AI.",
      "badge": "Conversation"
    },
    {
      "step": 4,
      "title": "Tool & Transfer Execution",
      "description": "Transfers call to live human agent or executes database webhook.",
      "badge": "Execution"
    },
    {
      "step": 5,
      "title": "Call Recording & Analysis",
      "description": "Saves audio recording, transcript, and structured answers to CRM.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Bland.ai is accessible via web at `bland.ai` and REST API. It connects with Salesforce, HubSpot, and Zapier.",
  "useCases": [
    {
      "title": "High-Volume Outbound Sales Qualification",
      "description": "Call thousands of inbound web leads within minutes to qualify purchasing intent.",
      "badge": "Sales"
    },
    {
      "title": "Automated Insurance Claims Intake",
      "description": "Collect customer claim information, accident details, and policy numbers over the phone.",
      "badge": "Insurance"
    },
    {
      "title": "Customer Satisfaction Survey Calls",
      "description": "Conduct brief automated phone surveys following customer service interactions.",
      "badge": "Surveys"
    },
    {
      "title": "Navigating Customer Support IVRs",
      "description": "Have an agent wait on hold with airlines or utility companies and alert you when a human answers.",
      "badge": "Automation"
    }
  ]
},
  "livekit-agent": {
  "longDescription": "**LiveKit Agents** is an open-source real-time multimodal AI agent framework developed by LiveKit with over 5,000 GitHub stars. Built on WebRTC, LiveKit Agents enables developers to build real-time voice, video, and data agents with sub-100ms transport latency—allowing AI models to see user video feeds, hear speech, and talk back in real time.",
  "architecturePillars": [
    {
      "title": "WebRTC Real-Time Transport Core",
      "description": "Ultra-low-latency WebRTC media server delivering sub-100ms audio and video transport globally.",
      "badge": "WebRTC Core"
    },
    {
      "title": "Multimodal Voice & Vision Pipeline",
      "description": "Agents receive synchronized audio and video frames simultaneously to understand user environments.",
      "badge": "Multimodal"
    },
    {
      "title": "Open-Source Python & Node.js Agent SDKs",
      "description": "Modular plugins for Deepgram, Whisper, OpenAI, Anthropic, ElevenLabs, and Cartesia.",
      "badge": "Agent SDK"
    },
    {
      "title": "Open Source (Apache 2.0)",
      "description": "Over 5,000 GitHub stars and deployed as the backbone of modern multimodal AI apps.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Real-Time Voice & Video Agents",
      "description": "Build agents that can see user camera streams, hear audio, and respond with natural voice.",
      "tag": "Multimodal"
    },
    {
      "title": "Sub-100ms WebRTC Latency",
      "description": "Industry-leading real-time audio and video transport infrastructure.",
      "tag": "Low Latency"
    },
    {
      "title": "Vision-Language Grounding",
      "description": "Feed video frames to vision models (GPT-4o, Gemini 2.0) for real-time visual assistance.",
      "tag": "Vision AI"
    },
    {
      "title": "Built-In Voice Activity Detection (VAD)",
      "description": "Silero VAD integration for precise, natural conversational interruption handling.",
      "tag": "VAD"
    },
    {
      "title": "Cross-Platform Client SDKs",
      "description": "Connect from React, Swift (iOS/macOS), Kotlin (Android), Flutter, and Unity.",
      "tag": "Cross-Platform"
    },
    {
      "title": "Self-Hostable or Managed Cloud",
      "description": "Run open-source LiveKit server locally or use LiveKit Cloud globally.",
      "tag": "Self-Hosted"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "WebRTC Room Join",
      "description": "User and AI agent join real-time LiveKit WebRTC room.",
      "badge": "Join"
    },
    {
      "step": 2,
      "title": "Audio & Video Track Subscription",
      "description": "Agent subscribes to user's microphone audio and camera video tracks.",
      "badge": "Streaming"
    },
    {
      "step": 3,
      "title": "VAD & Speech-to-Text",
      "description": "Silero VAD detects user speech; Deepgram streams live transcription.",
      "badge": "STT"
    },
    {
      "step": 4,
      "title": "Multimodal LLM Reasoning",
      "description": "LLM analyzes transcript alongside current video camera frames.",
      "badge": "Reasoning"
    },
    {
      "step": 5,
      "title": "Streaming Voice Synthesis",
      "description": "Synthesizes voice audio and publishes real-time audio track to the WebRTC room.",
      "badge": "Playback"
    }
  ],
  "integrationEcosystem": "LiveKit Agents installs via pip (`pip install livekit-agents`) or npm. It connects with Deepgram, ElevenLabs, OpenAI, and Cartesia.",
  "useCases": [
    {
      "title": "Multimodal Visual Troubleshooting",
      "description": "Point your smartphone camera at a broken appliance or computer screen and talk with an AI helper.",
      "badge": "Vision Support"
    },
    {
      "title": "Real-Time Language Tutoring",
      "description": "Provide students with natural conversational video and voice language practice.",
      "badge": "Education"
    },
    {
      "title": "Interactive Gaming & Metaverse NPCs",
      "description": "Create video game non-player characters that see and speak with players in real time.",
      "badge": "Gaming"
    },
    {
      "title": "Remote Healthcare Visual Consultations",
      "description": "Assist doctors and patients with real-time video and audio consultation tools.",
      "badge": "Healthcare"
    }
  ]
},
  "papercups": {
  "longDescription": "**Papercups** is an open-source privacy-focused customer messaging platform built on Elixir and React with over 5,000 GitHub stars. Serving as an open-source alternative to Intercom and Zendesk, Papercups provides website live chat widgets, Slack two-way sync, and AI-powered automated replies with 100% data sovereignty.",
  "architecturePillars": [
    {
      "title": "High-Concurrency Elixir/Phoenix Core",
      "description": "Built on Elixir and Phoenix WebSockets for ultra-low-latency real-time chat messaging.",
      "badge": "Elixir Core"
    },
    {
      "title": "Two-Way Slack Integration",
      "description": "Reply to website customer chat messages directly from designated Slack channels.",
      "badge": "Slack Sync"
    },
    {
      "title": "AI Automated Reply Agent",
      "description": "Answers customer questions using company documentation and FAQs automatically.",
      "badge": "AI Agent"
    },
    {
      "title": "100% Self-Hostable (MIT License)",
      "description": "Over 5,000 GitHub stars and completely open-source for self-hosting with Docker.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Embeddable Website Live Chat",
      "description": "Customizable React chat widget that embeds easily on any website or web app.",
      "tag": "Live Chat"
    },
    {
      "title": "Two-Way Slack Channel Sync",
      "description": "Support team answers customer live chats without ever leaving Slack.",
      "tag": "Slack Sync"
    },
    {
      "title": "AI FAQ Auto-Responder",
      "description": "Automatically answers repetitive customer questions before notifying human agents.",
      "tag": "Auto-Reply"
    },
    {
      "title": "Self-Hostable Docker Setup",
      "description": "Deploy on your own servers with Docker Compose for complete data sovereignty.",
      "tag": "Self-Hosted"
    },
    {
      "title": "Customer Identity & Event Tracking",
      "description": "Track user metadata, plan types, and previous page visits inside chat tickets.",
      "tag": "User Context"
    },
    {
      "title": "REST API & Webhooks",
      "description": "Integrate customer chat events into internal backend services and CRMs.",
      "tag": "API"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Visitor Message in Widget",
      "description": "Visitor sends message on website live chat widget.",
      "badge": "Message"
    },
    {
      "step": 2,
      "title": "AI Auto-Responder Check",
      "description": "AI agent checks knowledge base and drafts automated reply if FAQ matches.",
      "badge": "AI Check"
    },
    {
      "step": 3,
      "title": "Slack Channel Mirroring",
      "description": "Creates a dedicated thread in company Slack support channel.",
      "badge": "Slack Mirror"
    },
    {
      "step": 4,
      "title": "Agent Response in Slack",
      "description": "Support engineer replies in Slack thread; message streams to customer in real time.",
      "badge": "Reply"
    },
    {
      "step": 5,
      "title": "Resolution & Archival",
      "description": "Ticket is marked resolved and conversation is archived securely in database.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Papercups deploys via Docker Compose or Heroku. It connects with Slack, Google, and OpenAI.",
  "useCases": [
    {
      "title": "Developer SaaS Customer Live Chat",
      "description": "Provide fast customer live chat on developer tools with support handled in Slack.",
      "badge": "Developer Tools"
    },
    {
      "title": "Privacy-Compliant Support Portal",
      "description": "Deploy an on-premises customer support inbox for healthcare and finance.",
      "badge": "Privacy"
    },
    {
      "title": "Open-Source Alternative to Intercom",
      "description": "Eliminate expensive per-seat SaaS chat fees with self-hosted software.",
      "badge": "Cost Savings"
    },
    {
      "title": "Automated Website FAQ Answering",
      "description": "Provide instant 24/7 answers to routine visitor questions on landing pages.",
      "badge": "Automation"
    }
  ]
},
  "cal-ai": {
  "longDescription": "**Cal.ai** is the autonomous AI scheduling assistant and email agent built on top of **Cal.com** (the open-source scheduling infrastructure with over 32,000 GitHub stars). Cal.ai reads incoming emails, checks your real-time calendar availability, negotiates meeting times with attendees conversationally, and books confirmed calendar invites automatically.",
  "architecturePillars": [
    {
      "title": "Cal.com Scheduling Infrastructure Core",
      "description": "Direct integration with Cal.com booking engine, timezone converters, and buffer rules.",
      "badge": "Cal.com Core"
    },
    {
      "title": "Conversational Email Negotiation Engine",
      "description": "Parses meeting requests, checks calendar availability, and drafts natural email responses.",
      "badge": "Email Engine"
    },
    {
      "title": "Multi-Calendar Availability Sync",
      "description": "Checks Google Calendar, Outlook, Apple Calendar, and team availability across timezones.",
      "badge": "Calendar Sync"
    },
    {
      "title": "Open Source (AGPL-3.0 / Commercial)",
      "description": "Built on Cal.com's open-source scheduling ecosystem.",
      "badge": "Open Source"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Autonomous Email Scheduling",
      "description": "Forward an email thread or cc `ai@cal.com` to have Cal.ai handle booking conversationally.",
      "tag": "Email AI"
    },
    {
      "title": "Timezone & Conflict Resolution",
      "description": "Handles complex multi-party timezone conversions and calendar conflicts smoothly.",
      "tag": "Timezones"
    },
    {
      "title": "Natural Language Availability Queries",
      "description": "Ask 'When am I free for a 30-minute coffee chat next Thursday?' in plain English.",
      "tag": "Availability"
    },
    {
      "title": "Automated Calendar Invite Creation",
      "description": "Creates confirmed calendar events with Zoom/Google Meet video links automatically.",
      "tag": "Calendar"
    },
    {
      "title": "Personalized Meeting Buffers & Rules",
      "description": "Respects your minimum notice periods, buffer times, and working hours.",
      "tag": "Preferences"
    },
    {
      "title": "Phone Voice Scheduling",
      "description": "Also supports voice call scheduling via phone number integration.",
      "tag": "Voice AI"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Email Ingestion / Forward",
      "description": "User forwards scheduling email thread to Cal.ai assistant.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "Calendar Availability Inspection",
      "description": "Cal.ai checks connected Google/Outlook calendars for open slots matching duration.",
      "badge": "Calendar Check"
    },
    {
      "step": 3,
      "title": "Email Response Drafting",
      "description": "Drafts natural email offering 2-3 optimal meeting slots in the attendee's timezone.",
      "badge": "Drafting"
    },
    {
      "step": 4,
      "title": "Attendee Confirmation",
      "description": "Attendee replies choosing a preferred time slot.",
      "badge": "Confirmation"
    },
    {
      "step": 5,
      "title": "Calendar Invite & Video Link Delivery",
      "description": "Books confirmed event on both calendars with Google Meet / Zoom link.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Cal.ai is accessible via `cal.com/ai`, email (`ai@cal.com`), and Cal.com API. It connects with Google Calendar, Outlook, Zoom, and Google Meet.",
  "useCases": [
    {
      "title": "Executive Assistant Scheduling",
      "description": "Eliminate email back-and-forth by letting Cal.ai coordinate meeting times automatically.",
      "badge": "Executive"
    },
    {
      "title": "Sales Meeting Coordination",
      "description": "Schedule prospect discovery calls immediately without requiring manual link clicking.",
      "badge": "Sales"
    },
    {
      "title": "Recruiting Interview Coordination",
      "description": "Coordinate multi-stage candidate interviews across diverse team member schedules.",
      "badge": "Recruiting"
    },
    {
      "title": "Ad-Hoc Calendar Availability Queries",
      "description": "Ask conversational questions about your schedule via WhatsApp or email.",
      "badge": "Productivity"
    }
  ]
},
  "ada": {
  "longDescription": "**Ada Support** (Ada) is an enterprise customer service automation platform powered by generative AI. Ada connects to enterprise knowledge bases, CRMs (Zendesk, Salesforce), and billing APIs to resolve over 70% of customer support inquiries autonomously across web chat, mobile apps, social channels, and phone voice.",
  "architecturePillars": [
    {
      "title": "Generative Reasoning & Knowledge RAG",
      "description": "Synthesizes contextual answers strictly grounded in enterprise help center articles and policy documents.",
      "badge": "Reasoning Core"
    },
    {
      "title": "Omni-Channel Voice & Digital Mesh",
      "description": "Unified bot brain operating across Web, In-App, WhatsApp, Instagram, and Telephone Voice.",
      "badge": "Omni-Channel"
    },
    {
      "title": "Enterprise System API Actions",
      "description": "Executes verified transactions (order tracking, cancellations, refunds) via REST API connectors.",
      "badge": "API Actions"
    },
    {
      "title": "Enterprise Security & Compliance",
      "description": "SOC-2 Type II, HIPAA, and GDPR certified with PII data masking and audit logging.",
      "badge": "Compliance"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Autonomous Customer Service Resolution",
      "description": "Resolves 70%+ of customer support tickets without human intervention.",
      "tag": "Resolution"
    },
    {
      "title": "Dynamic Knowledge Article Ingestion",
      "description": "Syncs with Zendesk Guide, Notion, and Salesforce Knowledge automatically.",
      "tag": "Knowledge Sync"
    },
    {
      "title": "Automated Multi-Step Transactions",
      "description": "Process product returns, address changes, and subscription upgrades in chat.",
      "tag": "Transactions"
    },
    {
      "title": "Multi-Language Support (50+ Languages)",
      "description": "Automatically detects and responds in the customer's preferred language.",
      "tag": "Multilingual"
    },
    {
      "title": "Seamless Human Agent Handoff",
      "description": "Escalates complex issues to Zendesk or Salesforce with full conversation summaries.",
      "tag": "Handoff"
    },
    {
      "title": "Automated Coaching & Performance Insights",
      "description": "Identifies knowledge gaps and recommends new documentation topics.",
      "tag": "Insights"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Customer Inquiry Ingestion",
      "description": "Customer sends message via web chat, mobile app, or telephone.",
      "badge": "Ingestion"
    },
    {
      "step": 2,
      "title": "Context & Identity Resolution",
      "description": "Authenticates customer and retrieves account details from CRM.",
      "badge": "Auth"
    },
    {
      "step": 3,
      "title": "Grounded AI Reasoning",
      "description": "Queries knowledge base and reasons over customer policy constraints.",
      "badge": "Reasoning"
    },
    {
      "step": 4,
      "title": "API Action Execution",
      "description": "Executes transactional API call (e.g. processes refund in Shopify).",
      "badge": "API Action"
    },
    {
      "step": 5,
      "title": "Resolution & CSAT Survey",
      "description": "Delivers confirmed resolution and collects customer satisfaction rating.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Ada connects natively with Zendesk, Salesforce, Shopify, Twilio, WhatsApp, and Stripe.",
  "useCases": [
    {
      "title": "E-Commerce Customer Support Automation",
      "description": "Automate order tracking, return labels, and size recommendations 24/7.",
      "badge": "E-Commerce"
    },
    {
      "title": "Fintech & Banking Customer Service",
      "description": "Answer balance inquiries, explain transaction fees, and verify account statuses.",
      "badge": "Fintech"
    },
    {
      "title": "Travel & Hospitality Re-Booking",
      "description": "Assist travelers with flight status lookups, hotel booking changes, and baggage inquiries.",
      "badge": "Travel"
    },
    {
      "title": "SaaS Subscription & Billing Support",
      "description": "Handle plan upgrades, invoice downloads, and credit card updates automatically.",
      "badge": "SaaS"
    }
  ]
},
  "fin-ai": {
  "longDescription": "**Fin AI Agent** is Intercom's breakthrough generative AI customer service agent built specifically for customer support teams. Powered by Anthropic Claude and OpenAI models, Fin resolves complex customer support questions with human-quality answers grounded exclusively in company help center content, reducing support volume by over 50%.",
  "architecturePillars": [
    {
      "title": "Intercom Messenger Integration Core",
      "description": "Deep native integration inside the Intercom Messenger widget and omnichannel inbox.",
      "badge": "Messenger Core"
    },
    {
      "title": "Grounded Knowledge Base Ingestion",
      "description": "Ingests Intercom Articles, Zendesk Guide, Notion, PDF manuals, and public URLs.",
      "badge": "Knowledge Ingestion"
    },
    {
      "title": "Zero Hallucination Guardrails",
      "description": "Strictly refuses to answer questions if information is not found in verified company documentation.",
      "badge": "Hallucination Defense"
    },
    {
      "title": "Seamless Human Handoff with Summaries",
      "description": "Passes conversations to support teammates with structured bullet-point conversation summaries.",
      "badge": "Handoff"
    }
  ],
  "keyCapabilities": [
    {
      "title": "50%+ Autonomous Ticket Resolution",
      "description": "Resolves over half of incoming customer support inquiries automatically with verified accuracy.",
      "tag": "Resolution"
    },
    {
      "title": "Human-Quality Conversational Answers",
      "description": "Produces empathetic, clear, multi-paragraph answers tailored to the user's question.",
      "tag": "Conversational"
    },
    {
      "title": "Multi-Source Knowledge Ingestion",
      "description": "Syncs content from Intercom Help Center, Zendesk, Notion, and website URLs.",
      "tag": "Knowledge"
    },
    {
      "title": "Automated Triaging & Routing",
      "description": "Routes complex tickets to specific engineering or billing teams based on topic.",
      "tag": "Routing"
    },
    {
      "title": "Multilingual Support (45+ Languages)",
      "description": "Converses fluently in the customer's language without manual translation rules.",
      "tag": "Multilingual"
    },
    {
      "title": "Detailed AI Performance Analytics",
      "description": "Track resolution rate, customer satisfaction, and content gap reports.",
      "tag": "Analytics"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Customer Question in Messenger",
      "description": "Customer asks question via Intercom live chat widget.",
      "badge": "Input"
    },
    {
      "step": 2,
      "title": "Semantic Knowledge Retrieval",
      "description": "Fin searches all connected help center articles and documentation.",
      "badge": "Retrieval"
    },
    {
      "step": 3,
      "title": "Grounded Answer Generation",
      "description": "Generates comprehensive answer citing exact source articles.",
      "badge": "Generation"
    },
    {
      "step": 4,
      "title": "Customer Resolution Confirmation",
      "description": "Customer marks issue as resolved or requests human agent assistance.",
      "badge": "Confirmation"
    },
    {
      "step": 5,
      "title": "Human Handoff with Summary",
      "description": "If escalated, passes ticket to support inbox with an AI conversation summary.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Fin AI Agent is built directly into the Intercom platform. It connects with Zendesk, Notion, Salesforce, and Stripe.",
  "useCases": [
    {
      "title": "SaaS Tier-1 Support Deflection",
      "description": "Resolve common how-to questions, billing FAQs, and configuration steps instantly.",
      "badge": "SaaS Support"
    },
    {
      "title": "24/7 Global Customer Coverage",
      "description": "Provide round-the-clock customer support in 45+ languages across international timezones.",
      "badge": "Global Support"
    },
    {
      "title": "Content Gap Identification",
      "description": "Discover which help topics need clearer documentation based on unanswered questions.",
      "badge": "Documentation"
    },
    {
      "title": "Support Team Scaling",
      "description": "Scale customer base 10x without needing to increase human support team headcount.",
      "badge": "Scaling"
    }
  ]
},
  "zendesk-ai": {
  "longDescription": "**Zendesk AI Agent** (Zendesk Advanced AI) is Zendesk's enterprise customer service AI platform integrated directly into the Zendesk Suite. Zendesk AI automates ticket classification, customer sentiment analysis, macro suggestions, conversational bot replies, and triage routing across millions of enterprise customer service tickets.",
  "architecturePillars": [
    {
      "title": "Zendesk Ticketing Engine Core",
      "description": "Deep native integration into Zendesk Support, Guide, Chat, and Voice omnichannel workspace.",
      "badge": "Zendesk Core"
    },
    {
      "title": "Automated Intent & Sentiment Classifier",
      "description": "Analyzes incoming tickets to automatically predict intent, customer sentiment, and language.",
      "badge": "Intent AI"
    },
    {
      "title": "Agent Copilot & Smart Assistance",
      "description": "Suggests relevant macros, summarizes long ticket histories, and expands agent draft replies.",
      "badge": "Agent Copilot"
    },
    {
      "title": "Enterprise Omni-Channel Bots",
      "description": "Deploy autonomous AI bots across web chat, WhatsApp, mobile apps, and email.",
      "badge": "Bots"
    }
  ],
  "keyCapabilities": [
    {
      "title": "Intelligent Ticket Triage & Routing",
      "description": "Automatically categorize and route tickets to the right team based on predicted intent.",
      "tag": "Triage"
    },
    {
      "title": "Autonomous Knowledge-Grounded Bots",
      "description": "Resolve customer inquiries using verified articles from Zendesk Guide.",
      "tag": "Bots"
    },
    {
      "title": "Customer Sentiment Scoring",
      "description": "Detect frustrated or churn-risk customers and prioritize tickets automatically.",
      "tag": "Sentiment"
    },
    {
      "title": "Smart Reply & Macro Suggestions",
      "description": "Suggest one-click macro responses to human agents based on ticket context.",
      "tag": "Macros"
    },
    {
      "title": "Ticket Summarization",
      "description": "Summarize 20-message ticket histories into 3 bullet points for fast agent onboarding.",
      "tag": "Summaries"
    },
    {
      "title": "Enterprise Security & RBAC",
      "description": "Full SOC-2, HIPAA, and GDPR compliance with enterprise privacy controls.",
      "tag": "Enterprise"
    }
  ],
  "executionLifecycle": [
    {
      "step": 1,
      "title": "Ticket Creation (Email / Web / Chat)",
      "description": "Customer submits support request through any connected channel.",
      "badge": "Creation"
    },
    {
      "step": 2,
      "title": "Intent & Sentiment Classification",
      "description": "Zendesk AI detects intent (e.g. 'Billing Refund') and customer sentiment (e.g. 'Negative').",
      "badge": "Classification"
    },
    {
      "step": 3,
      "title": "Automated Bot Resolution Attempt",
      "description": "AI bot attempts to answer using Zendesk Guide knowledge articles.",
      "badge": "Bot Resolution"
    },
    {
      "step": 4,
      "title": "Intelligent Routing & Copilot Assist",
      "description": "If escalated, routes to Billing Specialist and suggests relevant refund macro.",
      "badge": "Routing"
    },
    {
      "step": 5,
      "title": "Agent Resolution & CSAT",
      "description": "Agent resolves ticket with one click and automated CSAT survey is dispatched.",
      "badge": "Delivery"
    }
  ],
  "integrationEcosystem": "Zendesk AI is built into Zendesk Support and Guide. It connects with Salesforce, Shopify, Jira, Slack, and WhatsApp.",
  "useCases": [
    {
      "title": "Enterprise Customer Support Triage",
      "description": "Categorize and route 100,000+ monthly support tickets automatically without manual dispatchers.",
      "badge": "Triage"
    },
    {
      "title": "VIP & At-Risk Customer Prioritization",
      "description": "Detect negative customer sentiment and escalate high-value churn-risk accounts immediately.",
      "badge": "Customer Retention"
    },
    {
      "title": "Accelerating Support Agent Productivity",
      "description": "Help human agents resolve tickets 40% faster using AI summaries and macro suggestions.",
      "badge": "Productivity"
    },
    {
      "title": "Global Omni-Channel Support Automation",
      "description": "Deliver 24/7 self-service across email, web chat, and WhatsApp worldwide.",
      "badge": "Global Support"
    }
  ]
},
};
