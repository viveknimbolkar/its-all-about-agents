# CLAUDE.md — Claude Code Guidelines

## Commands

```bash
# Development
cd web && npm run dev          # Start local dev server
npm run generate              # Generate agents.json and categories.json

# Index & Markdown Synchronization
npx tsx scripts/generate-agent-index.ts   # Re-index all agents into web/src/generated/
npx tsx scripts/sync-agent-markdowns.ts   # Sync agent detail registries to agents/*.md

# Build & Test
cd web && npm run build       # Type check & build production bundle (tsc -b && vite build)
cd web && npm run lint        # Lint files
```

## Architecture & Data Flow

```
Agent Markdown (agents/*/*.md)
  → scripts/generate-agent-index.ts
  → web/src/generated/agents.json & categories.json
  → web/src/utils/agentDetails/ (modular authentic technical registries)
  → React Components (AgentCard, AgentDetailPage, CategoryCard, etc.)
  → Static Build (Vite + HashRouter)
  → GitHub Pages
```

## Modular Detail Registries (`web/src/utils/agentDetails/`)

- `types.ts` — Shared TypeScript interfaces (`AgentExtendedInfo`, `ArchitecturePillar`, `KeyCapability`, `ExecutionStep`, `AgentUseCase`).
- `codingAgents.ts` — 28 Coding Agent profiles.
- `automationAgents.ts` — 26 Automation Agent profiles.
- `multiAgentSystems.ts` — 28 Multi-Agent System profiles.
- `productivityCreativeAgents.ts` — 30 Productivity & Creative Agent profiles.
- `dataResearchAgents.ts` — 40 Data & Research Agent profiles.
- `devOpsSecuritySupportAgents.ts` — 48 DevOps, Security & Support Agent profiles.

## Code Conventions

- **TypeScript**: Strict mode enabled. No `any` — use interfaces from `web/src/types/` and `web/src/utils/agentDetails/types.ts`.
- **CSS**: Tailwind CSS v4 (`@import "tailwindcss"` in `index.css`). Dark-first responsive design.
- **Routing**: `HashRouter` for GitHub Pages compatibility.
- **Components**: Functional React components with hooks. PascalCase naming (`AgentCard.tsx`).
- **No Git Auto-Commits**: Leave git operations (add/commit/push) for user review unless explicitly instructed.
