import * as fs from "fs";
import * as path from "path";

// ============================================================
// Agent Index Generator
// Scans category directories for agent markdown files (e.g. agents/category/agent-name.md)
// and legacy subdirectories, parses YAML frontmatter, and generates JSON indexes
// for the website to consume.
// ============================================================

const ROOT_DIR = path.resolve(__dirname, "..");
const AGENTS_DIR = path.resolve(ROOT_DIR, "agents");
const WEB_GENERATED_DIR = path.resolve(ROOT_DIR, "web", "src", "generated");

interface AgentMetadata {
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  description: string;
  creator?: string;
  frameworks: string[];
  technologies: string[];
  tags: string[];
  status: string;
  openSource: boolean;
  website?: string;
  github?: string;
  documentation?: string;
  featured: boolean;
  logo?: string;
  screenshot?: string;
  architecture?: string;
  categoryDir: string;
  agentDir: string;
}

interface CategoryMetadata {
  name: string;
  slug: string;
  description: string;
  agentCount: number;
  directory: string;
}

/**
 * Parse YAML frontmatter from a markdown file.
 * Simple parser — handles the metadata fields we need.
 */
function parseYamlFrontmatter(content: string): Record<string, any> {
  content = content.replace(/\r\n?/g, "\n");
  const match = content.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) return {};

  const yaml = match[1];
  const result: Record<string, any> = {};
  let currentKey = "";
  let currentArray: string[] | null = null;

  for (const line of yaml.split("\n")) {
    // Array item
    if (line.match(/^\s+-\s+/)) {
      const value = line.replace(/^\s+-\s+/, "").trim();
      if (currentArray !== null) {
        currentArray.push(value);
      }
      continue;
    }

    // Key-value pair
    const kvMatch = line.match(/^(\w[\w\s]*?):\s*(.*)/);
    if (kvMatch) {
      // Save previous array if any
      if (currentArray !== null && currentKey) {
        result[currentKey] = currentArray;
        currentArray = null;
      }

      currentKey = kvMatch[1].trim();
      const value = kvMatch[2].trim();

      if (value === "") {
        // Could be an array or empty value
        currentArray = [];
      } else if (value === "true") {
        result[currentKey] = true;
      } else if (value === "false") {
        result[currentKey] = false;
      } else if (value.startsWith("[") && value.endsWith("]")) {
        result[currentKey] = parseInlineYamlList(value);
      } else {
        result[currentKey] = value;
      }
    }
  }

  // Save last array
  if (currentArray !== null && currentKey) {
    result[currentKey] = currentArray;
  }

  return result;
}

function parseInlineYamlList(value: string): string[] {
  const inner = value.slice(1, -1).trim();
  if (!inner) return [];

  const items: string[] = [];
  let item = "";
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < inner.length; i++) {
    const char = inner[i];
    if ((char === '"' || char === "'") && inner[i - 1] !== "\\") {
      quote = quote === char ? null : quote === null ? char : quote;
      item += char;
    } else if (char === "," && quote === null) {
      items.push(stripYamlQuotes(item.trim()));
      item = "";
    } else {
      item += char;
    }
  }

  items.push(stripYamlQuotes(item.trim()));
  return items.filter((entry) => entry !== "");
}

function stripYamlQuotes(value: string): string {
  if (
    value.length >= 2 &&
    ((value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'")))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

/**
 * Extract category description from category README.
 */
function getCategoryDescription(categoryDir: string): string {
  const readmePath = path.join(categoryDir, "README.md");
  if (!fs.existsSync(readmePath)) return "";

  const content = fs.readFileSync(readmePath, "utf-8").replace(/\r\n?/g, "\n");

  // Look for "## About This Category" section
  const aboutMatch = content.match(
    /## About This Category\n\n([\s\S]*?)(?:\n---|\n##|$)/,
  );
  if (aboutMatch) return aboutMatch[1].trim();

  // Fallback: get first paragraph after title
  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (
      lines[i].startsWith("# ") ||
      lines[i].startsWith("## Agents") ||
      lines[i].startsWith("|") ||
      lines[i].trim() === ""
    )
      continue;
    return lines[i].trim();
  }

  return "";
}

/**
 * Convert a directory name to a human-readable category name.
 * e.g., "coding-agents" -> "Coding Agents"
 */
function dirToName(dir: string): string {
  return dir
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function main() {
  console.log("🔍 Scanning repository for agents...\n");

  const agents: AgentMetadata[] = [];
  const categories: CategoryMetadata[] = [];

  // Get all directories in agents/
  if (!fs.existsSync(AGENTS_DIR)) {
    console.error(`❌ agents directory not found at ${AGENTS_DIR}`);
    process.exit(1);
  }

  const agentEntries = fs.readdirSync(AGENTS_DIR, { withFileTypes: true });
  const categoryDirs = agentEntries
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
    .map((e) => e.name)
    .sort();

  for (const categoryDirName of categoryDirs) {
    const categoryPath = path.join(AGENTS_DIR, categoryDirName);
    const categoryName = dirToName(categoryDirName);
    const categorySlug = categoryDirName;
    const categoryDescription = getCategoryDescription(categoryPath);

    console.log(`📁 Category: ${categoryName}`);

    // Map of agent slug -> AgentMetadata to prevent duplicates
    const categoryAgents: Map<string, AgentMetadata> = new Map();

    const dirEntries = fs.readdirSync(categoryPath, { withFileTypes: true });

    // 1. First scan for direct *.md files in category (e.g. agents/coding-agents/claude-code.md)
    const directMdFiles = dirEntries
      .filter((e) => e.isFile() && e.name.endsWith(".md") && e.name.toLowerCase() !== "readme.md" && !e.name.startsWith("."))
      .map((e) => e.name)
      .sort();

    for (const fileName of directMdFiles) {
      const filePath = path.join(categoryPath, fileName);
      const content = fs.readFileSync(filePath, "utf-8");
      const metadata = parseYamlFrontmatter(content);
      const slug = metadata.slug || fileName.replace(/\.md$/, "");

      if (!metadata.name) {
        console.warn(`   ⚠️  Skipping ${fileName} — missing name in frontmatter`);
        continue;
      }

      const agent: AgentMetadata = {
        name: metadata.name,
        slug: slug,
        category: metadata.category || categoryName,
        categorySlug: categorySlug,
        description: metadata.description || "",
        creator: metadata.creator || undefined,
        frameworks: Array.isArray(metadata.frameworks) ? metadata.frameworks : [],
        technologies: Array.isArray(metadata.technologies) ? metadata.technologies : [],
        tags: Array.isArray(metadata.tags) ? metadata.tags : [],
        status: metadata.status || "active",
        openSource: metadata.openSource !== undefined ? metadata.openSource : true,
        website: metadata.website || undefined,
        github: metadata.github || undefined,
        documentation: metadata.documentation || undefined,
        featured: metadata.featured || false,
        logo: metadata.logo || undefined,
        screenshot: metadata.screenshot || undefined,
        architecture: metadata.architecture || undefined,
        categoryDir: categoryDirName,
        agentDir: slug,
      };

      categoryAgents.set(slug, agent);
      console.log(`   🤖 ${agent.name} (file)`);
    }

    // 2. Then scan for legacy subdirectories (e.g. agents/coding-agents/claude-code/README.md)
    const subDirs = dirEntries
      .filter((e) => e.isDirectory() && !e.name.startsWith("."))
      .map((e) => e.name)
      .sort();

    for (const subDirName of subDirs) {
      const subDirPath = path.join(categoryPath, subDirName);
      const agentReadmePath = path.join(subDirPath, "README.md");
      if (!fs.existsSync(agentReadmePath)) continue;

      const content = fs.readFileSync(agentReadmePath, "utf-8");
      const metadata = parseYamlFrontmatter(content);
      const slug = metadata.slug || subDirName;

      // Don't overwrite if already loaded from direct .md file
      if (categoryAgents.has(slug)) continue;

      if (!metadata.name) {
        console.warn(`   ⚠️  Skipping ${subDirName} — missing name in frontmatter`);
        continue;
      }

      const agent: AgentMetadata = {
        name: metadata.name,
        slug: slug,
        category: metadata.category || categoryName,
        categorySlug: categorySlug,
        description: metadata.description || "",
        creator: metadata.creator || undefined,
        frameworks: Array.isArray(metadata.frameworks) ? metadata.frameworks : [],
        technologies: Array.isArray(metadata.technologies) ? metadata.technologies : [],
        tags: Array.isArray(metadata.tags) ? metadata.tags : [],
        status: metadata.status || "active",
        openSource: metadata.openSource !== undefined ? metadata.openSource : true,
        website: metadata.website || undefined,
        github: metadata.github || undefined,
        documentation: metadata.documentation || undefined,
        featured: metadata.featured || false,
        logo: metadata.logo || undefined,
        screenshot: metadata.screenshot || undefined,
        architecture: metadata.architecture || undefined,
        categoryDir: categoryDirName,
        agentDir: slug,
      };

      categoryAgents.set(slug, agent);
      console.log(`   🤖 ${agent.name} (dir)`);
    }

    const categoryAgentList = Array.from(categoryAgents.values()).sort((a, b) => a.name.localeCompare(b.name));
    agents.push(...categoryAgentList);

    categories.push({
      name: categoryName,
      slug: categorySlug,
      description: categoryDescription,
      agentCount: categoryAgentList.length,
      directory: categoryDirName,
    });
  }

  // Ensure output directory exists
  fs.mkdirSync(WEB_GENERATED_DIR, { recursive: true });

  // Write agents.json
  const agentsPath = path.join(WEB_GENERATED_DIR, "agents.json");
  fs.writeFileSync(agentsPath, JSON.stringify(agents, null, 2));
  console.log(`\n✅ Generated ${agentsPath}`);
  console.log(`   ${agents.length} agents indexed`);

  // Write categories.json
  const categoriesPath = path.join(WEB_GENERATED_DIR, "categories.json");
  fs.writeFileSync(categoriesPath, JSON.stringify(categories, null, 2));
  console.log(`✅ Generated ${categoriesPath}`);
  console.log(`   ${categories.length} categories indexed`);

  console.log("\n🎉 Index generation complete!");
}

main();
