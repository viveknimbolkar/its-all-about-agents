import agentsData from "../generated/agents.json";
import categoriesData from "../generated/categories.json";
import type { Agent, Category } from "../types";

const agents: Agent[] = agentsData as Agent[];
const categories: Category[] = categoriesData as Category[];

export function getAllAgents(): Agent[] {
  return agents;
}

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((a) => a.slug === slug);
}

export function getFeaturedAgents(): Agent[] {
  return agents.filter((a) => a.featured);
}

export function getAgentsByCategory(categorySlug: string): Agent[] {
  return agents.filter((a) => a.categorySlug === categorySlug);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllFrameworks(): string[] {
  const set = new Set<string>();
  agents.forEach((a) => a.frameworks.forEach((f) => set.add(f)));
  return Array.from(set).sort();
}

export function getAllTechnologies(): string[] {
  const set = new Set<string>();
  agents.forEach((a) => a.technologies.forEach((t) => set.add(t)));
  return Array.from(set).sort();
}

export function getAllCreators(): { name: string; count: number }[] {
  const map = new Map<string, number>();
  agents.forEach((a) => {
    if (a.creator) {
      map.set(a.creator, (map.get(a.creator) || 0) + 1);
    }
  });
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function searchAgents(query: string): Agent[] {
  const q = query.toLowerCase().trim();
  if (!q) return agents;

  return agents.filter((a) => {
    return (
      a.name.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q)) ||
      a.frameworks.some((f) => f.toLowerCase().includes(q)) ||
      a.technologies.some((t) => t.toLowerCase().includes(q)) ||
      (a.creator && a.creator.toLowerCase().includes(q))
    );
  });
}

export function filterAgents(filters: {
  query?: string;
  category?: string;
  framework?: string;
  technology?: string;
  status?: string;
  openSource?: boolean;
}): Agent[] {
  let result = agents;

  if (filters.query) {
    result = searchAgents(filters.query);
  }

  if (filters.category) {
    result = result.filter((a) => a.categorySlug === filters.category);
  }

  if (filters.framework) {
    result = result.filter((a) =>
      a.frameworks.some((f) => f.toLowerCase() === filters.framework!.toLowerCase())
    );
  }

  if (filters.technology) {
    result = result.filter((a) =>
      a.technologies.some((t) => t.toLowerCase() === filters.technology!.toLowerCase())
    );
  }

  if (filters.status) {
    result = result.filter((a) => a.status === filters.status);
  }

  if (filters.openSource !== undefined) {
    result = result.filter((a) => a.openSource === filters.openSource);
  }

  return result;
}

export function getStats() {
  return {
    totalAgents: agents.length,
    totalCategories: categories.length,
    totalFrameworks: getAllFrameworks().length,
    totalTechnologies: getAllTechnologies().length,
  };
}
