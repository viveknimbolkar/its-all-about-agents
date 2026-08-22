import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Globe,
  BookOpen,
  Cpu,
  Zap,
  FileText,
  Star,
  Layers,
  Workflow,
  Sparkles,
  Activity,
  Terminal,
  Copy,
  Check,
  Boxes,
  Database,
  BrainCircuit,
} from "lucide-react";
import { getAgentBySlug, getAgentsByCategory } from "../utils/data";
import { getAgentExtendedInfo } from "../utils/agentDetails";
import { useGitHubStars } from "../utils/githubStars";
import { AgentCard } from "../components/AgentCard";
import { GithubIcon } from "../components/icons/GithubIcon";
import { AgentLogo } from "../components/AgentLogo";

export function AgentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const agent = slug ? getAgentBySlug(slug) : undefined;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (agent) {
      document.title = `${agent.name} — Technical Architecture & Deep Specification`;
    }
    return () => {
      document.title = "It's All About Agents — Open AI Agent Directory";
    };
  }, [agent]);

  if (!agent) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-white font-heading">Agent Not Found</h1>
        <p className="mt-3 text-sm text-slate-400">
          The requested agent portfolio could not be found in the catalog.
        </p>
        <Link
          to="/agents"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </Link>
      </div>
    );
  }

  const relatedAgents = getAgentsByCategory(agent.categorySlug)
    .filter((a) => a.slug !== agent.slug)
    .slice(0, 3);

  const extendedInfo = getAgentExtendedInfo(agent);
  const { formatted: formattedStars } = useGitHubStars(agent);

  // Compute rich specification attributes
  const primaryLanguage = (() => {
    const commonLangs = ["Python", "TypeScript", "JavaScript", "Rust", "Go", "C++", "C#", "Java", "Swift", "Kotlin", "Ruby", "PHP"];
    for (const tech of agent.technologies) {
      const found = commonLangs.find((l) => tech.toLowerCase().includes(l.toLowerCase()));
      if (found) return found;
    }
    return agent.technologies[0] || "Python / TypeScript";
  })();

  const primaryFramework = (() => {
    if (agent.frameworks.length > 0 && agent.frameworks[0] !== "Custom Framework") {
      return agent.frameworks[0];
    }
    return "Autonomous Core";
  })();

  const autonomyTier = (() => {
    if (agent.categorySlug === "multi-agent-systems") {
      return "L4 Collaborative";
    }
    if (["coding-agents", "automation-agents", "cybersecurity-agents", "devops-agents", "research-agents", "data-agents"].includes(agent.categorySlug)) {
      return "L3 Autonomous";
    }
    return "L2 Plan & Execute";
  })();

  const interfaceMode = (() => {
    const all = [...agent.tags, ...agent.technologies].map((t) => t.toLowerCase());
    if (all.some((t) => t.includes("terminal") || t.includes("cli"))) return "Terminal CLI";
    if (all.some((t) => t.includes("ide") || t.includes("vs code") || t.includes("extension"))) return "IDE Extension";
    if (all.some((t) => t.includes("browser") || t.includes("playwright") || t.includes("web-scraping"))) return "Headless Browser";
    if (all.some((t) => t.includes("voice") || t.includes("telephony") || t.includes("speech") || t.includes("audio"))) return "Voice & Audio Stream";
    if (all.some((t) => t.includes("gui") || t.includes("webui") || t.includes("ui"))) return "Web GUI";
    return "API & CLI Engine";
  })();

  const deploymentMode = (() => {
    if (!agent.openSource) return "Cloud SaaS / API";
    const all = [...agent.tags, ...agent.technologies].map((t) => t.toLowerCase());
    if (all.some((t) => t.includes("local") || t.includes("ollama") || t.includes("offline"))) return "Local / Air-Gapped";
    if (all.some((t) => t.includes("docker") || t.includes("kubernetes") || t.includes("k8s"))) return "Docker / Kubernetes";
    return "Self-Hosted / CLI";
  })();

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

      <div className="mx-auto max-w-5xl px-5 pt-8 sm:px-8 lg:px-10 relative z-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400" aria-label="Breadcrumb">
          <Link to="/agents" className="hover:text-indigo-400 transition-colors">
            Agents
          </Link>
          <span>/</span>
          <Link to={`/categories/${agent.categorySlug}`} className="hover:text-indigo-400 transition-colors">
            {agent.category}
          </Link>
          <span>/</span>
          <span className="text-slate-200 font-semibold truncate max-w-[200px]">{agent.name}</span>
        </nav>

        {/* Hero Header Card */}
        <div className="glass-card rounded-3xl p-5 sm:p-8 md:p-10 mt-6 border-white/10 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 min-w-0 flex-1">
              <div className="flex-shrink-0">
                <AgentLogo agent={agent} size="xl" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-heading">
                    {agent.name}
                  </h1>
                  {agent.openSource && (
                    <span className="badge-indigo rounded-full px-3 py-0.5 text-xs font-mono font-medium">
                      Open Source
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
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
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto flex-shrink-0">
              {agent.github && (
                <a
                  href={agent.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-102"
                >
                  <GithubIcon className="h-4 w-4 flex-shrink-0" />
                  <span>Official GitHub</span>
                  {formattedStars && (
                    <span className="rounded-md bg-black/20 px-1.5 py-0.5 text-[11px] font-mono text-amber-300">
                      ★ {formattedStars}
                    </span>
                  )}
                </a>
              )}

              {agent.website && (
                <a
                  href={agent.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Official Website</span>
                </a>
              )}

              {agent.documentation && (
                <a
                  href={agent.documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Documentation</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Sections Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Main Info Column */}
          <div className="md:col-span-2 space-y-6 sm:space-y-8">
            {/* Section 1: Executive Overview & Genesis */}
            <div className="glass-card rounded-2xl p-5 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2 font-mono">
                <FileText className="h-3.5 w-3.5" />
                Comprehensive Profile
              </div>
              <h2 className="text-base sm:text-xl font-bold text-white font-heading mb-4">
                Executive Overview & System Genesis
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {extendedInfo.longDescription.split("\n\n").map((paragraph, idx) => (
                  <p key={idx} className="text-slate-300 leading-relaxed">
                    {renderMarkdownText(paragraph)}
                  </p>
                ))}
              </div>
            </div>

            {/* Section 2: System Architecture & Core Mechanics */}
            {extendedInfo.architecturePillars && extendedInfo.architecturePillars.length > 0 && (
              <div className="glass-card rounded-2xl p-5 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2 font-mono">
                  <Layers className="h-3.5 w-3.5" />
                  Engineering Specification
                </div>
                <h2 className="text-base sm:text-xl font-bold text-white font-heading mb-5">
                  System Architecture & Core Mechanics
                </h2>

                <div className="space-y-4">
                  {extendedInfo.architecturePillars.map((pillar, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-[#070b13] p-4.5 transition-colors hover:border-cyan-500/40"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs sm:text-sm font-bold text-white font-heading flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 font-mono text-[11px]">
                            {idx + 1}
                          </span>
                          {pillar.title}
                        </span>
                        <span className="badge-cyan text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold">
                          {pillar.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-7">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 3: Autonomous Execution Lifecycle */}
            {extendedInfo.executionLifecycle && extendedInfo.executionLifecycle.length > 0 && (
              <div className="glass-card rounded-2xl p-5 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2 font-mono">
                  <Activity className="h-3.5 w-3.5" />
                  Operational Protocol
                </div>
                <h2 className="text-base sm:text-xl font-bold text-white font-heading mb-5">
                  Autonomous Execution Lifecycle
                </h2>

                <div className="relative border-l border-white/10 pl-6 space-y-6 ml-3">
                  {extendedInfo.executionLifecycle.map((step) => (
                    <div key={step.step} className="relative">
                      <span className="absolute -left-[31px] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-amber-500/40 bg-slate-900 text-amber-400 font-mono text-xs font-bold">
                        {step.step}
                      </span>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h3 className="text-xs sm:text-sm font-bold text-white font-heading">
                          {step.title}
                        </h3>
                        <span className="badge-amber text-[10px] font-mono px-2 py-0.5 rounded-md">
                          {step.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 4: Key Technical Capabilities & Differentiators (Stacked Layout) */}
            {extendedInfo.keyCapabilities && extendedInfo.keyCapabilities.length > 0 && (
              <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-1.5 font-mono">
                    <Sparkles className="h-4 w-4 text-indigo-400" />
                    Autonomous Features
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
                    Key Technical Capabilities & Differentiators
                  </h2>
                </div>

                {/* Stacked Vertical Rows Layout */}
                <div className="space-y-3.5">
                  {extendedInfo.keyCapabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-[#080d1a]/90 p-4.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-500/40 hover:bg-[#0b1224] transition-all duration-200 group"
                    >
                      <div className="flex items-start gap-3.5 flex-1">
                        <div className="flex items-center justify-center h-7 w-7 rounded-full border border-indigo-500/30 bg-indigo-500/10 shrink-0 mt-0.5 group-hover:bg-indigo-500/20 group-hover:border-indigo-400/50 transition-colors">
                          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug group-hover:text-indigo-300 transition-colors font-heading">
                            {cap.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {cap.description}
                          </p>
                        </div>
                      </div>
                      {cap.tag && (
                        <div className="shrink-0 self-end sm:self-center pl-10 sm:pl-0">
                          <span className="inline-flex items-center rounded-lg border border-indigo-500/30 bg-[#101830] px-3.5 py-1.5 text-xs font-mono text-indigo-300 font-semibold tracking-wide shadow-sm">
                            {cap.tag}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 5: Integration Ecosystem & Deployment */}
            {extendedInfo.integrationEcosystem && (
              <div className="glass-card rounded-2xl p-5 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2 font-mono">
                  <Workflow className="h-3.5 w-3.5" />
                  Ecosystem Pipeline
                </div>
                <h2 className="text-base sm:text-xl font-bold text-white font-heading mb-4">
                  Integration & Deployment Topology
                </h2>
                <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {extendedInfo.integrationEcosystem.split("\n\n").map((paragraph, idx) => (
                    <p key={idx} className="text-slate-300 leading-relaxed">
                      {renderMarkdownText(paragraph)}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Section 6: Real-World Use Cases & Practical Workflows (Stacked Layout) */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-1.5 font-mono">
                    <Zap className="h-4 w-4 text-cyan-400" />
                    Practical Workflows
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
                    Primary Production Workflows & Use Cases
                  </h2>
                </div>
                <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-cyan-400 self-start sm:self-auto shadow-sm">
                  {extendedInfo.useCases.length} Workflows
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 -mt-2">
                Representative production tasks and automation scenarios powered by {agent.name}.
              </p>

              {/* Stacked Vertical Rows Layout */}
              <div className="space-y-3.5">
                {extendedInfo.useCases.map((useCase, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-[#080d1a]/90 p-4.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-500/40 hover:bg-[#0b1224] transition-all duration-200 group"
                  >
                    <div className="flex items-start gap-3.5 flex-1">
                      <div className="flex items-center justify-center h-7 w-7 rounded-full border border-emerald-500/30 bg-emerald-500/10 shrink-0 mt-0.5 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/50 transition-colors">
                        <Check className="h-4 w-4 text-emerald-400 stroke-[2.5]" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight leading-snug group-hover:text-cyan-300 transition-colors font-heading">
                          {useCase.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {useCase.description}
                        </p>
                      </div>
                    </div>
                    {useCase.badge && (
                      <div className="shrink-0 self-end sm:self-center pl-10 sm:pl-0">
                        <span className="inline-flex items-center rounded-lg border border-indigo-500/30 bg-[#101830] px-3.5 py-1.5 text-xs font-mono text-indigo-300 font-semibold tracking-wide shadow-sm">
                          {useCase.badge}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Section 7: Tech Stack & Architectural Ecosystem Matrix */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-1.5 font-mono">
                    <Cpu className="h-4 w-4 text-indigo-400" />
                    Ecosystem Matrix
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-heading">
                    Technical Stack & Architectural Layers
                  </h2>
                </div>
                <span className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-mono font-semibold text-indigo-300 self-start sm:self-auto shadow-sm">
                  Multi-Tier Architecture
                </span>
              </div>

              {/* 4-Tier Architectural Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Layer 1: Foundation Models & AI Engines */}
                <div className="rounded-2xl border border-white/10 bg-[#080d1a]/90 p-5 sm:p-6 flex flex-col justify-between hover:border-purple-500/40 transition-all duration-200">
                  <div>
                    <div className="flex items-center gap-2 text-purple-400 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                      <BrainCircuit className="h-4 w-4" />
                      <span>1. Reasoning & Models</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {agent.technologies.filter(t => {
                        const l = t.toLowerCase();
                        return l.includes("openai") || l.includes("anthropic") || l.includes("gpt") || l.includes("claude") || l.includes("gemini") || l.includes("deepseek") || l.includes("model") || l.includes("vision") || l.includes("llm") || l.includes("pytorch") || l.includes("vlm") || l.includes("whisper");
                      }).length > 0 ? (
                        agent.technologies.filter(t => {
                          const l = t.toLowerCase();
                          return l.includes("openai") || l.includes("anthropic") || l.includes("gpt") || l.includes("claude") || l.includes("gemini") || l.includes("deepseek") || l.includes("model") || l.includes("vision") || l.includes("llm") || l.includes("pytorch") || l.includes("vlm") || l.includes("whisper");
                        }).map(t => (
                          <span key={t} className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-mono text-purple-300 font-medium">
                            {t}
                          </span>
                        ))
                      ) : (
                        <span className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-mono text-purple-300 font-medium">
                          Foundation LLM Compatible
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono">Cognitive & Perception Engines</span>
                  </div>
                </div>

                {/* Layer 2: Core Runtime & Execution */}
                <div className="rounded-2xl border border-white/10 bg-[#080d1a]/90 p-5 sm:p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-200">
                  <div>
                    <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                      <Terminal className="h-4 w-4" />
                      <span>2. Execution & Runtime</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {agent.technologies.filter(t => {
                        const l = t.toLowerCase();
                        return l.includes("python") || l.includes("typescript") || l.includes("javascript") || l.includes("rust") || l.includes("go") || l.includes("adb") || l.includes("playwright") || l.includes("docker") || l.includes("tree-sitter") || l.includes("ast") || l.includes("shell") || l.includes("terminal") || l.includes("touch") || l.includes("cuda");
                      }).length > 0 ? (
                        agent.technologies.filter(t => {
                          const l = t.toLowerCase();
                          return l.includes("python") || l.includes("typescript") || l.includes("javascript") || l.includes("rust") || l.includes("go") || l.includes("adb") || l.includes("playwright") || l.includes("docker") || l.includes("tree-sitter") || l.includes("ast") || l.includes("shell") || l.includes("terminal") || l.includes("touch") || l.includes("cuda");
                        }).map(t => (
                          <span key={t} className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-300 font-medium">
                            {t}
                          </span>
                        ))
                      ) : (
                        <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-300 font-medium">
                          {primaryLanguage} Runtime
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono">Execution Sandboxes & Bridges</span>
                  </div>
                </div>

                {/* Layer 3: Orchestration & Frameworks */}
                <div className="rounded-2xl border border-white/10 bg-[#080d1a]/90 p-5 sm:p-6 flex flex-col justify-between hover:border-indigo-500/40 transition-all duration-200">
                  <div>
                    <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                      <Boxes className="h-4 w-4" />
                      <span>3. Orchestration Engine</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {agent.frameworks.length > 0 ? (
                        agent.frameworks.map(fw => (
                          <span key={fw} className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-mono text-indigo-300 font-medium">
                            {fw}
                          </span>
                        ))
                      ) : (
                        <span className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-mono text-indigo-300 font-medium">
                          Autonomous Core Engine
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono">Agent Lifecycle & Pipelines</span>
                  </div>
                </div>

                {/* Layer 4: Connectors & Protocols */}
                <div className="rounded-2xl border border-white/10 bg-[#080d1a]/90 p-5 sm:p-6 flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-200">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider mb-3">
                      <Database className="h-4 w-4" />
                      <span>4. Connectors & Protocols</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {agent.technologies.filter(t => {
                        const l = t.toLowerCase();
                        return l.includes("git") || l.includes("api") || l.includes("rest") || l.includes("sql") || l.includes("db") || l.includes("vector") || l.includes("redis") || l.includes("sqlite") || l.includes("postgres") || l.includes("fastapi") || l.includes("graphql") || l.includes("cloud");
                      }).length > 0 ? (
                        agent.technologies.filter(t => {
                          const l = t.toLowerCase();
                          return l.includes("git") || l.includes("api") || l.includes("rest") || l.includes("sql") || l.includes("db") || l.includes("vector") || l.includes("redis") || l.includes("sqlite") || l.includes("postgres") || l.includes("fastapi") || l.includes("graphql") || l.includes("cloud");
                        }).map(t => (
                          <span key={t} className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300 font-medium">
                            {t}
                          </span>
                        ))
                      ) : (
                        <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300 font-medium">
                          Standard API Protocols
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-mono">Interfaces & Data Stores</span>
                  </div>
                </div>
              </div>

              {/* Supported Platforms & Runtimes Strip */}
              <div className="rounded-2xl border border-white/10 bg-[#080d1a]/90 p-5 sm:p-6">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3 font-semibold">
                  Runtime Platforms
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1527] px-3.5 py-1.5 text-xs font-mono text-slate-300">
                    <span>🍏</span> macOS
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1527] px-3.5 py-1.5 text-xs font-mono text-slate-300">
                    <span>🐧</span> Linux
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1527] px-3.5 py-1.5 text-xs font-mono text-slate-300">
                    <span>🪟</span> Windows
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1527] px-3.5 py-1.5 text-xs font-mono text-slate-300">
                    <span>🐳</span> OCI Containers
                  </span>
                  {agent.categorySlug === "automation-agents" && (agent.technologies.some(t => t.toLowerCase().includes("android") || t.toLowerCase().includes("mobile") || t.toLowerCase().includes("adb")) || agent.slug.includes("appagent")) && (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono text-emerald-300 font-semibold">
                      <span>📱</span> Android
                    </span>
                  )}
                </div>
              </div>

              {/* Interactive Quickstart CLI Terminal Widget */}
              <div className="rounded-2xl border border-indigo-500/30 bg-[#050811] overflow-hidden shadow-xl">
                <div className="flex items-center justify-between px-5 py-3 bg-[#0d1425] border-b border-white/10">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-slate-300 font-semibold">
                    <Terminal className="h-4 w-4 text-indigo-400" />
                    <span>Quickstart Command</span>
                  </div>
                  <button
                    onClick={() => {
                      const cmd = agent.github ? `git clone ${agent.github}.git && cd ${agent.slug}` : `pip install ${agent.slug}`;
                      navigator.clipboard.writeText(cmd);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 hover:bg-white/10 px-3 py-1 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto space-y-1">
                  <div className="text-slate-500"># Clone repository and navigate to folder</div>
                  <div className="text-emerald-400">
                    <span className="text-indigo-400 select-none">$ </span>
                    {agent.github ? `git clone ${agent.github}.git && cd ${agent.slug}` : `pip install ${agent.slug}`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Specifications */}
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-4 pb-2 border-b border-white/10 flex items-center justify-between">
                <span>Specification Details</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  {agent.status === "experimental" ? "Experimental" : "Active"}
                </span>
              </h3>
              <div className="space-y-3.5 text-xs font-mono">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">Category:</span>
                  <Link to={`/categories/${agent.categorySlug}`} className="text-indigo-400 hover:underline font-semibold">
                    {agent.category}
                  </Link>
                </div>

                {agent.creator && (
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-slate-400">Creator / Org:</span>
                    <span className="text-slate-200 font-semibold text-right truncate max-w-[160px]">{agent.creator}</span>
                  </div>
                )}

                {primaryLanguage && (
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-slate-400">Primary Language:</span>
                    <span className="text-cyan-400 font-medium">{primaryLanguage}</span>
                  </div>
                )}

                {primaryFramework && (
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-slate-400">Framework:</span>
                    <span className="text-indigo-300 font-medium text-right truncate max-w-[160px]">{primaryFramework}</span>
                  </div>
                )}

                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">Autonomy Tier:</span>
                  <span className="text-purple-400 font-semibold">{autonomyTier}</span>
                </div>

                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">Interface:</span>
                  <span className="text-slate-300">{interfaceMode}</span>
                </div>

                {formattedStars && (
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-slate-400">GitHub Stars:</span>
                    <span className="text-amber-400 font-bold flex items-center gap-1 font-mono">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {formattedStars} Stars
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">License:</span>
                  <span className="text-emerald-400 font-medium">
                    {agent.openSource ? "Open Source (MIT/Apache)" : "Proprietary / SaaS"}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Deployment:</span>
                  <span className="text-slate-300">{deploymentMode}</span>
                </div>
              </div>
            </div>

            {/* Official Repo Direct Link Card */}
            {agent.github && (
              <div className="glass-card rounded-2xl p-5 sm:p-6 text-center border-indigo-500/30">
                <GithubIcon className="h-8 w-8 text-indigo-400 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-white font-heading">
                  Official GitHub Repository
                </h3>
                <p className="text-xs text-slate-400 mt-2 mb-4">
                  Inspect the official source code, star the project, and contribute on GitHub.
                </p>
                <a
                  href={agent.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 py-2.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity shadow-lg shadow-indigo-600/30"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>Open GitHub Repository</span>
                  {formattedStars && (
                    <span className="font-mono text-amber-300 font-bold text-[11px]">
                      ★ {formattedStars}
                    </span>
                  )}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Related Agents */}
        {relatedAgents.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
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
