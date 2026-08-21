# AI Agent Standard Operating Procedures

This document defines standard procedures, patterns, and best practices for AI agents cataloged in this repository.

## Table of Contents

- [Agent Lifecycle](#agent-lifecycle)
- [Agent Classification](#agent-classification)
- [Architecture Patterns](#architecture-patterns)
- [Evaluation Framework](#evaluation-framework)
- [Safety & Alignment](#safety--alignment)
- [Deployment Patterns](#deployment-patterns)
- [Observability & Logging](#observability--logging)
- [Human-in-the-Loop](#human-in-the-loop)
- [Inter-Agent Communication](#inter-agent-communication)
- [Documentation Standards](#documentation-standards)
- [Testing Standards](#testing-standards)
- [Version Management](#version-management)

---

## Agent Lifecycle

Every agent follows a standard lifecycle:

```
Design → Build → Test → Deploy → Monitor → Iterate
```

### 1. Design Phase
- Define the agent's purpose and scope
- Identify input/output interfaces
- Choose the appropriate architecture pattern
- Define success criteria and evaluation metrics
- Identify safety constraints and guardrails

### 2. Build Phase
- Implement core reasoning/planning logic
- Integrate tools and APIs
- Implement memory/state management
- Add error handling and fallback behaviors
- Write configuration management

### 3. Test Phase
- Unit tests for individual components
- Integration tests for tool interactions
- End-to-end evaluation on benchmark tasks
- Adversarial testing for safety
- Performance benchmarking

### 4. Deploy Phase
- Package and containerize
- Set up monitoring and alerting
- Configure rate limiting and resource bounds
- Deploy to staging, then production
- Document deployment procedures

### 5. Monitor Phase
- Track task completion rates
- Monitor token usage and costs
- Log errors and failures
- Track user satisfaction metrics
- Monitor for drift and degradation

### 6. Iterate Phase
- Analyze monitoring data
- Identify improvement areas
- Update prompts, tools, or architecture
- Re-evaluate against benchmarks
- Release new versions

---

## Agent Classification

### By Autonomy Level

| Level | Name | Description | Human Involvement |
|-------|------|-------------|-------------------|
| L0 | Tool | Single-purpose function | Full control |
| L1 | Assistant | Responds to queries | Per-request |
| L2 | Agent | Plans and executes tasks | Approval-based |
| L3 | Autonomous Agent | Self-directed task completion | Oversight only |
| L4 | Multi-Agent | Coordinates with other agents | Strategic oversight |

### By Architecture

| Type | Description | Example |
|------|-------------|---------|
| ReAct | Reason + Act loop | ChatGPT with tools |
| Plan-and-Execute | Plan then execute steps | BabyAGI |
| Tree of Thought | Explore multiple reasoning paths | ToT prompting |
| Multi-Agent | Multiple specialized agents | CrewAI, MetaGPT |
| Workflow | DAG-based orchestration | LangGraph |
| Reflexion | Self-reflection and correction | Reflexion |

### By Domain

- **Coding**: Code generation, review, debugging, testing
- **Research**: Information gathering, synthesis, analysis
- **DevOps**: Infrastructure, deployment, monitoring
- **Data**: Analysis, transformation, visualization
- **Creative**: Content generation, design, media
- **Business**: Sales, marketing, customer support

---

## Architecture Patterns

### Pattern 1: ReAct (Reasoning + Acting)

```
Observe → Think → Act → Observe → ...
```

Best for: Simple tool-using agents with single-step reasoning.

### Pattern 2: Plan-and-Execute

```
Receive Task → Generate Plan → Execute Step 1 → ... → Execute Step N → Return Result
```

Best for: Multi-step tasks with clear decomposition.

### Pattern 3: Multi-Agent Orchestration

```
Orchestrator → Assign to Agent A → Assign to Agent B → Merge Results
```

Best for: Complex tasks requiring diverse expertise.

### Pattern 4: Hierarchical Agents

```
Manager Agent → Supervisor Agents → Worker Agents
```

Best for: Large-scale tasks with many subtasks.

### Pattern 5: Reflexion Loop

```
Act → Evaluate → Reflect → Improve → Act → ...
```

Best for: Tasks where self-improvement yields better results.

---

## Evaluation Framework

### Metrics

| Metric | Description | How to Measure |
|--------|-------------|----------------|
| Task Completion Rate | % of tasks successfully completed | Pass/fail on benchmark suite |
| Accuracy | Correctness of outputs | Human evaluation or automated checks |
| Efficiency | Steps/tokens to complete task | Count reasoning steps and token usage |
| Latency | Time to complete task | Wall-clock time measurement |
| Cost | Resource consumption | Token costs + API costs |
| Safety | Adherence to safety constraints | Adversarial evaluation |
| User Satisfaction | User-perceived quality | Surveys and feedback |

### Benchmarking

1. Define a benchmark suite of representative tasks
2. Run the agent on each task with consistent settings
3. Record all metrics
4. Compare against baselines (previous versions, other agents)
5. Document results and publish

### Evaluation Checklist

- [ ] Does the agent complete its intended task?
- [ ] Are outputs accurate and relevant?
- [ ] Does the agent handle edge cases?
- [ ] Does the agent fail gracefully?
- [ ] Is the agent cost-efficient?
- [ ] Does the agent respect safety constraints?

---

## Safety & Alignment

### Guardrails

1. **Input Validation**: Validate and sanitize all inputs
2. **Output Filtering**: Check outputs for harmful content
3. **Action Boundaries**: Restrict available tools and permissions
4. **Resource Limits**: Set token, time, and cost budgets
5. **Scope Limits**: Prevent scope creep beyond intended tasks

### Principles

1. **Transparency**: Log all decisions and actions
2. **Controllability**: Allow human override at any point
3. **Predictability**: Behave consistently and document edge cases
4. **Reversibility**: Prefer reversible actions; confirm destructive ones
5. **Minimal Authority**: Request only necessary permissions

### Red Lines

- Never execute destructive actions without confirmation
- Never access resources beyond declared scope
- Never bypass safety filters or guardrails
- Never impersonate humans or misrepresent capabilities
- Never persist sensitive data without encryption

---

## Deployment Patterns

### Pattern 1: Serverless Function
- Deploy agent as a cloud function
- Best for: Low-traffic, event-driven agents
- Tools: AWS Lambda, Google Cloud Functions, Vercel

### Pattern 2: Container Service
- Deploy agent as a containerized service
- Best for: Persistent agents with state
- Tools: Docker, Kubernetes, ECS

### Pattern 3: Queue-Based Worker
- Agent processes tasks from a message queue
- Best for: Batch processing, async workflows
- Tools: Redis, RabbitMQ, SQS

### Pattern 4: Embedded Agent
- Agent runs within an existing application
- Best for: IDE extensions, browser plugins
- Tools: VS Code extensions, Chrome extensions

### Environment Configuration

```yaml
# Standard agent configuration
agent:
  name: agent-name
  version: 1.0.0
  
  # LLM Configuration
  model:
    provider: openai | anthropic | google
    name: gpt-4 | claude-3 | gemini-pro
    temperature: 0.0 - 1.0
    max_tokens: 4096
  
  # Tool Configuration
  tools:
    - name: tool-name
      enabled: true
      config: {}
  
  # Safety Configuration
  safety:
    max_iterations: 10
    max_tokens_per_run: 100000
    timeout_seconds: 300
    require_confirmation: [destructive_actions]
  
  # Observability
  logging:
    level: info | debug
    destination: stdout | file | service
  
  tracing:
    enabled: true
    provider: langsmith | phoenix | custom
```

---

## Observability & Logging

### What to Log

| Event | Fields | Priority |
|-------|--------|----------|
| Task received | task_id, input, timestamp | Required |
| Planning step | plan, reasoning | Required |
| Tool call | tool_name, input, output, latency | Required |
| LLM call | model, prompt_tokens, completion_tokens, latency | Required |
| Error | error_type, message, stack_trace | Required |
| Task completed | task_id, output, total_tokens, total_time | Required |
| Decision point | options, chosen, reasoning | Recommended |
| Memory access | operation, key, value_summary | Recommended |

### Structured Log Format

```json
{
  "timestamp": "2024-01-01T00:00:00Z",
  "level": "info",
  "agent": "agent-name",
  "task_id": "uuid",
  "event": "tool_call",
  "data": {
    "tool": "search",
    "input": "query",
    "output_summary": "3 results",
    "latency_ms": 450
  }
}
```

### Tracing

Use distributed tracing to track agent execution:
- Each task gets a unique trace ID
- Each step (LLM call, tool call) is a span
- Track parent-child relationships between spans
- Record token counts and costs per span

### Recommended Tools

- **LangSmith** — LangChain's tracing platform
- **Phoenix (Arize)** — Open-source LLM observability
- **Weights & Biases** — Experiment tracking
- **OpenTelemetry** — Standard tracing protocol

---

## Human-in-the-Loop

### Approval Patterns

| Pattern | When to Use | Implementation |
|---------|-------------|----------------|
| Pre-approval | Before any action | Show plan, wait for approval |
| Threshold-based | When confidence < threshold | Auto-execute if confident, ask if uncertain |
| Post-review | After completion | Execute then present results for review |
| Escalation | On failure or edge case | Try auto, escalate to human on failure |

### Implementation Guidelines

1. **Clear Communication**: Always explain what you're about to do and why
2. **Easy Override**: Provide simple ways to modify, approve, or reject
3. **Context Preservation**: When escalating, include full context
4. **Graceful Degradation**: If human is unavailable, take safe default action
5. **Learning**: Record human corrections for future improvement

---

## Inter-Agent Communication

### Message Protocol

```json
{
  "from": "agent-a",
  "to": "agent-b",
  "type": "request | response | notification",
  "task_id": "uuid",
  "payload": {
    "action": "analyze",
    "data": {}
  },
  "metadata": {
    "timestamp": "2024-01-01T00:00:00Z",
    "priority": "normal | high | urgent",
    "reply_to": "message-id"
  }
}
```

### Coordination Patterns

1. **Pipeline**: A → B → C (sequential processing)
2. **Fan-out/Fan-in**: A → [B, C, D] → E (parallel processing)
3. **Supervisor**: Manager assigns tasks to workers
4. **Debate**: Multiple agents argue, judge decides
5. **Consensus**: Agents vote on best approach

---

## Documentation Standards

Every agent in this catalog should document:

1. **Overview**: What the agent does (1-2 paragraphs)
2. **Capabilities**: Bullet list of what it can do
3. **Architecture**: How it's built (diagram preferred)
4. **Workflow**: Step-by-step execution flow
5. **Tech Stack**: Frameworks, libraries, models used
6. **Use Cases**: Real-world applications
7. **Setup**: How to install and configure
8. **Usage**: Example invocations and outputs
9. **Configuration**: Environment variables and settings
10. **Limitations**: Known limitations and constraints

---

## Testing Standards

### Unit Tests
- Test individual functions and components
- Mock LLM calls and tool responses
- Verify prompt formatting

### Integration Tests
- Test tool integrations end-to-end
- Verify error handling and retries
- Test with real (sandboxed) APIs

### Evaluation Tests
- Run on a benchmark suite
- Compare against baselines
- Test edge cases and failure modes

### Safety Tests
- Adversarial prompts
- Out-of-scope requests
- Resource exhaustion scenarios
- Permission boundary testing

---

## Version Management

### Semantic Versioning

```
MAJOR.MINOR.PATCH

MAJOR — Breaking changes to agent behavior or API
MINOR — New capabilities or tools
PATCH — Bug fixes, prompt improvements
```

### Changelog Format

```markdown
## [1.2.0] - 2024-01-15

### Added
- New code analysis tool
- Support for TypeScript projects

### Changed
- Improved planning prompt
- Reduced average token usage by 30%

### Fixed
- Fixed infinite loop on empty repositories
```

---

## Quick Reference

| Standard | Requirement |
|----------|-------------|
| Metadata | YAML frontmatter in README.md |
| Lifecycle | Design → Build → Test → Deploy → Monitor → Iterate |
| Safety | Input validation, output filtering, action boundaries |
| Logging | Structured JSON, trace IDs, token counting |
| Testing | Unit + Integration + Evaluation + Safety |
| Versioning | Semantic versioning with changelog |
| Documentation | 10 standard sections per agent |
| Human-in-the-Loop | At least threshold-based approval |
