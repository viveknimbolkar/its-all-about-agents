import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { repositoryConfig } from "../config/repository";
import { GithubIcon } from "./icons/GithubIcon";
import { getStats } from "../utils/data";

export function Footer() {
  const stats = getStats();

  return (
    <footer className="border-t border-white/10 bg-[#02050e] relative z-10" role="contentinfo">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400">
                <Sparkles className="h-4 w-4 text-cyan-400" />
              </div>
              <span className="text-base font-extrabold text-white font-heading">
                It's All About Agents
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              The open, transparent catalog of autonomous AI agents. Powered by GitHub as the single source of truth.
            </p>
            <div className="flex items-center gap-2 pt-1 font-mono text-[11px] text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 pulse-active" />
              <span>{stats.totalAgents}+ Agents Verified</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link to="/agents" className="text-slate-400 hover:text-white transition-colors">
                  All Agents Directory
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-slate-400 hover:text-white transition-colors">
                  Domain Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  Repository Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Developers & PRs
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link to="/contribute" className="text-slate-400 hover:text-white transition-colors">
                  Submit an Agent (PR)
                </Link>
              </li>
              <li>
                <a
                  href={repositoryConfig.baseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                >
                  <GithubIcon className="h-3 w-3" />
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={`${repositoryConfig.baseUrl}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Report Missing Agent
                </a>
              </li>
            </ul>
          </div>

          {/* Standards */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Specifications
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a
                  href={`${repositoryConfig.treeUrl}/docs/agent-standards.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  docs/agent-standards.md
                </a>
              </li>
              <li>
                <a
                  href={`${repositoryConfig.treeUrl}/AGENTS.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  AGENTS.md Guidelines
                </a>
              </li>
              <li>
                <a
                  href={`${repositoryConfig.treeUrl}/templates/agent/README.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  YAML Template
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} It's All About Agents · MIT License</p>
          <p className="flex items-center gap-1">
            Built by{" "}
            <a
              href="https://github.com/viveknimbolkar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white underline-offset-2 hover:underline"
            >
              Vivek Nimbolkar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
