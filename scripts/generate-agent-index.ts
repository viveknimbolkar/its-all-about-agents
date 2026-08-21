import * as fs from "fs";
import * as path from "path";

// ============================================================
// Agent Index Generator
// Scans category directories for agent READMEs,
// parses YAML frontmatter, and generates JSON indexes
// for the website to consume.
// ============================================================

const ROOT_DIR = path.resolve(__dirname, "..");
const AGENTS_DIR = path.resolve(ROOT_DIR, "agents");
const WEB_GENERATED_DIR = path.resolve(ROOT_DIR, "web", "src", "generated");

// Directories to skip when scanning for categories
const SKIP_DIRS = new Set([
  "web",
  "templates",
  "scripts",
  "docs",
  ".github",
  ".git",
  "node_modules",
  ".vscode",
  ".idea",
]);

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
  const match = content.match(/^---\n([\s\S]*?)\n---/);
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

/**
 * Extract category description from category README.
 */
function getCategoryDescription(categoryDir: string): string {
  const readmePath = path.join(categoryDir, "README.md");
  if (!fs.existsSync(readmePath)) return "";

  const content = fs.readFileSync(readmePath, "utf-8");

  // Look for "## About This Category" section
  const aboutMatch = content.match(
    /## About This Category\n\n([\s\S]*?)(?:\n---|\n##|$)/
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

/**
 * Convert a category directory name to a slug for routing.
 * e.g., "coding-agents" -> "coding"
 */
function dirToSlug(dir: string): string {
  return dir.replace(/-agents$/, "").replace(/-systems$/, dir.includes("multi") ? "multi-agent-systems" : "");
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
    .filter((name) => {
      // Must contain at least one subdirectory with a README.md
      const dirPath = path.join(AGENTS_DIR, name);
      const entries = fs.readdirSync(dirPath, { withFileTypes: true });
      return entries.some((e) => {
        if (!e.isDirectory()) return false;
        return fs.existsSync(path.join(dirPath, e.name, "README.md"));
      });
    })
    .sort();

  for (const categoryDirName of categoryDirs) {
    const categoryPath = path.join(AGENTS_DIR, categoryDirName);
    const categoryName = dirToName(categoryDirName);
    const categorySlug = categoryDirName;
    const categoryDescription = getCategoryDescription(categoryPath);

    console.log(`📁 Category: ${categoryName}`);

    // Get agent subdirectories
    const agentDirs = fs
      .readdirSync(categoryPath, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();

    let agentCount = 0;

    for (const agentDirName of agentDirs) {
      const agentReadmePath = path.join(
        categoryPath,
        agentDirName,
        "README.md"
      );
      if (!fs.existsSync(agentReadmePath)) continue;

      const content = fs.readFileSync(agentReadmePath, "utf-8");
      const metadata = parseYamlFrontmatter(content);

      if (!metadata.name || !metadata.slug) {
        console.warn(
          `   ⚠️  Skipping ${agentDirName} — missing name or slug in frontmatter`
        );
        continue;
      }

      const agent: AgentMetadata = {
        name: metadata.name,
        slug: metadata.slug,
        category: metadata.category || categoryName,
        categorySlug: categorySlug,
        description: metadata.description || "",
        creator: metadata.creator || undefined,
        frameworks: Array.isArray(metadata.frameworks)
          ? metadata.frameworks
          : [],
        technologies: Array.isArray(metadata.technologies)
          ? metadata.technologies
          : [],
        tags: Array.isArray(metadata.tags) ? metadata.tags : [],
        status: metadata.status || "active",
        openSource:
          metadata.openSource !== undefined ? metadata.openSource : true,
        website: metadata.website || undefined,
        github: metadata.github || undefined,
        documentation: metadata.documentation || undefined,
        featured: metadata.featured || false,
        logo: metadata.logo || undefined,
        screenshot: metadata.screenshot || undefined,
        architecture: metadata.architecture || undefined,
        categoryDir: categoryDirName,
        agentDir: agentDirName,
      };

      agents.push(agent);
      agentCount++;
      console.log(`   🤖 ${agent.name}`);
    }

    categories.push({
      name: categoryName,
      slug: categorySlug,
      description: categoryDescription,
      agentCount: agentCount,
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
