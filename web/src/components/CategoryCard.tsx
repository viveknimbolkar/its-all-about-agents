import { Link } from "react-router-dom";
import type { Category } from "../types";
import { getCategoryIcon } from "../utils/icons";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const Icon = getCategoryIcon(category.slug);

  return (
    <div
      className="glass-card group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div>
        {/* Header Icon + Agent Count */}
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 border border-indigo-500/30 text-indigo-400 shadow-inner group-hover:scale-105 transition-transform duration-200">
            <Icon className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-slate-300 font-mono">
            {category.agentCount} Agents
          </span>
        </div>

        {/* Title & Description */}
        <Link to={`/categories/${category.slug}`} className="block mt-4">
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors font-heading flex items-center gap-1.5">
            {category.name}
            <ArrowRight className="h-4 w-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-indigo-400" />
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
            {category.description}
          </p>
        </Link>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
        <Link
          to={`/categories/${category.slug}`}
          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
        >
          <span>Explore {category.agentCount} Agents</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
