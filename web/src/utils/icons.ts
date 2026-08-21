import {
  Code2,
  Search,
  Server,
  Database,
  Zap,
  Bot,
  Palette,
  Headphones,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  "coding-agents": Code2,
  "research-agents": Search,
  "devops-agents": Server,
  "data-agents": Database,
  "productivity-agents": Zap,
  "automation-agents": Bot,
  "creative-agents": Palette,
  "customer-support-agents": Headphones,
  "cybersecurity-agents": Shield,
  "multi-agent-systems": Users,
};

export function getCategoryIcon(categorySlug: string): LucideIcon {
  return categoryIcons[categorySlug] || Bot;
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "active":
      return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    case "experimental":
      return "text-amber-400 bg-amber-400/10 border-amber-400/20";
    case "archived":
      return "text-zinc-400 bg-zinc-400/10 border-zinc-400/20";
    default:
      return "text-zinc-400 bg-zinc-400/10 border-zinc-400/20";
  }
}

export function getStatusDot(status: string): string {
  switch (status) {
    case "active":
      return "bg-emerald-400";
    case "experimental":
      return "bg-amber-400";
    case "archived":
      return "bg-zinc-400";
    default:
      return "bg-zinc-400";
  }
}
