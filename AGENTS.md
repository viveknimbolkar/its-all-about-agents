# AI Agent Instructions — It's All About Agents

This file provides instructions for AI coding agents working on this repository.

## Project Overview

**It's All About Agents** is an open-source AI agent catalog with two interfaces:
1. A GitHub repository with agent source code and documentation
2. A static website (React + Vite) deployed to GitHub Pages

## Repository Structure

```
/
├── web/                          # Website (React + TypeScript + Vite + Tailwind CSS v4)
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   ├── pages/                # Route pages
│   │   ├── generated/            # Auto-generated data (agents.json, categories.json)
│   │   ├── config/               # Configuration (repository URLs, etc.)
│   │   ├── types/                # TypeScript type definitions
│   │   └── utils/                # Utility functions & agent detail registries
│   │       └── agentDetails/     # Modular authentic agent detail registries
│   ├── public/                   # Static assets
│   └── package.json
│
├── agents/                       # Agent category directories
│   └── <category-name>/          # Specific category (e.g. coding-agents)
│       ├── README.md             # Category index table
│       ├── <agent-name-1>.md     # Agent markdown with YAML frontmatter
│       └── <agent-name-2>.md     # Agent markdown with YAML frontmatter
│
├── templates/agent/README.md     # Agent template
├── scripts/
│   ├── generate-agent-index.ts   # Index generation script
│   └── sync-agent-markdowns.ts   # Agent markdown sync script
├── docs/agent-standards.md       # AI agent standard procedures
├── .github/workflows/deploy.yml  # GitHub Pages deployment
├── README.md                     # Repository homepage
├── CONTRIBUTING.md               # Contribution guide
├── AGENTS.md                     # This file
└── LICENSE                       # MIT License
```

## Key Conventions

### Agent Metadata
Every agent markdown file (`agents/<category>/<agent-slug>.md`) uses YAML frontmatter for metadata:

```yaml
---
name: Agent Name
slug: agent-name
category: Category Name
description: One-line description
frameworks: [Framework1, Framework2]
technologies: [Tech1, Tech2]
tags: [tag1, tag2]
status: active | experimental | archived
openSource: true | false
---
```

### Category Directories
- Use kebab-case: `coding-agents/`, `research-agents/`
- Each category has a `README.md` with description and agent table
- Agents are individual `.md` files directly within categories (`agents/<category>/<agent-slug>.md`)

### Website Data Flow
```
Agent Markdown (YAML frontmatter)
  → scripts/generate-agent-index.ts
  → web/src/generated/agents.json
  → web/src/generated/categories.json
  → React components consume JSON
  → Vite builds static site
  → GitHub Pages deploys
```

## Common Tasks

### Adding a New Agent
1. Create file: `agents/<category>/<agent-slug>.md`
2. Copy template: `cp templates/agent/README.md agents/<category>/<agent-slug>.md`
3. Fill out YAML frontmatter and markdown body
4. Run: `npx tsx scripts/generate-agent-index.ts`
5. Verify: `cd web && npm run build`

### Adding a New Category
1. Create directory: `agents/<category-name>/`
2. Add `README.md` with category description and agent table
3. Add at least one agent in `agents/<category-name>/<agent-slug>.md`
4. Update root `README.md` with new category
5. Regenerate index

### Modifying the Website
1. Edit files in `web/src/`
2. Run dev server: `cd web && npm run dev`
3. Test build: `npm run build`

### Running the Index Generator
```bash
npx tsx scripts/generate-agent-index.ts
```

### Building for Production
```bash
cd web
npm install
npm run build
```

## Code Style

### TypeScript
- Use strict TypeScript with proper types
- Avoid `any` — use proper interfaces from `web/src/types/`
- Use functional React components with hooks

### CSS
- Tailwind CSS v4 with `@import "tailwindcss"`
- Custom properties for design tokens
- Dark-first design

### File Naming
- Components: PascalCase (`AgentCard.tsx`)
- Utilities: camelCase (`formatDate.ts`)
- Types: PascalCase interfaces (`Agent`, `Category`)
- Pages: PascalCase (`AgentsPage.tsx`)

## Important Notes

- The website is fully static — no backend, no API calls
- All agent data comes from generated JSON files
- GitHub URLs are constructed from `web/src/config/repository.ts`
- The site uses HashRouter for GitHub Pages compatibility
- Do not fabricate agent information — use real data or omit
