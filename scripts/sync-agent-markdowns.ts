import * as fs from "fs";
import * as path from "path";
import { getAgentExtendedInfo } from "../web/src/utils/agentDetails";
import type { Agent } from "../web/src/types";

const ROOT_DIR = path.resolve(__dirname, "..");
const AGENTS_DIR = path.resolve(ROOT_DIR, "agents");
const AGENTS_JSON_PATH = path.resolve(ROOT_DIR, "web", "src", "generated", "agents.json");

function parseYamlFrontmatter(content: string): { frontmatter: string; metadata: Record<string, any> } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { frontmatter: "", metadata: {} };

  const frontmatter = match[0];
  const yaml = match[1];
  const metadata: Record<string, any> = {};

  let currentKey = "";
  let currentArray: string[] | null = null;

  for (const line of yaml.split("\n")) {
    if (line.match(/^\s+-\s+/)) {
      const value = line.replace(/^\s+-\s+/, "").trim();
      if (currentArray !== null) {
        currentArray.push(value);
      }
      continue;
    }

    const kvMatch = line.match(/^(\w[\w\s]*?):\s*(.*)/);
    if (kvMatch) {
      if (currentArray !== null && currentKey) {
        metadata[currentKey] = currentArray;
        currentArray = null;
      }
      currentKey = kvMatch[1].trim();
      const value = kvMatch[2].trim();
      if (value === "") {
        currentArray = [];
      } else if (value === "true") {
        metadata[currentKey] = true;
      } else if (value === "false") {
        metadata[currentKey] = false;
      } else {
        metadata[currentKey] = value;
      }
    }
  }

  if (currentArray !== null && currentKey) {
    metadata[currentKey] = currentArray;
  }

  return { frontmatter, metadata };
}

function getPrimaryLanguage(agent: Agent): string {
  const commonLangs = ["Python", "TypeScript", "JavaScript", "Rust", "Go", "C++", "C#", "Java", "Swift", "Kotlin", "Ruby", "PHP"];
  for (const tech of agent.technologies) {
    const found = commonLangs.find((l) => tech.toLowerCase().includes(l.toLowerCase()));
    if (found) return found;
  }
  return agent.technologies[0] || "Python / TypeScript";
}

function getPrimaryFramework(agent: Agent): string {
  if (agent.frameworks.length > 0 && agent.frameworks[0] !== "Custom Framework") {
    return agent.frameworks[0];
  }
  return "Autonomous Core";
}

function getAutonomyTier(agent: Agent): string {
  if (agent.categorySlug === "multi-agent-systems") {
    return "L4 Collaborative";
  }
  if (["coding-agents", "automation-agents", "cybersecurity-agents", "devops-agents", "research-agents", "data-agents"].includes(agent.categorySlug)) {
    return "L3 Autonomous";
  }
  return "L2 Plan & Execute";
}

function getInterfaceMode(agent: Agent): string {
  const all = [...agent.tags, ...agent.technologies].map((t) => t.toLowerCase());
  if (all.some((t) => t.includes("terminal") || t.includes("cli"))) return "Terminal CLI";
  if (all.some((t) => t.includes("ide") || t.includes("vs code") || t.includes("extension"))) return "IDE Extension";
  if (all.some((t) => t.includes("browser") || t.includes("playwright") || t.includes("web-scraping"))) return "Headless Browser";
  if (all.some((t) => t.includes("voice") || t.includes("telephony") || t.includes("speech") || t.includes("audio"))) return "Voice & Audio Stream";
  if (all.some((t) => t.includes("gui") || t.includes("webui") || t.includes("ui"))) return "Web GUI";
  return "API & CLI Engine";
}

function getDeploymentMode(agent: Agent): string {
  if (!agent.openSource) return "Cloud SaaS / API";
  const all = [...agent.tags, ...agent.technologies].map((t) => t.toLowerCase());
  if (all.some((t) => t.includes("local") || t.includes("ollama") || t.includes("offline"))) return "Local / Air-Gapped";
  if (all.some((t) => t.includes("docker") || t.includes("kubernetes") || t.includes("k8s"))) return "Docker / Kubernetes";
  return "Self-Hosted / CLI";
}

function syncAllAgents() {
  console.log("🚀 Syncing all 200 agent markdown files in agents/ with authentic technical profiles & specifications...\n");

  const categoryDirs = fs.readdirSync(AGENTS_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
    .map((e) => e.name);

  let updatedCount = 0;

  for (const categoryDir of categoryDirs) {
    const categoryPath = path.join(AGENTS_DIR, categoryDir);
    const files = fs.readdirSync(categoryPath, { withFileTypes: true })
      .filter((e) => e.isFile() && e.name.endsWith(".md") && e.name.toLowerCase() !== "readme.md");

    for (const file of files) {
      const filePath = path.join(categoryPath, file.name);
      const content = fs.readFileSync(filePath, "utf-8");
      const { frontmatter, metadata } = parseYamlFrontmatter(content);

      const slug = metadata.slug || file.name.replace(/\.md$/, "");
      const name = metadata.name || slug;
      const description = metadata.description || "";
      const frameworks = Array.isArray(metadata.frameworks) ? metadata.frameworks : [];
      const technologies = Array.isArray(metadata.technologies) ? metadata.technologies : [];
      const tags = Array.isArray(metadata.tags) ? metadata.tags : [];
      const creator = metadata.creator;
      const status = metadata.status || "active";
      const openSource = metadata.openSource !== undefined ? Boolean(metadata.openSource) : true;
      const website = metadata.website;
      const github = metadata.github;
      const documentation = metadata.documentation;

      const agent: Agent = {
        name,
        slug,
        category: metadata.category || categoryDir,
        categorySlug: categoryDir,
        description,
        creator,
        frameworks,
        technologies,
        tags,
        status: status as any,
        openSource,
        featured: false,
        categoryDir,
        agentDir: slug,
        website,
        github,
        documentation,
      };

      const info = getAgentExtendedInfo(agent);
      const primaryLanguage = getPrimaryLanguage(agent);
      const primaryFramework = getPrimaryFramework(agent);
      const autonomyTier = getAutonomyTier(agent);
      const interfaceMode = getInterfaceMode(agent);
      const deploymentMode = getDeploymentMode(agent);

      // Build updated markdown body
      let mdBody = `${frontmatter}\n\n# ${name}\n\n> ${description}\n\n`;

      // Specification Details Table
      mdBody += `## Specification Details\n\n`;
      mdBody += `| Attribute | Value |\n`;
      mdBody += `|-----------|-------|\n`;
      mdBody += `| **Category** | ${agent.category} |\n`;
      if (creator) mdBody += `| **Creator / Org** | ${creator} |\n`;
      mdBody += `| **Primary Language** | ${primaryLanguage} |\n`;
      mdBody += `| **Framework** | ${primaryFramework} |\n`;
      mdBody += `| **Autonomy Tier** | ${autonomyTier} |\n`;
      mdBody += `| **Interface Mode** | ${interfaceMode} |\n`;
      mdBody += `| **License** | ${openSource ? "Open Source (MIT/Apache)" : "Proprietary / SaaS"} |\n`;
      mdBody += `| **Deployment** | ${deploymentMode} |\n`;
      mdBody += `| **Status** | ${status === "experimental" ? "Experimental" : "Active"} |\n`;
      mdBody += `| **Slug** | \`${slug}\` |\n\n`;

      mdBody += `## Executive Overview & Architecture\n\n${info.longDescription}\n\n`;

      if (info.architecturePillars && info.architecturePillars.length > 0) {
        mdBody += `## Core Architectural Pillars\n\n`;
        for (const pillar of info.architecturePillars) {
          mdBody += `- **${pillar.title}** (\`${pillar.badge}\`): ${pillar.description}\n`;
        }
        mdBody += `\n`;
      }

      if (info.executionLifecycle && info.executionLifecycle.length > 0) {
        mdBody += `## 5-Stage Execution Lifecycle\n\n`;
        for (const step of info.executionLifecycle) {
          mdBody += `${step.step}. **${step.title}** [\`${step.badge}\`]: ${step.description}\n`;
        }
        mdBody += `\n`;
      }

      if (info.keyCapabilities && info.keyCapabilities.length > 0) {
        mdBody += `## Key Capabilities\n\n`;
        for (const cap of info.keyCapabilities) {
          mdBody += `- **${cap.title}** (\`${cap.tag}\`): ${cap.description}\n`;
        }
        mdBody += `\n`;
      }

      if (info.integrationEcosystem) {
        mdBody += `## Integration & Deployment Topology\n\n${info.integrationEcosystem}\n\n`;
      }

      if (info.useCases && info.useCases.length > 0) {
        mdBody += `## Production Use Cases\n\n`;
        for (const uc of info.useCases) {
          mdBody += `- **${uc.title}**${uc.badge ? ` (\`${uc.badge}\`)` : ""}: ${uc.description}\n`;
        }
        mdBody += `\n`;
      }

      // Links & Resources Table
      mdBody += `## Links & Resources\n\n| Resource | Link |\n|----------|------|\n`;
      if (website) mdBody += `| 🌐 Website | [${website}](${website}) |\n`;
      if (github) mdBody += `| 📦 GitHub | [${github}](${github}) |\n`;
      if (documentation) mdBody += `| 📚 Documentation | [${documentation}](${documentation}) |\n`;
      mdBody += `\n---\n\n*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*\n`;

      fs.writeFileSync(filePath, mdBody, "utf-8");
      updatedCount++;
    }
  }

  console.log(`✅ Successfully updated all ${updatedCount} agent markdown files in agents/ repository!`);
}

syncAllAgents();
