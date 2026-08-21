import { Link } from "react-router-dom";
import type { Category } from "../types";
import { getCategoryIcon } from "../utils/icons";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

interface CategoryTheme {
  iconBox: string;
  iconColor: string;
  glow: string;
  borderHover: string;
  titleHover: string;
  textAccent: string;
  badge: string;
}

const categoryThemes: Record<string, CategoryTheme> = {
  "coding-agents": {
    iconBox: "from-indigo-500/20 to-violet-500/10 border-indigo-500/30",
    iconColor: "text-indigo-400",
    glow: "from-indigo-500/20 via-violet-500/10",
    borderHover: "group-hover:border-indigo-500/50 hover:shadow-indigo-500/10",
    titleHover: "group-hover:text-indigo-300",
    textAccent: "text-indigo-400 hover:text-indigo-300",
    badge: "border-indigo-500/20 text-indigo-300",
  },
  "automation-agents": {
    iconBox: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
    iconColor: "text-emerald-400",
    glow: "from-emerald-500/20 via-teal-500/10",
    borderHover: "group-hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    titleHover: "group-hover:text-emerald-300",
    textAccent: "text-emerald-400 hover:text-emerald-300",
    badge: "border-emerald-500/20 text-emerald-300",
  },
  "multi-agent-systems": {
    iconBox: "from-purple-500/20 to-indigo-500/10 border-purple-500/30",
    iconColor: "text-purple-400",
    glow: "from-purple-500/20 via-indigo-500/10",
    borderHover: "group-hover:border-purple-500/50 hover:shadow-purple-500/10",
    titleHover: "group-hover:text-purple-300",
    textAccent: "text-purple-400 hover:text-purple-300",
    badge: "border-purple-500/20 text-purple-300",
  },
  "data-agents": {
    iconBox: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30",
    iconColor: "text-cyan-400",
    glow: "from-cyan-500/20 via-blue-500/10",
    borderHover: "group-hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    titleHover: "group-hover:text-cyan-300",
    textAccent: "text-cyan-400 hover:text-cyan-300",
    badge: "border-cyan-500/20 text-cyan-300",
  },
  "research-agents": {
    iconBox: "from-amber-500/20 to-orange-500/10 border-amber-500/30",
    iconColor: "text-amber-400",
    glow: "from-amber-500/20 via-orange-500/10",
    borderHover: "group-hover:border-amber-500/50 hover:shadow-amber-500/10",
    titleHover: "group-hover:text-amber-300",
    textAccent: "text-amber-400 hover:text-amber-300",
    badge: "border-amber-500/20 text-amber-300",
  },
  "cybersecurity-agents": {
    iconBox: "from-rose-500/20 to-red-500/10 border-rose-500/30",
    iconColor: "text-rose-400",
    glow: "from-rose-500/20 via-red-500/10",
    borderHover: "group-hover:border-rose-500/50 hover:shadow-rose-500/10",
    titleHover: "group-hover:text-rose-300",
    textAccent: "text-rose-400 hover:text-rose-300",
    badge: "border-rose-500/20 text-rose-300",
  },
  "devops-agents": {
    iconBox: "from-sky-500/20 to-blue-500/10 border-sky-500/30",
    iconColor: "text-sky-400",
    glow: "from-sky-500/20 via-blue-500/10",
    borderHover: "group-hover:border-sky-500/50 hover:shadow-sky-500/10",
    titleHover: "group-hover:text-sky-300",
    textAccent: "text-sky-400 hover:text-sky-300",
    badge: "border-sky-500/20 text-sky-300",
  },
  "productivity-agents": {
    iconBox: "from-teal-500/20 to-emerald-500/10 border-teal-500/30",
    iconColor: "text-teal-400",
    glow: "from-teal-500/20 via-emerald-500/10",
    borderHover: "group-hover:border-teal-500/50 hover:shadow-teal-500/10",
    titleHover: "group-hover:text-teal-300",
    textAccent: "text-teal-400 hover:text-teal-300",
    badge: "border-teal-500/20 text-teal-300",
  },
  "creative-agents": {
    iconBox: "from-fuchsia-500/20 to-pink-500/10 border-fuchsia-500/30",
    iconColor: "text-fuchsia-400",
    glow: "from-fuchsia-500/20 via-pink-500/10",
    borderHover: "group-hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/10",
    titleHover: "group-hover:text-fuchsia-300",
    textAccent: "text-fuchsia-400 hover:text-fuchsia-300",
    badge: "border-fuchsia-500/20 text-fuchsia-300",
  },
  "customer-support-agents": {
    iconBox: "from-blue-500/20 to-cyan-500/10 border-blue-500/30",
    iconColor: "text-blue-400",
    glow: "from-blue-500/20 via-cyan-500/10",
    borderHover: "group-hover:border-blue-500/50 hover:shadow-blue-500/10",
    titleHover: "group-hover:text-blue-300",
    textAccent: "text-blue-400 hover:text-blue-300",
    badge: "border-blue-500/20 text-blue-300",
  },
};

const defaultTheme: CategoryTheme = {
  iconBox: "from-indigo-500/20 to-cyan-500/10 border-indigo-500/30",
  iconColor: "text-indigo-400",
  glow: "from-indigo-500/20 via-cyan-500/10",
  borderHover: "group-hover:border-indigo-500/50 hover:shadow-indigo-500/10",
  titleHover: "group-hover:text-indigo-300",
  textAccent: "text-indigo-400 hover:text-indigo-300",
  badge: "border-white/10 text-slate-300",
};

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const Icon = getCategoryIcon(category.slug);
  const theme = categoryThemes[category.slug] || defaultTheme;

  return (
    <div
      className={`glass-card group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-2xl ${theme.borderHover}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Dynamic Ambient Corner Accent that lights up on hover */}
      <div
        className={`absolute top-0 right-0 h-36 w-36 bg-gradient-to-bl ${theme.glow} to-transparent rounded-bl-full pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-20`}
      />

      <div>
        {/* Header Icon + Agent Count */}
        <div className="flex items-start justify-between relative z-10">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${theme.iconBox} border ${theme.iconColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <span
            className={`rounded-full border bg-slate-900/90 px-3 py-1 text-[11px] font-semibold font-mono ${theme.badge}`}
          >
            {category.agentCount} Agents
          </span>
        </div>

        {/* Title & Description */}
        <Link to={`/categories/${category.slug}`} className="block mt-4 relative z-10">
          <h3
            className={`text-lg font-bold text-white ${theme.titleHover} transition-colors font-heading flex items-center gap-1.5`}
          >
            {category.name}
            <ArrowRight
              className={`h-4 w-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all ${theme.iconColor}`}
            />
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">
            {category.description}
          </p>
        </Link>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 relative z-10">
        <Link
          to={`/categories/${category.slug}`}
          className={`text-xs font-semibold ${theme.textAccent} transition-colors flex items-center gap-1 group-hover:gap-1.5`}
        >
          <span>Explore {category.agentCount} Agents</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
