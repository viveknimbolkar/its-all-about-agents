import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Globe,
  BookOpen,
  Cpu,
  Zap,
  CheckCircle2,
  FileText,
  Star,
  Layers,
  Workflow,
  Sparkles,
  Activity,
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

            {/* Section 4: Key Technical Capabilities & Differentiators */}
            {extendedInfo.keyCapabilities && extendedInfo.keyCapabilities.length > 0 && (
              <div className="glass-card rounded-2xl p-5 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2 font-mono">
                  <Sparkles className="h-3.5 w-3.5" />
                  Autonomous Features
                </div>
                <h2 className="text-base sm:text-xl font-bold text-white font-heading mb-5">
                  Key Technical Capabilities & Differentiators
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {extendedInfo.keyCapabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-[#070b13] p-4.5 flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-bold text-white font-heading">
                            {cap.title}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/5 flex justify-end">
                        <span className="badge-indigo text-[10px] font-mono px-2 py-0.5 rounded-md">
                          {cap.tag}
                        </span>
                      </div>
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

            {/* Section 6: Real-World Use Cases */}
            <div className="glass-card rounded-2xl p-5 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1.5 font-mono">
                    <Zap className="h-3.5 w-3.5" />
                    Practical Workflows
                  </div>
                  <h2 className="text-base sm:text-xl font-bold text-white font-heading">
                    Primary Production Workflows & Use Cases
                  </h2>
                </div>
                <span className="badge-cyan text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold self-start sm:self-auto">
                  {extendedInfo.useCases.length} Workflows
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-5">
                Representative production tasks and automation scenarios powered by {agent.name}.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {extendedInfo.useCases.map((useCase, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-[#070b13] p-4.5 flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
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
                      <div className="mt-3.5 pt-2.5 border-t border-white/5 flex justify-end">
                        <span className="badge-indigo text-[10px] font-mono px-2 py-0.5 rounded-md">
                          {useCase.badge}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Section 7: Tech Stack & Framework Matrix */}
            <div className="glass-card rounded-2xl p-5 sm:p-8">
              <h2 className="text-base sm:text-lg font-bold text-white font-heading flex items-start sm:items-center gap-2.5">
                <Cpu className="h-4.5 w-4.5 text-indigo-400 flex-shrink-0 mt-0.5 sm:mt-0" />
                <span>Technologies & Framework Matrix</span>
              </h2>
              <div className="mt-4 space-y-4">
                {agent.frameworks.length > 0 && (
                  <div>
                    <span className="text-[11px] font-mono uppercase text-slate-400">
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
                    <span className="text-[11px] font-mono uppercase text-slate-400">
                      Core Tech Stack
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {agent.technologies.map((t) => (
                        <span key={t} className="rounded-xl border border-white/10 bg-slate-900/80 px-3 py-1.5 text-xs font-mono text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {agent.tags.length > 0 && (
                  <div>
                    <span className="text-[11px] font-mono uppercase text-slate-400">
                      Capabilities & Tags
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {agent.tags.map((tag) => (
                        <span key={tag} className="rounded-lg border border-white/5 bg-slate-900/40 px-2.5 py-1 text-xs text-slate-400">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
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

                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">Deployment:</span>
                  <span className="text-slate-300">{deploymentMode}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Slug:</span>
                  <span className="text-slate-400 text-[11px]">{agent.slug}</span>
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
