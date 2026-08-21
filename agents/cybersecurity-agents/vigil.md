---
name: Vigil
slug: vigil
category: Cybersecurity
description: Open-source prompt injection detection and LLM security scanning framework.
creator: Deadbits
frameworks:
  - Prompt Injection Scanner
technologies:
  - Python
  - YARA
  - Vector Embeddings
  - Transformers
tags:
  - cybersecurity
  - prompt-injection
  - scanner
  - defense
status: active
openSource: true
website: https://github.com/deadbits/vigil-llm
github: https://github.com/deadbits/vigil-llm
documentation: https://github.com/deadbits/vigil-llm#readme
featured: false
---

# Vigil

> Open-source prompt injection detection and LLM security scanning framework.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Cybersecurity |
| **Creator / Org** | Deadbits |
| **Primary Language** | Python |
| **Framework** | Prompt Injection Scanner |
| **Autonomy Tier** | L3 Autonomous |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `vigil` |

## Executive Overview & Architecture

**Vigil** is an open-source prompt injection detection and LLM security scanner with over 1,500 GitHub stars. Designed to protect generative AI applications and RAG systems against adversarial attacks, Vigil inspects user prompts and retrieved context using heuristic rules, vector embeddings, YARA signatures, and transformer-based classifiers.

## Core Architectural Pillars

- **4-Stage Multi-Scanner Pipeline** (`4-Stage Pipeline`): Combines Vector Scanner (similarity to known attacks), Heuristic Scanner, YARA Scanner, and Transformer Classifier.
- **Custom YARA Rule Engine for LLMs** (`YARA Rules`): Applies YARA signature matching to detect known jailbreak patterns and exfiltration strings.
- **Vector Embedding Jailbreak Database** (`Vector Embeddings`): Embeds prompts to detect semantically similar jailbreak variations across languages.
- **Open Source (Apache 2.0)** (`Open Source`): Popular open-source prompt injection scanner on GitHub.

## 5-Stage Execution Lifecycle

1. **Prompt / Context Ingestion** [`Ingestion`]: Receives prompt via REST API: `POST /scan` with prompt text.
2. **YARA & Heuristic Scan** [`YARA Scan`]: Scans text for known adversarial signatures and delimiter manipulation.
3. **Vector Database Embedding Match** [`Vector Match`]: Compares prompt embedding against vector database of known jailbreak prompts.
4. **Transformer Model Classification** [`Classifier`]: Evaluates text through fine-tuned prompt injection classification model.
5. **Risk Score & Decision Output** [`Delivery`]: Returns JSON response with overall risk score and pass/fail decision.

## Key Capabilities

- **Multi-Engine Prompt Injection Detection** (`Injection`): Detects direct jailbreaks, indirect prompt injections, and roleplay bypasses.
- **YARA Signature Matching** (`YARA`): Write custom enterprise YARA rules to detect proprietary data leaks and malicious payloads.
- **RAG Context Scanning** (`RAG Security`): Scan external documents and web scrapes before injecting them into prompt context.
- **Sub-Second Microservice Latency** (`Performance`): Fast Python/FastAPI microservice suitable for high-throughput production traffic.
- **Configurable Sensitivity Thresholds** (`Thresholds`): Adjust scanner threshold scores to balance security versus false positive rates.
- **Self-Hostable Docker Deployment** (`Self-Hosted`): Deploy on private servers with Docker for complete privacy.

## Integration & Deployment Topology

Vigil deploys via pip (`pip install vigil-llm`) or Docker. It connects with Chroma, OpenAI, and Hugging Face models.

## Production Use Cases

- **Securing Customer Service AI Agents** (`Customer AI`): Protect public-facing chatbots from jailbreak attempts and system prompt extraction.
- **RAG Pipeline Indirect Injection Defense** (`RAG Security`): Scan crawled web pages and customer documents for hidden prompt injections.
- **API Gateway LLM Security Firewall** (`Firewall`): Deploy as a security reverse-proxy in front of OpenAI or Anthropic API endpoints.
- **Enterprise AI Security Auditing** (`Auditing`): Log and audit all incoming prompt injection attempts against company AI systems.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/deadbits/vigil-llm](https://github.com/deadbits/vigil-llm) |
| 📦 GitHub | [https://github.com/deadbits/vigil-llm](https://github.com/deadbits/vigil-llm) |
| 📚 Documentation | [https://github.com/deadbits/vigil-llm#readme](https://github.com/deadbits/vigil-llm#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
