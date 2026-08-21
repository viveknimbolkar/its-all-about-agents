---
name: AutoCodeRover
slug: autocode-rover
category: Coding
description: Autonomous program improvement and SWE-bench resolving agent developed by NUS researchers.
creator: National University of Singapore (NUS)
frameworks:
  - AST-Driven Autonomous Debugger
technologies:
  - Python
  - Tree-Sitter
  - Abstract Syntax Trees
  - PyTest
tags:
  - coding
  - swe-bench
  - research
  - debugging
  - open-source
status: active
openSource: true
website: https://autocoderover.dev
github: https://github.com/nus-apr/auto-code-rover
documentation: https://github.com/nus-apr/auto-code-rover#readme
featured: false
---

# AutoCodeRover

> Autonomous program improvement and SWE-bench resolving agent developed by NUS researchers.

## Overview

AutoCodeRover is an open-source autonomous program improvement and automated bug fixing agent created by researchers at the National University of Singapore. By combining AST-level program representations with iterative test execution, AutoCodeRover searches code structures systematically, localizes faults, and generates verified bug fixes.

## Capabilities

- ✅ AST-level sub-structure search (classes, methods, caller hierarchies)
- ✅ Autonomous fault localization and spectrum-based reasoning
- ✅ Test-driven patch synthesis and validation loop
- ✅ High SWE-bench benchmark efficiency with lower token consumption
- ✅ Integration with standard open-source Python repositories

## Use Cases

- **Autonomous Bug Localization & Repair**: Pinpoint buggy methods and apply verified repairs automatically.
- **Academic Benchmark Research**: Evaluate state-of-the-art SWE-bench agentic problem solving.
- **Automated Regression Test Suite Healing**: Patch regressions introduced during dependency upgrades.
