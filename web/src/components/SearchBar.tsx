import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft, Sparkles } from "lucide-react";
import { searchAgents, getAllAgents } from "../utils/data";
import type { Agent } from "../types";
import { AgentLogo } from "./AgentLogo";

export function SearchBar() {
  const totalCount = getAllAgents().length;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Agent[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !open && !(e.target instanceof HTMLInputElement))) {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    if (query.trim()) {
      const found = searchAgents(query).slice(0, 7);
      setResults(found);
      setSelectedIndex(0);
    } else {
      setResults([]);
    }
  }, [query]);

  function handleSelect(agent: Agent) {
    navigate(`/${agent.slug}`);
    setOpen(false);
    setQuery("");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      handleSelect(results[selectedIndex]);
    }
  }

  return (
    <>
      {/* Quick Search Button */}
      <button
        onClick={() => setOpen(true)}
        className="group relative flex h-9 items-center gap-2.5 rounded-xl border border-white/10 bg-slate-900/80 px-3 text-xs text-slate-400 transition-all duration-200 hover:border-indigo-500/40 hover:bg-slate-900 hover:text-slate-200"
        aria-label="Search agents (⌘K or / to open)"
      >
        <Search className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
        <span className="hidden sm:inline">Search AI agents...</span>
        <span className="sm:hidden">Search</span>
        <div className="flex items-center gap-0.5">
          <kbd className="hidden rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 sm:inline">
            ⌘K
          </kbd>
          <kbd className="hidden rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 lg:inline">
            /
          </kbd>
        </div>
      </button>

      {/* Spotlight Command Palette Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 p-4 pt-[12vh] backdrop-blur-md animate-fade-in"
          onClick={() => {
            setOpen(false);
            setQuery("");
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Search agents"
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b101b] shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className="relative flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-5 w-5 text-indigo-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search across 30+ AI agents, frameworks, skills (e.g. SWE-Agent, CrewAI, Python)..."
                className="flex-1 bg-transparent text-sm font-medium text-white placeholder-slate-500 outline-none"
                aria-label="Search query"
              />
              <kbd className="rounded-lg border border-white/10 bg-slate-800 px-2 py-1 text-[11px] font-mono text-slate-400">
                ESC
              </kbd>
            </div>

            {/* Live Search Results */}
            {results.length > 0 && (
              <ul className="max-h-[380px] overflow-y-auto p-2.5 space-y-1" role="listbox">
                {results.map((agent, i) => (
                  <li
                    key={agent.slug}
                    role="option"
                    aria-selected={i === selectedIndex}
                    className={`group flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-3 transition-all duration-150 ${
                      i === selectedIndex
                        ? "bg-indigo-600/20 text-white border border-indigo-500/40 shadow-inner"
                        : "text-slate-300 hover:bg-slate-800/60"
                    }`}
                    onClick={() => handleSelect(agent)}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <AgentLogo agent={agent} size="sm" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{agent.name}</span>
                          <span className="badge-indigo text-[10px] rounded-md px-1.5 py-0.5">
                            {agent.category}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-400 mt-0.5">
                          {agent.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pl-3 flex-shrink-0">
                      <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                        {agent.frameworks[0] || agent.technologies[0]}
                      </span>
                      <CornerDownLeft className="h-3.5 w-3.5 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {query.trim() && results.length === 0 && (
              <div className="py-12 text-center text-slate-400">
                <p className="text-sm">No AI agents found for "<span className="text-white">{query}</span>"</p>
                <p className="text-xs text-slate-500 mt-1">Try searching for "coding", "research", or "python"</p>
              </div>
            )}

            {!query.trim() && (
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  Popular Suggestions
                </div>
                <div className="flex flex-wrap gap-2">
                  {["SWE-Agent", "CrewAI", "MetaGPT", "Aider", "PandasAI", "AutoGPT", "K8sGPT", "Langflow"].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#070b13] px-4 py-2 text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span><kbd className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">↑</kbd> <kbd className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">↓</kbd> to navigate</span>
                <span><kbd className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">↵</kbd> to select</span>
              </div>
              <span className="font-mono text-indigo-400">{totalCount} agents indexed</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
