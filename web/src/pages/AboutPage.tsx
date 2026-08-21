import { useEffect } from "react";
import { Sparkles, GitBranch } from "lucide-react";
import { repositoryConfig } from "../config/repository";
import { GithubIcon } from "../components/icons/GithubIcon";

export function AboutPage() {

  useEffect(() => {
    document.title = "Architecture & About — It's All About Agents";
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, []);

  return (
    <div className="relative pb-24">
      <div className="ambient-glow" />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full badge-cyan px-3 py-1 text-xs font-mono font-medium mb-3">
            <GitBranch className="h-3.5 w-3.5" />
            Static Architecture
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
            How It Works
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            An open architecture connecting a developer-friendly GitHub monorepo with an automated static web portfolio.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {/* Core Philosophy */}
          <div className="glass-card rounded-3xl p-8">
            <h2 className="text-xl font-bold text-white font-heading mb-3">
              1. The Monorepo is the Source of Truth
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Instead of maintaining a separate CMS or cloud database, every agent is documented as a markdown file with standardized YAML frontmatter inside the repository. Adding an agent is as simple as creating a pull request.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#070b13] p-5">
                <GithubIcon className="h-5 w-5 text-indigo-400 mb-2" />
                <h3 className="text-sm font-bold text-white font-heading">GitHub Monorepo</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Developers can clone, browse code, run tests, and contribute agents using Git.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#070b13] p-5">
                <Sparkles className="h-5 w-5 text-cyan-400 mb-2" />
                <h3 className="text-sm font-bold text-white font-heading">Static Web UI</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Fast search, interactive multi-facet filtering, and responsive portfolio presentation.
                </p>
              </div>
            </div>
          </div>

          {/* Automated Workflow Diagram */}
          <div className="glass-card rounded-3xl p-8">
            <h2 className="text-xl font-bold text-white font-heading mb-4">
              2. Automated Build Pipeline
            </h2>
            <div className="space-y-4 font-mono text-xs">
              {[
                { step: "01", title: "Add Agent Directory", desc: "Create <category>/<agent-slug>/README.md with YAML metadata." },
                { step: "02", title: "Generate JSON Index", desc: "Run `npx tsx scripts/generate-agent-index.ts` to parse YAML into `agents.json`." },
                { step: "03", title: "Build Static Assets", desc: "Vite + Tailwind CSS compiles a static Single Page App." },
                { step: "04", title: "GitHub Pages Deploy", desc: "GitHub Actions deploys the `/dist` bundle on every merge to main." },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-4 rounded-xl border border-white/5 bg-slate-900/60 p-4">
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 font-bold">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-bold text-white text-sm">{s.title}</h3>
                    <p className="text-slate-400 text-xs mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Standards & Guidelines Link */}
          <div className="glass-card rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-indigo-500/30">
            <div>
              <h2 className="text-lg font-bold text-white font-heading">
                Explore AI Agent Standard Procedures
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Read our comprehensive guidelines on agent lifecycle, safety boundaries, and evaluation.
              </p>
            </div>
            <a
              href={`${repositoryConfig.treeUrl}/docs/agent-standards.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20 whitespace-nowrap"
            >
              Read docs/agent-standards.md
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
