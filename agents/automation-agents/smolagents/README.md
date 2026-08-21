---
name: Smolagents
slug: smolagents
category: Automation
description: Minimalist, code-first Python agent library by Hugging Face executing actions as Python code.
creator: Hugging Face
frameworks:
  - CodeAgent Architecture
technologies:
  - Python
  - Hugging Face Transformers
  - Hugging Face Hub
  - Code Execution
tags:
  - automation
  - huggingface
  - python
  - code-agents
  - lightweight
status: active
openSource: true
website: https://huggingface.co/docs/smolagents
github: https://github.com/huggingface/smolagents
documentation: https://huggingface.co/docs/smolagents
featured: true
---

# Smolagents

> Minimalist, code-first Python agent library by Hugging Face executing actions as Python code.

## Overview

Smolagents is a lightweight, opinionated Python library created by Hugging Face for building powerful AI agents with minimal lines of code. Unlike traditional JSON-based tool-calling frameworks, Smolagents pioneers **CodeAgents**—where LLMs write clean Python code snippets to call tools and manipulate data directly, yielding higher accuracy and expressiveness.

## Capabilities

- ✅ Code-centric execution (agents write executable Python snippets)
- ✅ Seamless integration with Hugging Face Hub, Transformers, and LiteLLM
- ✅ Sandboxed Python interpreter with fine-grained security policies
- ✅ Native multimodal support (text, images, audio, video tools)
- ✅ Ultra-lightweight footprint (~1,000 lines of core code)

## Use Cases

- **Data Processing & Analytics**: Run complex multi-step data pipelines writing ad-hoc Python loops.
- **Multimodal AI Workflows**: Chain vision and audio models on the Hugging Face Hub.
- **Embedded Lightweight Agents**: Add autonomous capabilities to microservices without heavy dependencies.
