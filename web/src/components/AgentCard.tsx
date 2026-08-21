import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Agent } from "../types";
import { GithubIcon } from "./icons/GithubIcon";
import { AgentLogo } from "./AgentLogo";
import { useGitHubStars } from "../utils/githubStars";

interface AgentCardProps {
  agent: Agent;
  index?: number;
}

const categoryAccents: Record<
  string,
  { glow: string; border: string; badge: string }
> = {
  "coding-agents": {
    glow: "from-indigo-500/25 via-violet-500/10",
    border: "group-hover:border-indigo-500/50 hover:shadow-indigo-500/10",
    badge: "badge-indigo",
  },
  "automation-agents": {
    glow: "from-emerald-500/25 via-teal-500/10",
    border: "group-hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    badge: "badge-emerald",
  },
  "multi-agent-systems": {
    glow: "from-purple-500/25 via-indigo-500/10",
    border: "group-hover:border-purple-500/50 hover:shadow-purple-500/10",
    badge: "badge-purple",
  },
  "data-agents": {
    glow: "from-cyan-500/25 via-blue-500/10",
    border: "group-hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    badge: "badge-cyan",
  },
  "research-agents": {
    glow: "from-amber-500/25 via-orange-500/10",
    border: "group-hover:border-amber-500/50 hover:shadow-amber-500/10",
    badge: "badge-amber",
  },
  "cybersecurity-agents": {
    glow: "from-rose-500/25 via-red-500/10",
    border: "group-hover:border-rose-500/50 hover:shadow-rose-500/10",
    badge: "badge-rose",
  },
  "devops-agents": {
    glow: "from-sky-500/25 via-blue-500/10",
    border: "group-hover:border-sky-500/50 hover:shadow-sky-500/10",
    badge: "badge-sky",
  },
  "productivity-agents": {
    glow: "from-teal-500/25 via-emerald-500/10",
    border: "group-hover:border-teal-500/50 hover:shadow-teal-500/10",
    badge: "badge-teal",
  },
  "creative-agents": {
    glow: "from-fuchsia-500/25 via-pink-500/10",
    border: "group-hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/10",
    badge: "badge-pink",
  },
  "customer-support-agents": {
    glow: "from-blue-500/25 via-cyan-500/10",
    border: "group-hover:border-blue-500/50 hover:shadow-blue-500/10",
    badge: "badge-blue",
  },
};

export function AgentCard({ agent, index = 0 }: AgentCardProps) {
  const navigate = useNavigate();
  const officialRepo = agent.github || agent.website;
  const { formatted: formattedStars } = useGitHubStars(agent);
  const accent = categoryAccents[agent.categorySlug] || {
    glow: "from-indigo-500/20 via-cyan-500/5",
    border: "group-hover:border-indigo-500/40",
    badge: "badge-indigo",
  };

  return (
    <div
      onClick={() => navigate(`/${agent.slug}`)}
      className={`glass-card group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 cursor-pointer ${accent.border}`}
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <div>
        {/* Ambient Corner Accent */}
        <div
          className={`absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl ${accent.glow} to-transparent rounded-bl-full pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-40`}
        />

        {/* Card Header */}
        <div className="flex items-start justify-between gap-2.5 relative z-10">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="relative flex-shrink-0">
              <AgentLogo agent={agent} size="lg" />
              {agent.featured && (
                <span
                  className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] text-black shadow-sm z-10 font-bold"
                  title="Featured Agent"
                >
                  ★
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <Link
                to={`/${agent.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="text-base font-bold text-white transition-colors group-hover:text-indigo-300 flex items-center gap-1.5 font-heading"
              >
                <span className="truncate">{agent.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-indigo-400" />
              </Link>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                <span className="text-[11px] font-semibold text-indigo-300 font-mono whitespace-nowrap">
                  {agent.category}
                </span>
                {agent.creator && (
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="h-1 w-1 flex-shrink-0 rounded-full bg-slate-600" />
                    <span className="text-[11px] text-slate-400 truncate max-w-[130px]" title={agent.creator}>
                      {agent.creator}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
          {agent.description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 relative z-10">
        <div>
          {agent.openSource ? (
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono font-medium text-emerald-400">
              Open Source
            </span>
          ) : (
            <span className="rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-0.5 text-[10px] font-mono font-medium text-slate-400">
              Proprietary
            </span>
          )}
        </div>
        {agent.github ? (
          <a
            href={agent.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-amber-500/40 hover:bg-slate-800 hover:text-white z-20"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${agent.name} official GitHub repository`}
          >
            <GithubIcon className="h-3.5 w-3.5 text-slate-300" />
            <span>GitHub</span>
            {formattedStars && (
              <span className="font-mono text-amber-400 font-semibold text-[10px]">
                ★ {formattedStars}
              </span>
            )}
          </a>
        ) : officialRepo ? (
          <a
            href={officialRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/60 px-2.5 py-1 text-[11px] font-medium text-slate-400 transition-colors hover:border-white/20 hover:bg-slate-800 hover:text-white z-20"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${agent.name} official website`}
          >
            <Globe className="h-3 w-3" />
            <span>Website</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
