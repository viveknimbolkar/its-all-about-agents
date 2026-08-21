# Contributing to It's All About Agents

Thank you for your interest in contributing! This guide will help you add agents, improve existing ones, or enhance the website.

## Table of Contents

- [Adding a New Agent](#adding-a-new-agent)
- [Adding a New Category](#adding-a-new-category)
- [Improving an Existing Agent](#improving-an-existing-agent)
- [Contributing to the Website](#contributing-to-the-website)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Code of Conduct](#code-of-conduct)

---

## Adding a New Agent

### Step 1: Choose a Category

Browse the existing categories and choose the most appropriate one for your agent:

| Category | Directory |
|----------|-----------|
| Coding Agents | `coding-agents/` |
| Research Agents | `research-agents/` |
| DevOps Agents | `devops-agents/` |
| Data Agents | `data-agents/` |
| Productivity Agents | `productivity-agents/` |
| Automation Agents | `automation-agents/` |
| Creative Agents | `creative-agents/` |
| Customer Support Agents | `customer-support-agents/` |
| Cybersecurity Agents | `cybersecurity-agents/` |
| Multi-Agent Systems | `multi-agent-systems/` |

If none of these fit, propose a new category in your PR.

### Step 2: Create an Agent Directory

```bash
mkdir -p <category>/<agent-name>
```

Use a kebab-case name for the agent directory. Example:

```bash
mkdir -p coding-agents/my-awesome-agent
```

### Step 3: Copy the Template

```bash
cp templates/agent/README.md <category>/<agent-name>/README.md
```

### Step 4: Fill Out the README

Edit the README with your agent's information. The README has two parts:

1. **YAML Frontmatter** — structured metadata (required)
2. **Markdown Body** — detailed documentation

#### Required Metadata Fields

```yaml
---
name: Your Agent Name
slug: your-agent-name
category: Category Name
description: A one-line description of what the agent does.
frameworks:
  - Framework 1
technologies:
  - Technology 1
tags:
  - tag1
  - tag2
status: active | experimental | archived
openSource: true | false
---
```

#### Optional Metadata Fields

```yaml
creator: Your Name or Organization
website: https://your-agent-website.com
github: https://github.com/user/repo
documentation: https://docs.your-agent.com
featured: false
logo: assets/logo.png
screenshot: assets/screenshot.png
architecture: assets/architecture.png
```

### Step 5: Add Assets (Optional)

```bash
mkdir -p <category>/<agent-name>/assets
```

Add logo, screenshots, architecture diagrams, etc.

### Step 6: Add Source Code (Optional)

```bash
mkdir -p <category>/<agent-name>/src
```

Add implementation files, configuration, etc.

### Step 7: Run Index Generation

```bash
export PATH="$HOME/.nvm/versions/node/$(ls $HOME/.nvm/versions/node/ | tail -1)/bin:$PATH"
npx tsx scripts/generate-agent-index.ts
```

This regenerates the website's agent index from the repository structure.

### Step 8: Test Locally

```bash
cd web
npm install
npm run dev
```

Verify your agent appears on the website.

### Step 9: Submit a Pull Request

```bash
git checkout -b add-agent/<agent-name>
git add .
git commit -m "feat: add <agent-name> to <category>"
git push origin add-agent/<agent-name>
```

Open a pull request with a clear description of the agent.

---

## Adding a New Category

1. Create the category directory: `mkdir <category-name>/`
2. Add a category `README.md` with a description and agent table
3. Add at least one agent to the category
4. Update the root `README.md` to include the new category
5. Run index generation
6. Submit a PR

---

## Improving an Existing Agent

- Fix typos, improve documentation
- Add missing metadata fields
- Add architecture diagrams or screenshots
- Update outdated information
- Add source code or examples

---

## Contributing to the Website

The website lives in the `/web` directory.

### Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- React Router

### Development

```bash
cd web
npm install
npm run dev
```

### Building

```bash
npm run build
```

---

## Development Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Clone and Install

```bash
git clone https://github.com/viveknimbolkar/its-all-about-agents.git
cd its-all-about-agents/web
npm install
```

### Generate Agent Index

```bash
npx tsx scripts/generate-agent-index.ts
```

### Run Dev Server

```bash
cd web
npm run dev
```

---

## Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run the build to ensure no errors
5. Submit a PR with a clear description
6. Wait for review

### PR Checklist

- [ ] Agent README has valid YAML frontmatter
- [ ] All required metadata fields are present
- [ ] Description is clear and accurate
- [ ] No fabricated links, statistics, or claims
- [ ] Index generation runs successfully
- [ ] Website builds without errors

---

## Code of Conduct

- Be respectful and constructive
- Only add agents that are real projects
- Do not fabricate information
- Credit original creators
- Follow the template structure

---

Thank you for helping build the AI agent directory! 🤖
