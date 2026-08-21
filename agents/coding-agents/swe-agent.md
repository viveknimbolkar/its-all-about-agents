---
name: SWE-Agent
slug: swe-agent
category: Coding
description: Autonomous software engineering agent that can resolve real GitHub issues by editing codebases.
creator: Princeton NLP Group
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
  - Docker
tags:
  - coding
  - software-engineering
  - github-issues
  - autonomous
status: active
openSource: true
website: https://swe-agent.com
github: https://github.com/princeton-nlp/SWE-agent
documentation: https://swe-agent.com/docs
featured: true
---

# SWE-Agent

> Autonomous software engineering agent that can resolve real GitHub issues by editing codebases.

## Overview

SWE-Agent is developed by the Princeton NLP Group. It turns LLMs (like GPT-4) into software engineering agents that can fix bugs and implement features in real GitHub repositories. SWE-Agent achieves state-of-the-art performance on the SWE-bench benchmark, resolving real-world GitHub issues autonomously.

The agent operates by interfacing with a specially designed Agent-Computer Interface (ACI) that provides efficient commands for code navigation, editing, and testing.

## Capabilities

- ✅ Resolve real GitHub issues autonomously
- ✅ Navigate and understand large codebases
- ✅ Edit files with precise code modifications
- ✅ Run tests and validate fixes
- ✅ Work with multiple programming languages
- ✅ Reproduce bugs from issue descriptions

## Architecture

```
GitHub Issue → SWE-Agent Controller → LLM (GPT-4)
                     ↓
              Agent-Computer Interface (ACI)
                     ↓
         File Navigation │ Code Editing │ Test Execution
                     ↓
              Docker Sandbox Environment
                     ↓
              Git Patch / Pull Request
```

## Workflow

1. **Issue Analysis**: Reads and understands the GitHub issue description
2. **Repository Exploration**: Navigates the codebase to locate relevant files
3. **Bug Reproduction**: Attempts to reproduce the described issue
4. **Code Modification**: Edits source files to implement a fix
5. **Testing**: Runs existing tests to validate the fix
6. **Patch Generation**: Creates a git patch with the changes

## Tech Stack

| Component | Technology |
|-----------|------------|
| Language | Python |
| LLM | GPT-4, Claude |
| Interface | Agent-Computer Interface (ACI) |
| Sandbox | Docker |
| Benchmark | SWE-bench |

## Use Cases

- **Bug Fixing**: Automatically resolve bug reports in GitHub repositories
- **Feature Implementation**: Implement small features from issue descriptions
- **Code Maintenance**: Apply routine code improvements and refactors
- **CI/CD Integration**: Automate issue resolution in development pipelines

## Setup

### Prerequisites

- Python 3.10+
- Docker
- OpenAI API key

### Installation

```bash
git clone https://github.com/princeton-nlp/SWE-agent.git
cd SWE-agent
pip install -e .
```

## Usage

```bash
python run.py \
  --model_name gpt-4 \
  --data_path path/to/issue.json \
  --repo_path path/to/repo
```

## Configuration

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `OPENAI_API_KEY` | OpenAI API key | — | Yes |
| `--model_name` | LLM model | `gpt-4` | No |
| `--per_instance_cost_limit` | Max cost per issue | `2.00` | No |

## Links

| Resource | Link |
|----------|------|
| 🌐 Website | [swe-agent.com](https://swe-agent.com) |
| 📦 GitHub | [princeton-nlp/SWE-agent](https://github.com/princeton-nlp/SWE-agent) |
| 📚 Documentation | [swe-agent.com/docs](https://swe-agent.com/docs) |
| 📄 Paper | [SWE-agent Paper](https://arxiv.org/abs/2405.15793) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
