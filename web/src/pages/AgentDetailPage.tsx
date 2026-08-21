import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import {
  ArrowLeft,
  Globe,
  BookOpen,
  Cpu,
  Zap,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { getAgentBySlug, getAgentsByCategory } from "../utils/data";
import { getAgentExtendedInfo } from "../utils/agentDetails";
import { AgentCard } from "../components/AgentCard";
import { GithubIcon } from "../components/icons/GithubIcon";
import { AgentLogo } from "../components/AgentLogo";

export function AgentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const agent = getAgentBySlug(slug || "");

  useEffect(() => {
    window.scrollTo(0, 0);
    if (agent) {
      document.title = `${agent.name} — AI Agent Portfolio | It's All About Agents`;
    }
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, [agent]);

  if (!agent) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-12">
          <h1 className="text-2xl font-bold text-white font-heading">Agent Not Found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The requested agent specification does not exist in the repository catalog.
          </p>
          <Link
            to="/agents"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Directory
          </Link>
        </div>
      </div>
    );
  }

  const relatedAgents = getAgentsByCategory(agent.categorySlug)
    .filter((a) => a.slug !== agent.slug)
    .slice(0, 3);

  const extendedInfo = getAgentExtendedInfo(agent);

  // Helper to render bold markdown segments
  function renderMarkdownText(text: string) {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  }

  return (
    <div className="relative pb-24">
      {/* Ambient Top Glow */}
      <div className="ambient-glow" />

      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-mono text-slate-400" aria-label="Breadcrumb">
          <Link to="/agents" className="hover:text-indigo-400 transition-colors">
            Agents
          </Link>
          <span>/</span>
          <Link to={`/categories/${agent.categorySlug}`} className="hover:text-indigo-400 transition-colors">
            {agent.category}
          </Link>
          <span>/</span>
          <span className="text-slate-200 font-semibold">{agent.name}</span>
        </nav>

        {/* Hero Header Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 mt-6 border-white/10 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-5">
              <AgentLogo agent={agent} size="xl" />

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
                    {agent.name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-xs font-mono font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-active" />
                    {agent.status}
                  </span>
                  {agent.openSource && (
                    <span className="badge-indigo rounded-full px-3 py-0.5 text-xs font-mono font-medium">
                      Open Source
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  {agent.description}
                </p>

                {agent.creator && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <span>Creator:</span>
                    <span className="text-white font-semibold">{agent.creator}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Top Action Buttons */}
            <div className="flex flex-wrap md:flex-col gap-2.5 flex-shrink-0">
              {agent.github && (
                <a
                  href={agent.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-102"
                >
                  <GithubIcon className="h-4 w-4" />
                  Official GitHub
                </a>
              )}

              {agent.website && (
                <a
                  href={agent.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Official Website
                </a>
              )}

              {agent.documentation && (
                <a
                  href={agent.documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Documentation
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Sections Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Info Column */}
          <div className="md:col-span-2 space-y-8">
            {/* Section 1: In-Depth Overview (300+ words) */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2 mb-4">
                <FileText className="h-4 w-4 text-indigo-400" />
                In-Depth Overview & System Architecture
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {extendedInfo.longDescription.split("\n\n").map((paragraph, idx) => (
                  <p key={idx} className="text-slate-300 leading-relaxed">
                    {renderMarkdownText(paragraph)}
                  </p>
                ))}
              </div>
            </div>

            {/* Section 2: Real-World Use Cases */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                  <Zap className="h-4 w-4 text-cyan-400" />
                  Primary Real-World Use Cases
                </h2>
                <span className="badge-cyan text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold">
                  {extendedInfo.useCases.length} Applications
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-5">
                Practical scenarios and production workflows powered by {agent.name}.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {extendedInfo.useCases.map((useCase, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-[#070b13] p-4 flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-white font-heading flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                          {useCase.title}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {useCase.description}
                      </p>
                    </div>
                    {useCase.badge && (
                      <div className="mt-3 pt-2 border-t border-white/5 flex justify-end">
                        <span className="badge-indigo text-[10px] font-mono px-2 py-0.5 rounded-md">
                          {useCase.badge}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Tech Stack & Framework Matrix */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                <Cpu className="h-4 w-4 text-indigo-400" />
                Technologies & Frameworks
              </h2>
              <div className="mt-4 space-y-4">
                {agent.frameworks.length > 0 && (
                  <div>
                    <span className="text-xs font-mono uppercase text-slate-400">
                      Orchestration Frameworks
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {agent.frameworks.map((fw) => (
                        <span key={fw} className="badge-indigo rounded-xl px-3.5 py-1.5 text-xs font-mono font-semibold">
                          {fw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {agent.technologies.length > 0 && (
                  <div>
                    <span className="text-xs font-mono uppercase text-slate-400">
                      Core Technologies
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {agent.technologies.map((tech) => (
                        <span key={tech} className="rounded-xl border border-white/10 bg-slate-800/80 px-3.5 py-1.5 text-xs font-mono text-slate-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar Metadata */}
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono mb-4">
                Specification Details
              </h3>
              <div className="space-y-4 text-xs font-mono">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Category:</span>
                  <Link to={`/categories/${agent.categorySlug}`} className="text-indigo-400 hover:underline">
                    {agent.category}
                  </Link>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Status:</span>
                  <span className="text-slate-200 capitalize">{agent.status}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">License:</span>
                  <span className="text-emerald-400">{agent.openSource ? "Open Source (MIT/Apache)" : "Proprietary"}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Slug:</span>
                  <span className="text-slate-300">{agent.slug}</span>
                </div>
              </div>
            </div>

            {/* Official Repo Direct Link Card */}
            {agent.github && (
              <div className="glass-card rounded-2xl p-6 text-center border-indigo-500/30">
                <GithubIcon className="h-8 w-8 text-indigo-400 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-white font-heading">
                  Official GitHub Repository
                </h3>
                <p className="text-xs text-slate-400 mt-1 mb-4">
                  Inspect the official source code, star the project, and contribute on GitHub.
                </p>
                <a
                  href={agent.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 py-2.5 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
                >
                  <GithubIcon className="h-4 w-4" />
                  Open GitHub Repository
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Related Agents */}
        {relatedAgents.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white font-heading">
                Related {agent.category} Agents
              </h2>
              <Link
                to={`/categories/${agent.categorySlug}`}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
              >
                View Category ({agent.category}) →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedAgents.map((a, i) => (
                <AgentCard key={a.slug} agent={a} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
