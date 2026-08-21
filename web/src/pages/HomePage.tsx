import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Sparkles,
  ArrowRight,
  Bot,
  Layers,
  ShieldCheck,
  GitBranch,
  CheckCircle2,
} from "lucide-react";
import { AgentCard } from "../components/AgentCard";
import { CategoryCard } from "../components/CategoryCard";
import {
  getAllAgents,
  getAllCategories,
  getFeaturedAgents,
} from "../utils/data";
import { repositoryConfig } from "../config/repository";
import { GithubIcon } from "../components/icons/GithubIcon";

export function HomePage() {
  const featured = getFeaturedAgents();
  const categories = getAllCategories();
  const allAgents = getAllAgents();
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>("all");

  const filteredPreviewAgents =
    selectedCategoryTab === "all"
      ? featured
      : allAgents.filter((a) => a.categorySlug === selectedCategoryTab);

  return (
    <div className="relative">
      {/* 2026 Ambient Aurora Background */}
      <div className="ambient-glow" />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 relative z-10 text-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 backdrop-blur-xl mb-6 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            <span>The Open AI Agent Universe & Monorepo</span>
            <span className="h-1 w-1 rounded-full bg-indigo-400" />
            <span className="font-mono text-[11px] text-cyan-300">{allAgents.length}+ Verified Agents</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] font-heading">
            Discover, Explore & Build With{" "}
            <span className="text-gradient-cyan">AI Agents</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            An open-source catalog of autonomous agents, agentic frameworks, and multi-agent workflows. Browse live portfolios on the web or inspect the raw code directly on GitHub.
          </p>

          {/* Quick Action Search Input */}
          <div className="mt-10 max-w-xl mx-auto">
            <Link
              to="/agents"
              className="glass-input group flex items-center justify-between rounded-2xl px-5 py-4 text-left shadow-2xl transition-all duration-300 hover:border-indigo-500/50 hover:shadow-indigo-500/10"
            >
              <div className="flex items-center gap-3 text-slate-400">
                <Search className="h-5 w-5 text-indigo-400 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-sm font-medium text-slate-400 group-hover:text-slate-200">
                  Search SWE-Agent, CrewAI, Python, DevOps...
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <kbd className="rounded-lg border border-white/10 bg-slate-800/80 px-2 py-1 text-xs font-mono text-slate-400">
                  ⌘K
                </kbd>
                <kbd className="rounded-lg border border-white/10 bg-slate-800/80 px-2 py-1 text-xs font-mono text-slate-400">
                  /
                </kbd>
              </div>
            </Link>
          </div>

          {/* Live Metrics Ticker Bar */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-4xl mx-auto">
            {[
              {
                icon: Bot,
                value: `${allAgents.length}+`,
                label: "Curated Agents",
                detail: `${categories.length} Specialized Domains`,
                iconBg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
              },
              {
                icon: Layers,
                value: `${categories.length}`,
                label: "Categories",
                detail: "Coding to DevOps",
                iconBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
              },
              {
                icon: GitBranch,
                value: "100%",
                label: "Open Source",
                detail: "Verified Codebases",
                iconBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
              },
              {
                icon: ShieldCheck,
                value: "0ms",
                label: "Static & Private",
                detail: "Zero External APIs",
                iconBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="glass-card group rounded-2xl p-4 text-left flex items-center gap-3.5 transition-all duration-300 hover:border-white/20 hover:-translate-y-0.5"
                >
                  <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border ${stat.iconBg} shadow-inner transition-transform group-hover:scale-105`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight leading-none">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-200 mt-1 truncate">
                      {stat.label}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                      {stat.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Category Matrix & Featured Showcase */}
      <section className="py-16 border-t border-white/5 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Directory
              </div>
              <h2 className="text-3xl font-extrabold text-white font-heading">
                Explore Autonomous Agents
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Filter and inspect state-of-the-art open-source agent implementations.
              </p>
            </div>
            <Link
              to="/agents"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Browse all {allAgents.length} agents <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
            <button
              onClick={() => setSelectedCategoryTab("all")}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap ${selectedCategoryTab === "all"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold"
                  : "glass-panel text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
            >
              Featured Highlights
            </button>
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategoryTab(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap ${selectedCategoryTab === cat.slug
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold"
                    : "glass-panel text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Agents Grid */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPreviewAgents.slice(0, 6).map((agent, i) => (
              <AgentCard key={agent.slug} agent={agent} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="py-16 border-t border-white/5 bg-slate-950/40 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                <Layers className="h-3.5 w-3.5" />
                Domains & Categories
              </div>
              <h2 className="text-3xl font-extrabold text-white font-heading">
                Organized by Specialization
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Each domain contains curated agents with documented capabilities and architectures.
              </p>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View all categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((cat, i) => (
              <CategoryCard key={cat.slug} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Direct Git Architecture Section */}
      <section className="py-20 border-t border-white/5 relative z-10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden border-indigo-500/20">
            {/* Background Light Beam */}
            <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full badge-cyan px-3 py-1 text-xs font-mono font-medium mb-4">
                  <GitBranch className="h-3.5 w-3.5" />
                  Source Of Truth
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading leading-tight">
                  The Repository is the Single Source of Truth
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  No external database, no hidden APIs. Every single agent is represented by a standardized directory in the GitHub repository.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "Standard YAML frontmatter for zero-friction indexing",
                    "Automated TypeScript generator (`scripts/generate-agent-index.ts`)",
                    "Automated GitHub Actions CI/CD to GitHub Pages on commit",
                    "Bi-directional links between website portfolio and GitHub folder",
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-slate-300 font-medium">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={repositoryConfig.baseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-102"
                  >
                    <GithubIcon className="h-4 w-4" />
                    Browse Monorepo
                  </a>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-5 py-3 text-xs font-semibold text-slate-300 hover:text-white hover:border-white/20 transition-all"
                  >
                    Read Architecture Guide
                  </Link>
                </div>
              </div>

              {/* Code / Visual Terminal Block */}
              <div className="rounded-2xl border border-white/10 bg-[#070b13] p-5 shadow-2xl font-mono text-xs text-slate-300">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px]">agent-schema.yaml</span>
                </div>
                <div className="pt-4 space-y-1.5 text-[11px] leading-relaxed text-slate-400">
                  <p><span className="text-indigo-400">---</span></p>
                  <p><span className="text-cyan-400">name</span>: <span className="text-emerald-300">"SWE-Agent"</span></p>
                  <p><span className="text-cyan-400">slug</span>: <span className="text-emerald-300">"swe-agent"</span></p>
                  <p><span className="text-cyan-400">category</span>: <span className="text-emerald-300">"Coding"</span></p>
                  <p><span className="text-cyan-400">creator</span>: <span className="text-emerald-300">"Princeton NLP"</span></p>
                  <p><span className="text-cyan-400">frameworks</span>: [<span className="text-amber-300">"Custom"</span>, <span className="text-amber-300">"Docker"</span>]</p>
                  <p><span className="text-cyan-400">technologies</span>: [<span className="text-amber-300">"Python"</span>, <span className="text-amber-300">"OpenAI"</span>]</p>
                  <p><span className="text-cyan-400">status</span>: <span className="text-emerald-300">"active"</span></p>
                  <p><span className="text-cyan-400">openSource</span>: <span className="text-indigo-300">true</span></p>
                  <p><span className="text-indigo-400">---</span></p>
                  <p className="text-slate-500 pt-2"># Generates static index & GitHub Pages</p>
                  <p className="text-slate-300"><span className="text-indigo-400">$</span> npx tsx scripts/generate-agent-index.ts</p>
                  <p className="text-emerald-400">✔ Indexed {allAgents.length} agents across {categories.length} categories</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
