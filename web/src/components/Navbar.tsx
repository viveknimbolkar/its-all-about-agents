import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bot, Sparkles, Menu, X, Layers, Star } from "lucide-react";
import { repositoryConfig } from "../config/repository";
import { GithubIcon } from "./icons/GithubIcon";
import { SearchBar } from "./SearchBar";

const navLinks = [
  { to: "/agents", label: "Agents", icon: Bot },
  { to: "/categories", label: "Categories", icon: Layers },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [stars, setStars] = useState<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const cachedStars = sessionStorage.getItem("github_repo_stars");
    if (cachedStars !== null) {
      setStars(parseInt(cachedStars, 10));
      return;
    }

    fetch("https://api.github.com/repos/viveknimbolkar/its-all-about-agents")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count);
          sessionStorage.setItem("github_repo_stars", data.stargazers_count.toString());
        }
      })
      .catch(() => {
        // graceful fallback if offline or rate-limited
      });
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
          ? "border-b border-white/10 bg-[#030712]/80 backdrop-blur-2xl py-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
          : "border-b border-transparent bg-transparent py-4"
        }`}
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        aria-label="Main navigation"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 transition-transform duration-200 hover:scale-102"
          aria-label="It's All About Agents - Home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1px] shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#030712]">
              <Sparkles className="h-5 w-5 text-cyan-400 transition-transform duration-300 group-hover:rotate-12" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-white font-heading">
              It's All About Agents
            </span>
            <span className="text-[11px] text-slate-400 font-mono tracking-wider -mt-0.5 hidden sm:inline">
              ai-agent-catalog
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation Pills */}
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-slate-900/60 p-1.5 backdrop-blur-xl md:flex">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.to);
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${isActive
                    ? "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-600/30 font-semibold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-3">
          <SearchBar />

          <a
            href={repositoryConfig.baseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-indigo-500/40 hover:bg-slate-800/80 hover:text-white group"
            aria-label="View source repository on GitHub"
          >
            <GithubIcon className="h-4 w-4 text-slate-300 group-hover:text-white transition-colors" />
            <span>GitHub</span>
            <span className="ml-1 flex items-center gap-1 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300 font-mono">
              <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
              <span>{stars !== null ? stars : 0}</span>
            </span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-white/10 bg-[#090d16]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${isActive
                      ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <a
                href={repositoryConfig.baseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-800/80 py-2.5 text-xs font-medium text-white"
              >
                <GithubIcon className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
