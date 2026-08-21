import { useState, useEffect } from "react";
import type { Agent } from "../types";
import starsData from "../generated/githubStars.json";

const liveStarsMap: Record<string, string> = starsData as Record<string, string>;

/**
 * Format numbers into friendly strings: 169500 -> "169.5k", 8400 -> "8.4k", 750 -> "750"
 */
export function formatStars(count: number | undefined): string {
  if (!count || count <= 0) return "";
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return count.toString();
}

/**
 * Extract GitHub owner/repo from URL
 */
export function extractGitHubRepo(url: string | undefined): string | null {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  return match ? `${match[1]}/${match[2]}` : null;
}

/**
 * Get formatted star string for an agent slug
 */
export function getAgentStars(slug: string): string | undefined {
  const val = liveStarsMap[slug];
  if (val && val !== "repo not found" && !val.includes("error")) {
    return val;
  }
  return undefined;
}

/**
 * Hook to get star count with exact generated stars + live fallback
 */
export function useGitHubStars(agent: Agent | undefined): {
  stars: number | undefined;
  formatted: string;
} {
  const slug = agent?.slug || "";
  const initial = getAgentStars(slug) || "";
  const [formatted, setFormatted] = useState<string>(initial);

  useEffect(() => {
    if (initial) {
      setFormatted(initial);
      return;
    }

    if (!agent?.github) return;

    const repo = extractGitHubRepo(agent.github);
    if (!repo) return;

    // Check localStorage cache
    const cacheKey = `gh_stars_${repo}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
          setFormatted(parsed.formatted);
          return;
        }
      }
    } catch (e) {}

    // Fetch from shields.io (rate-limit free)
    fetch(`https://img.shields.io/github/stars/${repo}.json`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Failed to fetch");
      })
      .then((data) => {
        const starVal = data.value || data.message;
        if (starVal && starVal !== "repo not found") {
          setFormatted(starVal);
          try {
            localStorage.setItem(
              cacheKey,
              JSON.stringify({
                formatted: starVal,
                timestamp: Date.now(),
              })
            );
          } catch (e) {}
        }
      })
      .catch(() => {});
  }, [agent?.github, slug, initial]);

  return {
    stars: undefined,
    formatted,
  };
}
