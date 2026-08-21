---
name: Continue
slug: continue
category: Coding
description: Open-source AI code assistant for VS Code and JetBrains IDEs.
creator: Continue Dev
frameworks:
  - Custom Framework
technologies:
  - TypeScript
  - Python
  - VS Code API
  - JetBrains Plugin API
tags:
  - coding
  - ide
  - code-completion
  - vscode
  - jetbrains
status: active
openSource: true
website: https://continue.dev
github: https://github.com/continuedev/continue
documentation: https://docs.continue.dev
featured: false
---

# Continue

> Open-source AI code assistant for VS Code and JetBrains IDEs.

## Overview

Continue is an open-source AI code assistant that brings the power of LLMs directly into your IDE. It supports VS Code and JetBrains IDEs, works with any LLM (commercial or local), and provides features like chat, autocomplete, and inline editing without leaving your editor.

## Capabilities

- ✅ Chat with your codebase in the IDE sidebar
- ✅ Tab autocomplete with any model
- ✅ Inline code editing with natural language
- ✅ Context-aware with codebase indexing
- ✅ Works with 20+ LLM providers
- ✅ Custom slash commands and context providers

## Architecture

```
IDE Extension (VS Code / JetBrains)
        ↓
  Continue Core
   ↙     ↓      ↘
Indexing  LLM Router  Context Providers
   ↓        ↓            ↓
Codebase  Multiple    Files, Docs,
Embeddings  LLMs      Terminal, Web
```

## Workflow

1. **Install**: Add Continue extension to VS Code or JetBrains
2. **Configure**: Connect to your preferred LLM provider
3. **Chat**: Use sidebar chat for questions about your code
4. **Edit**: Select code and use inline editing
5. **Complete**: Get AI-powered tab completions as you type

## Tech Stack

| Component | Technology |
|-----------|------------|
| Extension | TypeScript |
| Core | TypeScript, Python |
| LLMs | OpenAI, Anthropic, Ollama, and 20+ providers |
| IDEs | VS Code, JetBrains |

## Use Cases

- **Code Understanding**: Ask questions about unfamiliar codebases
- **Code Generation**: Generate functions and classes from descriptions
- **Refactoring**: Refactor code with natural language instructions
- **Debugging**: Get help understanding and fixing errors
- **Documentation**: Generate comments and documentation

## Setup

### VS Code

Install from the VS Code Marketplace or search for "Continue" in extensions.

### JetBrains

Install from the JetBrains Marketplace.

## Configuration

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `model` | LLM model for chat | — | Yes |
| `tabAutocompleteModel` | Model for autocomplete | — | No |
| `contextProviders` | Custom context sources | Default set | No |

## Links

| Resource | Link |
|----------|------|
| 🌐 Website | [continue.dev](https://continue.dev) |
| 📦 GitHub | [continuedev/continue](https://github.com/continuedev/continue) |
| 📚 Documentation | [docs.continue.dev](https://docs.continue.dev) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
