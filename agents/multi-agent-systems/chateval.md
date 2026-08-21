---
name: ChatEval
slug: chateval
category: Multi Agent Systems
description: Multi-agent referee framework that simulates autonomous multi-agent debates to evaluate LLM outputs.
creator: Fudan University & NYU
frameworks:
  - Multi-Agent Evaluation Referee System
technologies:
  - Python
  - Debate Dynamics
  - LLM Eval
tags:
  - multi-agent
  - evaluation
  - debate
  - referee
  - research
status: active
openSource: true
website: https://github.com/OpenBMB/ChatEval
github: https://github.com/OpenBMB/ChatEval
documentation: https://chateval.org
featured: false
---

# ChatEval

> Multi-agent referee framework that simulates autonomous multi-agent debates to evaluate LLM outputs.

## Overview

ChatEval is an open-source multi-agent evaluation framework developed by researchers at Fudan University, NYU, and OpenBMB. Instead of relying on a single LLM-as-a-judge (which is vulnerable to position bias and verbosity bias), ChatEval deploys a diverse panel of agent referees that debate and deliberate to produce fair, multi-faceted evaluations.

## Capabilities

- ✅ Multi-agent debate and consensus deliberation protocols
- ✅ Multiple debate strategies (Simultaneous, Round-Robin, Hierarchical)
- ✅ Calibrated persona roles mitigating positional and verbosity biases
- ✅ Benchmark-tested on text generation, summarization, and translation
- ✅ Detailed transcript logs showing agent referee arguments and score votes

## Use Cases

- **Objective LLM Benchmark Evaluation**: Evaluate model responses with higher human agreement than single-prompt judges.
- **Content Quality Scoring**: Audit marketing copy, legal summaries, and translations using multi-perspective referee panels.
- **Model Alignment & Safety Assessment**: Deliberate on edge-case safety prompts through multi-agent critique.
