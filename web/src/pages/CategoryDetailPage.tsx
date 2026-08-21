import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { getCategoryBySlug, getAgentsByCategory } from "../utils/data";
import { getCategoryIcon } from "../utils/icons";
import { AgentCard } from "../components/AgentCard";

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug || "");
  const agents = getAgentsByCategory(slug || "");

  useEffect(() => {
    if (category) {
      document.title = `${category.name} — It's All About Agents`;
    }
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, [category]);

  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-12">
          <h1 className="text-2xl font-bold text-white font-heading">Category Not Found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The category requested does not exist.
          </p>
          <Link
            to="/categories"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  const Icon = getCategoryIcon(category.slug);

  return (
    <div className="relative pb-24">
      <div className="ambient-glow" />
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-slate-400" aria-label="Breadcrumb">
          <Link to="/categories" className="hover:text-indigo-400 transition-colors">
            Categories
          </Link>
          <span>/</span>
          <span className="text-slate-200 font-semibold">{category.name}</span>
        </nav>

        {/* Header */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border-white/10">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 border border-indigo-500/30 text-indigo-400">
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                  {category.name}
                </h1>
                <span className="badge-indigo rounded-full px-3 py-0.5 text-xs font-mono">
                  {agents.length} Agents
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {category.description}
              </p>
            </div>
          </div>
        </div>

        {/* Agents Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent, i) => (
            <AgentCard key={agent.slug} agent={agent} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
