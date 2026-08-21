import { Link } from "react-router-dom";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Agent } from "../types";
import { GithubIcon } from "./icons/GithubIcon";
import { AgentLogo } from "./AgentLogo";

interface AgentCardProps {
  agent: Agent;
  index?: number;
}

export function AgentCard({ agent, index = 0 }: AgentCardProps) {
  const officialRepo = agent.github || agent.website;

  return (
    <div
      className="glass-card group relative flex flex-col rounded-2xl p-6 transition-all duration-300 overflow-hidden"
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      {/* Ambient Corner Accent */}
      <div className="absolute top-0 right-0 h-28 w-28 bg-gradient-to-bl from-indigo-500/10 via-cyan-500/5 to-transparent rounded-bl-full pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-50" />

      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <AgentLogo agent={agent} size="lg" />
            {agent.featured && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] text-black shadow-sm z-10" title="Featured Agent">
                ★
              </span>
            )}
          </div>
          <div>
            <Link
              to={`/agents/${agent.slug}`}
              className="text-base font-bold text-white transition-colors group-hover:text-indigo-400 flex items-center gap-1.5 font-heading"
            >
              {agent.name}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-indigo-400" />
            </Link>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] font-medium text-indigo-300 font-mono">
                {agent.category}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              {agent.creator && (
                <span className="text-[11px] text-slate-400 truncate max-w-[120px]">
                  {agent.creator}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1">
          <span className={`h-1.5 w-1.5 rounded-full ${agent.status === "active" ? "bg-emerald-400 pulse-active" : "bg-amber-400"}`} />
          <span className="text-[10px] font-mono capitalize text-slate-400">
            {agent.status}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-slate-300 flex-1">
        {agent.description}
      </p>

      {/* Tags & Frameworks */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {agent.frameworks.slice(0, 1).map((fw) => (
          <span
            key={fw}
            className="badge-indigo rounded-lg px-2 py-0.5 text-[10px] font-medium font-mono"
          >
            {fw}
          </span>
        ))}
        {agent.technologies.slice(0, 2).map((tech) => (
          <span
            key={tech}
            className="rounded-lg border border-white/10 bg-slate-800/60 px-2 py-0.5 text-[10px] font-medium text-slate-300 font-mono"
          >
            {tech}
          </span>
        ))}
        {agent.openSource && (
          <span className="badge-emerald rounded-lg px-2 py-0.5 text-[10px] font-medium font-mono">
            Open Source
          </span>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
        <Link
          to={`/agents/${agent.slug}`}
          className="text-xs font-semibold text-indigo-400 transition-colors hover:text-indigo-300 flex items-center gap-1"
        >
          Explore Agent
        </Link>
        {officialRepo && (
          <a
            href={officialRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/60 px-2.5 py-1 text-[11px] font-medium text-slate-400 transition-colors hover:border-white/20 hover:bg-slate-800 hover:text-white"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${agent.name} official ${agent.github ? "GitHub repository" : "website"}`}
          >
            {agent.github ? <GithubIcon className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
            <span>{agent.github ? "GitHub" : "Website"}</span>
          </a>
        )}
      </div>
    </div>
  );
}
