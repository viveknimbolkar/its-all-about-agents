import { useState, useMemo, useEffect } from "react";
import { Search, SlidersHorizontal, X, LayoutGrid, List, Sparkles, Filter } from "lucide-react";
import { AgentCard } from "../components/AgentCard";
import {
  filterAgents,
  getAllCategories,
  getAllFrameworks,
  getAllTechnologies,
} from "../utils/data";
import { GithubIcon } from "../components/icons/GithubIcon";
import { AgentLogo } from "../components/AgentLogo";
import { Link } from "react-router-dom";

export function AgentsPage() {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [frameworkFilter, setFrameworkFilter] = useState("");
  const [technologyFilter, setTechnologyFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [openSourceFilter, setOpenSourceFilter] = useState<boolean | undefined>(undefined);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  const categories = getAllCategories();
  const frameworks = getAllFrameworks();
  const technologies = getAllTechnologies();

  const agents = useMemo(
    () =>
      filterAgents({
        query,
        category: categoryFilter || undefined,
        framework: frameworkFilter || undefined,
        technology: technologyFilter || undefined,
        status: statusFilter || undefined,
        openSource: openSourceFilter,
      }),
    [query, categoryFilter, frameworkFilter, technologyFilter, statusFilter, openSourceFilter]
  );

  const activeFilters = [
    categoryFilter,
    frameworkFilter,
    technologyFilter,
    statusFilter,
    openSourceFilter !== undefined ? "os" : "",
  ].filter(Boolean).length;

  function clearFilters() {
    setQuery("");
    setCategoryFilter("");
    setFrameworkFilter("");
    setTechnologyFilter("");
    setStatusFilter("");
    setOpenSourceFilter(undefined);
  }

  useEffect(() => {
    document.title = "Explore All AI Agents — It's All About Agents";
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, []);

  const filterPanel = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <label htmlFor="filter-category" className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
          Domain Category
        </label>
        <select
          id="filter-category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
        >
          <option value="">All Categories ({categories.length})</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name} ({c.agentCount})
            </option>
          ))}
        </select>
      </div>

      {/* Framework */}
      <div>
        <label htmlFor="filter-framework" className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
          Agent Framework
        </label>
        <select
          id="filter-framework"
          value={frameworkFilter}
          onChange={(e) => setFrameworkFilter(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
        >
          <option value="">All Frameworks ({frameworks.length})</option>
          {frameworks.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Technology */}
      <div>
        <label htmlFor="filter-technology" className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
          Core Tech Stack
        </label>
        <select
          id="filter-technology"
          value={technologyFilter}
          onChange={(e) => setTechnologyFilter(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
        >
          <option value="">All Technologies ({technologies.length})</option>
          {technologies.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Status */}
      <div>
        <label htmlFor="filter-status" className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
          Lifecycle Status
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {["", "active", "experimental"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg py-2 text-center text-xs font-mono capitalize transition-colors ${
                statusFilter === st
                  ? "bg-indigo-600 text-white font-bold"
                  : "border border-white/10 bg-slate-900 text-slate-400 hover:text-white"
              }`}
            >
              {st || "All"}
            </button>
          ))}
        </div>
      </div>

      {/* Open Source */}
      <div>
        <label htmlFor="filter-opensource" className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
          License Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setOpenSourceFilter(openSourceFilter === true ? undefined : true)}
            className={`rounded-lg py-2 text-center text-xs font-mono transition-colors ${
              openSourceFilter === true
                ? "bg-emerald-600 text-white font-bold"
                : "border border-white/10 bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            Open Source
          </button>
          <button
            onClick={() => setOpenSourceFilter(openSourceFilter === false ? undefined : false)}
            className={`rounded-lg py-2 text-center text-xs font-mono transition-colors ${
              openSourceFilter === false
                ? "bg-indigo-600 text-white font-bold"
                : "border border-white/10 bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            Proprietary
          </button>
        </div>
      </div>

      {activeFilters > 0 && (
        <button
          onClick={clearFilters}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
        >
          <X className="h-3.5 w-3.5" />
          Reset All Filters ({activeFilters})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1.5 font-mono">
            <Sparkles className="h-3.5 w-3.5" />
            AI Agent Directory
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
            All AI Agents
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Displaying <span className="text-white font-semibold">{agents.length}</span> verified agents matching criteria
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-2.5">
          {/* View Toggle */}
          <div className="hidden sm:flex items-center rounded-xl border border-white/10 bg-slate-900/80 p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded-lg p-1.5 text-xs transition-colors ${
                viewMode === "grid" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
              }`}
              title="Grid View"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`rounded-lg p-1.5 text-xs transition-colors ${
                viewMode === "table" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
              }`}
              title="Dense Table View"
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile filter button */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="flex sm:hidden items-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            <Filter className="h-3.5 w-3.5 text-indigo-400" />
            Filters {activeFilters > 0 && `(${activeFilters})`}
          </button>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="mt-6 flex items-center gap-3 rounded-2xl glass-input px-4 py-3.5 shadow-lg">
        <Search className="h-5 w-5 text-indigo-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by agent name, description, tags (e.g. 'code-review', 'docker', 'research')..."
          className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          aria-label="Search agents"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="rounded-lg p-1 text-slate-400 hover:text-white transition-colors"
            aria-label="Clear query"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Main Layout Grid */}
      <div className="mt-8 flex gap-8">
        {/* Left Desktop Sidebar Filters */}
        <aside className="hidden w-64 flex-shrink-0 lg:block" aria-label="Filters">
          <div className="glass-card rounded-2xl p-5 sticky top-24">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-white font-heading flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-indigo-400" />
                Refine Search
              </span>
              {activeFilters > 0 && (
                <span className="badge-indigo text-[10px] rounded-md px-1.5 py-0.5 font-mono font-semibold">
                  {activeFilters} active
                </span>
              )}
            </div>
            {filterPanel}
          </div>
        </aside>

        {/* Mobile Filter Overlay Drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-white/15 bg-[#0b101b] p-6 shadow-2xl" role="dialog" aria-label="Filters">
              <div className="mb-6 flex items-center justify-between pb-3 border-b border-white/10">
                <h2 className="text-base font-bold text-white font-heading">
                  Filter AI Agents
                </h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:text-white"
                  aria-label="Close filters"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filterPanel}
            </div>
          </div>
        )}

        {/* Agent Results View */}
        <div className="flex-1">
          {agents.length > 0 ? (
            viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {agents.map((agent, i) => (
                  <AgentCard key={agent.slug} agent={agent} index={i} />
                ))}
              </div>
            ) : (
              /* Dense Table View */
              <div className="glass-card rounded-2xl overflow-hidden overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="border-b border-white/10 bg-slate-900/80 text-[11px] font-mono uppercase text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">Agent</th>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Frameworks</th>
                      <th className="px-4 py-3.5">Tech</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {agents.map((agent) => (
                      <tr key={agent.slug} className="hover:bg-white/5 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <AgentLogo agent={agent} size="sm" />
                            <div>
                              <Link to={`/agents/${agent.slug}`} className="font-bold text-white hover:text-indigo-400">
                                {agent.name}
                              </Link>
                              <p className="text-[11px] text-slate-400 line-clamp-1 max-w-xs mt-0.5">
                                {agent.description}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 font-mono text-indigo-300">
                          {agent.category}
                        </td>
                        <td className="px-4 py-4">
                          <span className="badge-indigo rounded-md px-2 py-0.5 font-mono">
                            {agent.frameworks[0] || "Custom"}
                          </span>
                        </td>
                        <td className="px-4 py-4 font-mono text-slate-400">
                          {agent.technologies.slice(0, 2).join(", ")}
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-flex items-center gap-1.5 font-mono capitalize">
                            <span className={`h-1.5 w-1.5 rounded-full ${agent.status === "active" ? "bg-emerald-400" : "bg-amber-400"}`} />
                            {agent.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/agents/${agent.slug}`}
                              className="rounded-lg bg-indigo-600/20 px-2.5 py-1 font-semibold text-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
                            >
                              View
                            </Link>
                            {agent.github && (
                              <a
                                href={agent.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg border border-white/10 p-1 text-slate-400 hover:text-white transition-colors"
                                title="Official GitHub Repository"
                                aria-label={`View ${agent.name} on GitHub`}
                              >
                                <GithubIcon className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            <div className="glass-card flex flex-col items-center justify-center rounded-2xl py-24 text-center">
              <Search className="h-10 w-10 text-slate-600 mb-3" />
              <h3 className="text-base font-bold text-white font-heading">No agents found</h3>
              <p className="mt-1 text-xs text-slate-400 max-w-sm">
                No AI agents matched your search query and filters. Try clearing your filters.
              </p>
              <button
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
