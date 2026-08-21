import * as fs from "fs";
import * as path from "path";
import { codingAgentsRegistry } from "../web/src/utils/agentDetails/codingAgents";
import { automationAgentsRegistry } from "../web/src/utils/agentDetails/automationAgents";
import { multiAgentSystemsRegistry } from "../web/src/utils/agentDetails/multiAgentSystems";
import { productivityCreativeAgentsRegistry } from "../web/src/utils/agentDetails/productivityCreativeAgents";
import { dataResearchAgentsRegistry } from "../web/src/utils/agentDetails/dataResearchAgents";
import { devOpsSecuritySupportAgentsRegistry } from "../web/src/utils/agentDetails/devOpsSecuritySupportAgents";
import { getAgentExtendedInfo } from "../web/src/utils/agentDetails";
import type { Agent } from "../web/src/types";

const ROOT_DIR = path.resolve(__dirname, "..");
const AGENTS_DIR = path.resolve(ROOT_DIR, "agents");

function parseYamlFrontmatter(content: string): { frontmatter: string; metadata: Record<string, any> } {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { frontmatter: "", metadata: {} };

  const frontmatter = match[0];
  const yaml = match[1];
  const metadata: Record<string, any> = {};

  for (const line of yaml.split("\n")) {
    const kvMatch = line.match(/^(\w[\w\s]*?):\s*(.*)/);
    if (kvMatch) {
      const key = kvMatch[1].trim();
      const value = kvMatch[2].trim();
      metadata[key] = value;
    }
  }

  return { frontmatter, metadata };
}

function syncAllAgents() {
  console.log("🚀 Syncing all 200 agent markdown files in agents/ with authentic technical profiles...\n");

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
      const website = metadata.website;
      const github = metadata.github;
      const documentation = metadata.documentation;

      // Construct dummy Agent object for getAgentExtendedInfo
      const agent: Agent = {
        name,
        slug,
        category: metadata.category || categoryDir,
        categorySlug: categoryDir,
        description,
        frameworks: [],
        technologies: [],
        tags: [],
        status: "active",
        openSource: true,
        featured: false,
        categoryDir,
        agentDir: slug,
        website,
        github,
        documentation,
      };

      const info = getAgentExtendedInfo(agent);

      // Build updated markdown body
      let mdBody = `${frontmatter}\n\n# ${name}\n\n> ${description}\n\n## Executive Overview & Architecture\n\n${info.longDescription}\n\n`;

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
