import { useEffect, useState } from "react";
import { Sparkles, Copy, Check, FileCode2 } from "lucide-react";
import { repositoryConfig } from "../config/repository";
import { GithubIcon } from "../components/icons/GithubIcon";

export function ContributePage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Contribute an AI Agent — It's All About Agents";
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, []);

  function copyCode(text: string, index: number) {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  }

  const steps = [
    {
      num: "01",
      title: "Select or Create a Category",
      desc: "Choose an existing category folder (e.g. `coding-agents/`, `research-agents/`) or propose a new one.",
      code: "mkdir -p coding-agents/my-awesome-agent",
    },
    {
      num: "02",
      title: "Copy the Standard Agent Template",
      desc: "Use our pre-configured template with YAML frontmatter metadata and documentation sections.",
      code: "cp templates/agent/README.md coding-agents/my-awesome-agent/README.md",
    },
    {
      num: "03",
      title: "Fill in Metadata & Documentation",
      desc: "Add your agent's name, capabilities, architecture diagram, tech stack, and links.",
    },
    {
      num: "04",
      title: "Regenerate the Index",
      desc: "Run the TypeScript generator script to update the website's data.",
      code: "npx tsx scripts/generate-agent-index.ts",
    },
    {
      num: "05",
      title: "Open a Pull Request",
      desc: "Push your branch and open a PR. Once merged, GitHub Actions automatically deploys your agent to the live website.",
      code: "git checkout -b add-agent/my-awesome-agent\ngit add .\ngit commit -m 'feat: add my-awesome-agent'\ngit push origin add-agent/my-awesome-agent",
    },
  ];

  return (
    <div className="relative pb-24">
      <div className="ambient-glow" />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full badge-emerald px-3 py-1 text-xs font-mono font-medium mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            Join the Catalog
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
            Contribute an AI Agent
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Adding a new AI agent to the open catalog takes under 5 minutes. Follow the standard procedure below.
          </p>
        </div>

        {/* Steps List */}
        <div className="mt-12 space-y-6">
          {steps.map((s, i) => (
            <div key={s.num} className="glass-card rounded-2xl p-6 transition-all">
              <div className="flex items-start gap-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 font-bold font-mono text-xs">
                  {s.num}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-white font-heading">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {s.desc}
                  </p>

                  {s.code && (
                    <div className="mt-3 relative rounded-xl border border-white/10 bg-[#070b13] p-3 font-mono text-xs text-slate-300">
                      <pre className="overflow-x-auto whitespace-pre-wrap">{s.code}</pre>
                      <button
                        onClick={() => copyCode(s.code, i)}
                        className="absolute top-2.5 right-2.5 rounded-lg border border-white/10 bg-slate-800 p-1.5 text-slate-400 hover:text-white transition-colors"
                        title="Copy to clipboard"
                      >
                        {copiedIndex === i ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Required YAML Schema block */}
        <div className="glass-card rounded-3xl p-8 mt-10">
          <h2 className="text-lg font-bold text-white font-heading mb-2 flex items-center gap-2">
            <FileCode2 className="h-5 w-5 text-indigo-400" />
            Standard Frontmatter Specification
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            Every agent `README.md` must start with this frontmatter block:
          </p>

          <div className="rounded-2xl border border-white/10 bg-[#070b13] p-4 font-mono text-xs text-indigo-300 leading-relaxed overflow-x-auto">
            <pre>{`---
name: Agent Name
slug: agent-name
category: Category Name
description: One-line concise description of what the agent does.
creator: Creator Name or Organization
frameworks:
  - LangGraph
  - CrewAI
technologies:
  - Python
  - OpenAI
tags:
  - coding
  - developer-tools
status: active
openSource: true
website: https://agent-website.com
github: https://github.com/owner/repo
documentation: https://docs.agent.com
featured: false
---`}</pre>
          </div>
        </div>

        {/* CTA Footer */}
        <div className="glass-card rounded-3xl p-8 mt-8 text-center border-indigo-500/30">
          <h2 className="text-xl font-bold text-white font-heading">
            Ready to submit?
          </h2>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            Fork the repository, add your agent directory, and submit a PR!
          </p>
          <a
            href={repositoryConfig.baseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-102"
          >
            <GithubIcon className="h-4 w-4" />
            Fork & Create Pull Request
          </a>
        </div>
      </div>
    </div>
  );
}
