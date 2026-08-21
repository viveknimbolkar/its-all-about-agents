import { useState } from "react";
import type { Agent } from "../types";
import { agentLogoRegistry } from "../config/agentLogos";

interface AgentLogoProps {
  agent: Agent;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  sm: "h-7 w-7 text-[10px] rounded-lg",
  md: "h-10 w-10 text-xs rounded-xl",
  lg: "h-12 w-12 text-sm rounded-xl",
  xl: "h-16 w-16 sm:h-20 sm:w-20 text-xl sm:text-2xl rounded-2xl",
};

/**
 * Resolves the official logo URL for an agent.
 * 
 * Order of priority:
 * 1. Explicit `logo` specified in agent README YAML frontmatter
 * 2. Curated/Manual `agentLogoRegistry[slug]`
 * 3. Official domain favicon (if dedicated website exists)
 * 4. Fallback to null (which renders the stylized gradient monogram)
 */
export function getAgentLogoUrl(agent: Agent): string | null {
  // 1. Manual YAML override
  if (agent.logo) return agent.logo;

  // 2. Curated official logo registry
  if (agentLogoRegistry[agent.slug]) {
    return agentLogoRegistry[agent.slug];
  }

  // 3. Official dedicated website favicon (ignoring generic hosting/docs subdomains)
  if (agent.website && !agent.website.includes("github.com")) {
    try {
      const url = new URL(agent.website.startsWith("http") ? agent.website : `https://${agent.website}`);
      return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=128`;
    } catch {
      // ignore invalid URLs
    }
  }

  return null;
}

export function AgentLogo({ agent, size = "lg", className = "" }: AgentLogoProps) {
  const [imageError, setImageError] = useState(false);
  const logoUrl = getAgentLogoUrl(agent);

  const containerSize = sizeClasses[size];

  // If a valid logo URL is found and hasn't errored
  if (logoUrl && !imageError) {
    return (
      <div
        className={`relative flex flex-shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-slate-900 shadow-md ${containerSize} ${className}`}
      >
        <img
          src={logoUrl}
          alt={`${agent.name} logo`}
          className="h-full w-full object-contain p-1 rounded-[inherit] transition-transform duration-300 group-hover:scale-105"
          onError={() => setImageError(true)}
          loading="lazy"
        />
      </div>
    );
  }

  // Professional fallback: Stylized gradient monogram with clean typography
  return (
    <div
      className={`relative flex flex-shrink-0 items-center justify-center bg-gradient-to-tr from-indigo-600/30 via-slate-800 to-cyan-500/20 border border-white/10 font-bold text-white shadow-md font-heading ${containerSize} ${className}`}
    >
      {agent.name.slice(0, 2).toUpperCase()}
    </div>
  );
}
