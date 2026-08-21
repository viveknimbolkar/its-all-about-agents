import { useState, useMemo, useEffect } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  LayoutGrid,
  List,
  Sparkles,
  Filter,
  Shuffle,
  Star,
  Layers,
  Code2,
  Cpu,
  Building2,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";
import { AgentCard } from "../components/AgentCard";
import { AgentLogo } from "../components/AgentLogo";
import { GithubIcon } from "../components/icons/GithubIcon";
import {
  getAllCategories,
  getAllFrameworks,
  getAllTechnologies,
  getAllCreators,
  getAllAgents,
} from "../utils/data";
import { CustomSelect, type SelectOption } from "../components/CustomSelect";
import { getAgentStars } from "../utils/githubStars";
import { Link, useSearchParams } from "react-router-dom";
import type { Agent } from "../types";

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const POPULAR_TOPICS = [
  {
    id: "cli",
    label: "⌨️ Terminal CLI",
    match: (a: Agent) =>
      a.tags.some((t) => t.includes("terminal") || t.includes("cli")) ||
      a.frameworks.some((f) => f.toLowerCase().includes("cli") || f.toLowerCase().includes("terminal")) ||
      a.technologies.some((t) => t.toLowerCase().includes("cli") || t.toLowerCase().includes("shell") || t.toLowerCase().includes("terminal")),
  },
  {
    id: "multi-agent",
    label: "🔄 Multi-Agent",
    match: (a: Agent) =>
      a.categorySlug === "multi-agent-systems" ||
      a.tags.some((t) => t.includes("multi-agent") || t.includes("swarm")),
  },
  {
    id: "browser",
    label: "🌐 Web Automation",
    match: (a: Agent) =>
      a.categorySlug === "automation-agents" ||
      a.technologies.some((t) =>
        t.toLowerCase().includes("playwright") ||
        t.toLowerCase().includes("selenium") ||
        t.toLowerCase().includes("browser")
      ),
  },
  {
    id: "text2sql",
    label: "📊 Text-to-SQL",
    match: (a: Agent) =>
      a.categorySlug === "data-agents" ||
      a.tags.some((t) => t.includes("sql") || t.includes("database")),
  },
  {
    id: "security",
    label: "🛡️ Security & Pentest",
    match: (a: Agent) =>
      a.categorySlug === "cybersecurity-agents" ||
      a.tags.some((t) => t.includes("security") || t.includes("guardrail") || t.includes("pentest")),
  },
  {
    id: "voice",
    label: "🎙️ Voice AI",
    match: (a: Agent) =>
      a.tags.some((t) => t.includes("voice") || t.includes("speech") || t.includes("telephony")) ||
      a.technologies.some((t) => t.toLowerCase().includes("webrtc") || t.toLowerCase().includes("tts")),
  },
  {
    id: "research",
    label: "📚 Deep Research",
    match: (a: Agent) =>
      a.categorySlug === "research-agents" ||
      a.tags.some((t) => t.includes("research") || t.includes("literature")),
  },
  {
    id: "ide",
    label: "💻 IDE & Editors",
    match: (a: Agent) =>
      a.tags.some((t) => t.includes("ide") || t.includes("vscode") || t.includes("editor")) ||
      a.technologies.some((t) => t.toLowerCase().includes("vscode") || t.toLowerCase().includes("electron")),
  },
];

const SORT_OPTIONS: SelectOption[] = [
  { value: "shuffle", label: "🔀 Discovery Shuffle" },
  { value: "name-asc", label: "🔤 Name (A → Z)" },
  { value: "name-desc", label: "🔤 Name (Z → A)" },
  { value: "category-asc", label: "📁 Category (A → Z)" },
];

export function AgentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [creatorFilter, setCreatorFilter] = useState("");
  const [frameworkFilter, setFrameworkFilter] = useState("");
  const [technologyFilter, setTechnologyFilter] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState("shuffle");
  const [openSourceFilter, setOpenSourceFilter] = useState<boolean | undefined>(
    undefined
  );
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [shuffleCount, setShuffleCount] = useState(0);

  const categories = getAllCategories();
  const frameworks = getAllFrameworks();
  const technologies = getAllTechnologies();
  const creators = getAllCreators();

  // Shuffle all agents randomly on every page load / mount or manual shuffle
  const baseShuffledAgents: Agent[] = useMemo(() => {
    return shuffleArray(getAllAgents());
  }, [shuffleCount]);

  const agents = useMemo(() => {
    let result = [...baseShuffledAgents];

    if (query) {
      const q = query.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q)) ||
          a.frameworks.some((f) => f.toLowerCase().includes(q)) ||
          a.technologies.some((t) => t.toLowerCase().includes(q)) ||
          (a.creator && a.creator.toLowerCase().includes(q))
      );
    }

    if (categoryFilter) {
      result = result.filter((a) => a.categorySlug === categoryFilter);
    }

    if (creatorFilter) {
      result = result.filter(
        (a) => a.creator && a.creator.toLowerCase() === creatorFilter.toLowerCase()
      );
    }

    if (frameworkFilter) {
      result = result.filter((a) =>
        a.frameworks.some(
          (f) => f.toLowerCase() === frameworkFilter.toLowerCase()
        )
      );
    }

    if (technologyFilter) {
      result = result.filter((a) =>
        a.technologies.some(
          (t) => t.toLowerCase() === technologyFilter.toLowerCase()
        )
      );
    }

    if (selectedTopic) {
      const topicObj = POPULAR_TOPICS.find((t) => t.id === selectedTopic);
      if (topicObj) {
        result = result.filter((a) => topicObj.match(a));
      }
    }

    if (featuredOnly) {
      result = result.filter((a) => a.featured);
    }

    if (openSourceFilter !== undefined) {
      result = result.filter((a) => a.openSource === openSourceFilter);
    }

    // Apply Sorting
    if (sortOrder === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortOrder === "category-asc") {
      result.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    }

    return result;
  }, [
    baseShuffledAgents,
    query,
    categoryFilter,
    creatorFilter,
    frameworkFilter,
    technologyFilter,
    selectedTopic,
    featuredOnly,
    sortOrder,
    openSourceFilter,
  ]);

  const activeFilters = [
    categoryFilter,
    creatorFilter,
    frameworkFilter,
    technologyFilter,
    selectedTopic,
    featuredOnly,
    openSourceFilter !== undefined,
  ].filter(Boolean).length;

  function clearFilters() {
    setQuery("");
    setCategoryFilter("");
    setCreatorFilter("");
    setFrameworkFilter("");
    setTechnologyFilter("");
    setSelectedTopic("");
    setFeaturedOnly(false);
    setSortOrder("shuffle");
    setOpenSourceFilter(undefined);
    setSearchParams({});
  }

  useEffect(() => {
    document.title = "Explore All AI Agents — It's All About Agents";
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, []);

  // Category Options for CustomSelect
  const categoryOptions: SelectOption[] = useMemo(() => {
    return [
      { value: "", label: "All Categories", count: categories.length },
      ...categories.map((c) => ({
        value: c.slug,
        label: c.name,
        count: c.agentCount,
      })),
    ];
  }, [categories]);

  // Creator Options for CustomSelect
  const creatorOptions: SelectOption[] = useMemo(() => {
    return [
      { value: "", label: "All Creators & Labs", count: creators.length },
      ...creators.slice(0, 35).map((cr) => ({
        value: cr.name,
        label: cr.name,
        count: cr.count,
      })),
    ];
  }, [creators]);

  // Framework Options for CustomSelect
  const frameworkOptions: SelectOption[] = useMemo(() => {
    return [
      { value: "", label: "All Frameworks", count: frameworks.length },
      ...frameworks.slice(0, 40).map((f) => ({
        value: f,
        label: f,
      })),
    ];
  }, [frameworks]);

  // Technology Options for CustomSelect
  const technologyOptions: SelectOption[] = useMemo(() => {
    return [
      { value: "", label: "All Technologies", count: technologies.length },
      ...technologies.slice(0, 40).map((t) => ({
        value: t,
        label: t,
      })),
    ];
  }, [technologies]);

  const filterPanel = (
    <div className="space-y-6">
      {/* Featured Only Toggle (Item 1) */}
      <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className={`h-4 w-4 ${featuredOnly ? "text-amber-400 fill-amber-400" : "text-amber-400/60"}`} />
            <span className="text-xs font-bold text-white font-heading">
              Featured Top Picks
            </span>
          </div>
          <button
            type="button"
            onClick={() => setFeaturedOnly(!featuredOnly)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              featuredOnly ? "bg-amber-500" : "bg-slate-800"
            }`}
            role="switch"
            aria-checked={featuredOnly}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                featuredOnly ? "translate-x-4.5" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Sort Order (Item 6) */}
      <CustomSelect
        label="Sort Order"
        options={SORT_OPTIONS}
        value={sortOrder}
        onChange={setSortOrder}
        icon={<ArrowUpDown className="h-3.5 w-3.5" />}
      />

      {/* Domain Category */}
      <CustomSelect
        label="Domain Category"
        options={categoryOptions}
        value={categoryFilter}
        onChange={setCategoryFilter}
        icon={<Layers className="h-3.5 w-3.5" />}
      />

      {/* Top Creators & Labs (Item 4) */}
      <CustomSelect
        label="Creator / Lab"
        options={creatorOptions}
        value={creatorFilter}
        onChange={setCreatorFilter}
        icon={<Building2 className="h-3.5 w-3.5" />}
      />

      {/* Framework */}
      <CustomSelect
        label="Agent Framework"
        options={frameworkOptions}
        value={frameworkFilter}
        onChange={setFrameworkFilter}
        icon={<Code2 className="h-3.5 w-3.5" />}
        placement="top"
      />

      {/* Technology */}
      <CustomSelect
        label="Core Tech Stack"
        options={technologyOptions}
        value={technologyFilter}
        onChange={setTechnologyFilter}
        icon={<Cpu className="h-3.5 w-3.5" />}
        placement="top"
      />

      {/* License Type */}
      <div>
        <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
          License Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setOpenSourceFilter(openSourceFilter === true ? undefined : true)}
            className={`rounded-xl py-2 text-center text-xs font-mono transition-all ${
              openSourceFilter === true
                ? "bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-600/30"
                : "border border-white/10 bg-[#0a0f1d] text-slate-400 hover:text-white hover:border-white/20"
            }`}
          >
            Open Source
          </button>
          <button
            onClick={() => setOpenSourceFilter(openSourceFilter === false ? undefined : false)}
            className={`rounded-xl py-2 text-center text-xs font-mono transition-all ${
              openSourceFilter === false
                ? "bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-600/30"
                : "border border-white/10 bg-[#0a0f1d] text-slate-400 hover:text-white hover:border-white/20"
            }`}
          >
            Proprietary
          </button>
        </div>
      </div>

      {/* Clear Filters Button */}
      {activeFilters > 0 && (
        <button
          onClick={clearFilters}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 py-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset All Filters ({activeFilters})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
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
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Shuffle Button */}
          <button
            onClick={() => {
              setSortOrder("shuffle");
              setShuffleCount((c) => c + 1);
            }}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0a0f1d] px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:border-indigo-500/40 hover:bg-slate-800 transition-all active:scale-95 shadow-sm"
            title="Randomize & Shuffle Agents"
          >
            <Shuffle className="h-3.5 w-3.5 text-indigo-400" />
            <span>Shuffle</span>
          </button>

          {/* View Toggle */}
          <div className="hidden sm:flex items-center rounded-xl border border-white/10 bg-[#0a0f1d] p-1">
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
            className="flex lg:hidden items-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-indigo-500/40"
          >
            <Filter className="h-3.5 w-3.5 text-indigo-400" />
            <span>Filters {activeFilters > 0 && `(${activeFilters})`}</span>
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
          placeholder="Search by agent name, description, tags, frameworks, or creator..."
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

      {/* Quick-Filter Topic Chips (Item 2) */}
      <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedTopic("")}
          className={`flex-shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
            selectedTopic === ""
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold"
              : "border border-white/10 bg-[#0a0f1d] text-slate-400 hover:text-white hover:border-white/20"
          }`}
        >
          All Topics
        </button>
        {POPULAR_TOPICS.map((topic) => {
          const isSelected = selectedTopic === topic.id;
          return (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(isSelected ? "" : topic.id)}
              className={`flex-shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-600/30 font-bold scale-102"
                  : "border border-white/10 bg-[#0a0f1d] text-slate-300 hover:text-white hover:border-indigo-500/30 hover:bg-[#0e1526]"
              }`}
            >
              {topic.label}
            </button>
          );
        })}
      </div>

      {/* Main Layout Grid */}
      <div className="mt-8 flex gap-8">
        {/* Left Desktop Sidebar Filters */}
        <aside className="hidden w-68 flex-shrink-0 lg:block" aria-label="Filters">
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

        {/* Right Content Area */}
        <main className="flex-1 min-w-0" aria-label="Agent Results">
          {agents.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 border border-white/10 text-slate-400">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-white font-heading">
                No matching agents found
              </h3>
              <p className="mt-2 text-xs text-slate-400 max-w-sm mx-auto">
                No agents matched your active filters. Try clearing your query or adjusting the selected topics and creators.
              </p>
              <button
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === "grid" ? (
            /* Grid View */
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
                    <th className="px-4 py-3.5">Stars</th>
                    <th className="px-4 py-3.5">Framework</th>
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
                            <Link to={`/${agent.slug}`} className="font-bold text-white hover:text-indigo-400">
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
                      <td className="px-4 py-4 font-mono">
                        {getAgentStars(agent.slug) ? (
                          <span className="inline-flex items-center gap-1 text-amber-400 font-semibold text-[11px]">
                            <Star className="h-3 w-3 fill-amber-400" />
                            {getAgentStars(agent.slug)}
                          </span>
                        ) : (
                          <span className="text-slate-600">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <span className="badge-indigo rounded-md px-2 py-0.5 font-mono">
                          {agent.frameworks[0] || "Custom"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/${agent.slug}`}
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
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/80 backdrop-blur-sm lg:hidden">
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-[#070b13] p-6 shadow-2xl overflow-y-auto border-l border-white/10">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-sm font-bold text-white font-heading flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-indigo-400" />
                Refine Search
              </span>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6 flex-1">{filterPanel}</div>
          </div>
        </div>
      )}
    </div>
  );
}
