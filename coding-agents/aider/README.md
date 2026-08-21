---
name: Aider
slug: aider
category: Coding
description: AI pair programming in your terminal — edit code with GPT-4 and Claude.
creator: Paul Gauthier
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
  - Anthropic
  - Git
tags:
  - coding
  - pair-programming
  - terminal
  - git
status: active
openSource: true
website: https://aider.chat
github: https://github.com/paul-gauthier/aider
documentation: https://aider.chat/docs
logo: https://aider.chat/assets/logo.svg
featured: true
---

# Aider

> AI pair programming in your terminal — edit code with GPT-4 and Claude.

## Overview

Aider is an AI pair programming tool that lets you edit code in your local git repository by chatting with LLMs. It works directly in your terminal and integrates with git to automatically commit changes with meaningful commit messages. Aider is consistently ranked as one of the top coding agents on SWE-bench.

## Capabilities

- ✅ Edit multiple files simultaneously through conversation
- ✅ Automatic git commits with descriptive messages
- ✅ Works with GPT-4, Claude, Gemini, and local models
- ✅ Understands entire repository context via repo maps
- ✅ Supports voice coding
- ✅ Linting and testing integration

## Architecture

```
Terminal Chat Interface
        ↓
  Aider Core Engine
   ↙     ↓      ↘
Repo Map  LLM API  Git Integration
   ↓       ↓         ↓
File Context  Code Edits  Auto-commit
```

## Workflow

1. **Launch**: Start aider in your git repository
2. **Add Files**: Specify which files to work with
3. **Chat**: Describe changes you want in natural language
4. **Review**: Aider shows proposed edits as diffs
5. **Commit**: Changes are automatically committed to git

## Tech Stack

| Component | Technology |
|-----------|------------|
| Language | Python |
| LLMs | GPT-4, Claude 3, Gemini, Ollama |
| VCS | Git |
| Interface | Terminal / CLI |

## Use Cases

- **Feature Development**: Describe features and have them implemented
- **Bug Fixing**: Explain bugs and get fixes
- **Refactoring**: Request code restructuring
- **Documentation**: Generate docstrings and comments
- **Learning**: Understand codebases through conversation

## Setup

```bash
pip install aider-chat
cd your-repo
aider
```

## Usage

```bash
# Start with specific files
aider src/main.py src/utils.py

# Use a specific model
aider --model claude-3-opus

# Voice mode
aider --voice
```

## Configuration

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `OPENAI_API_KEY` | OpenAI API key | — | Conditional |
| `ANTHROPIC_API_KEY` | Anthropic API key | — | Conditional |
| `--model` | LLM model to use | `gpt-4` | No |
| `--auto-commits` | Auto-commit changes | `true` | No |

## Links

| Resource | Link |
|----------|------|
| 🌐 Website | [aider.chat](https://aider.chat) |
| 📦 GitHub | [paul-gauthier/aider](https://github.com/paul-gauthier/aider) |
| 📚 Documentation | [aider.chat/docs](https://aider.chat/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
