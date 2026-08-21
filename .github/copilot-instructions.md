# GitHub Copilot Instructions — It's All About Agents

These instructions guide GitHub Copilot when generating code, answering questions, or creating pull requests for **It's All About Agents**.

## Repository Overview
- An open-source AI agent directory with dual interfaces: GitHub repository documentation and a static website deployed to GitHub Pages.

## Project Structure
- `web/` — React 18, TypeScript, Vite, Tailwind CSS v4, HashRouter.
- `agents/` — 10 category directories with 200 agent markdown files using YAML frontmatter.
- `web/src/utils/agentDetails/` — Modular authentic technical registries for each category.
- `scripts/generate-agent-index.ts` — Generates `agents.json` and `categories.json`.
- `scripts/sync-agent-markdowns.ts` — Synchronizes agent registries to markdown files in `agents/`.

## Key Coding Standards
- **TypeScript**: Strict types; avoid `any`. Use interfaces from `web/src/types/` and `web/src/utils/agentDetails/types.ts`.
- **Styling**: Tailwind CSS v4 classes with dark-first design principles and responsive layouts.
- **Component Style**: React functional components with hooks, PascalCase naming.
- **Verification**: Ensure `npm run build` inside `web/` completes with 0 TypeScript/Vite errors.
