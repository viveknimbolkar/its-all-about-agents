import { useEffect } from "react";
import { CategoryCard } from "../components/CategoryCard";
import { getAllCategories, getStats } from "../utils/data";
import { Layers } from "lucide-react";

export function CategoriesPage() {
  const categories = getAllCategories();
  const stats = getStats();

  useEffect(() => {
    document.title = "Agent Domains & Categories — It's All About Agents";
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, []);

  return (
    <div className="relative pb-24">
      <div className="ambient-glow" />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1.5 font-mono">
              <Layers className="h-3.5 w-3.5" />
              Specialization Taxonomy
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
              Agent Categories
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {stats.totalCategories} domains cataloging {stats.totalAgents} autonomous AI systems
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, i) => (
            <CategoryCard key={category.slug} category={category} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
