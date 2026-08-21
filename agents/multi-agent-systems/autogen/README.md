---
name: AutoGen
slug: autogen
category: Multi-Agent Systems
description: Microsoft's framework for building multi-agent conversational AI systems.
creator: Microsoft Research
frameworks:
  - Custom Framework
technologies:
  - Python
  - OpenAI
  - Azure
tags:
  - multi-agent
  - conversational
  - microsoft
  - orchestration
status: active
openSource: true
website: https://microsoft.github.io/autogen
github: https://github.com/microsoft/autogen
documentation: https://microsoft.github.io/autogen/docs
featured: false
---

# AutoGen

> Microsoft's framework for building multi-agent conversational AI systems.

## Overview

AutoGen is a framework from Microsoft Research that enables the development of LLM applications using multiple agents that can converse with each other to solve tasks. It supports diverse conversation patterns including fully autonomous, human-in-the-loop, and tool-augmented agent interactions.

## Capabilities

- ✅ Multi-agent conversation framework
- ✅ Customizable agent types (Assistant, User Proxy, Group Chat)
- ✅ Human-in-the-loop patterns
- ✅ Code execution in sandboxed environments
- ✅ Tool use and function calling
- ✅ Group chat with multiple agents

## Architecture

```
User → UserProxyAgent ↔ AssistantAgent
              ↓                ↓
        Code Execution    LLM Reasoning
              ↓                ↓
        GroupChatManager (optional)
         ↙     ↓     ↘
   Agent A  Agent B  Agent C
```

## Tech Stack

| Component | Technology |
|-----------|------------|
| Language | Python |
| LLM | GPT-4, Azure OpenAI, local models |
| Execution | Docker, local sandbox |

## Links

| Resource | Link |
|----------|------|
| 🌐 Website | [microsoft.github.io/autogen](https://microsoft.github.io/autogen) |
| 📦 GitHub | [microsoft/autogen](https://github.com/microsoft/autogen) |
| 📚 Documentation | [AutoGen Docs](https://microsoft.github.io/autogen/docs) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
