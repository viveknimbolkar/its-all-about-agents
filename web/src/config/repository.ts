export const repositoryConfig = {
  owner: "viveknimbolkar",
  repository: "its-all-about-agents",
  branch: "main",
  get baseUrl() {
    return `https://github.com/${this.owner}/${this.repository}`;
  },
  get treeUrl() {
    return `${this.baseUrl}/tree/${this.branch}`;
  },
  get blobUrl() {
    return `${this.baseUrl}/blob/${this.branch}`;
  },
  websiteUrl: "https://viveknimbolkar.github.io/its-all-about-agents",
};

export function getAgentGitHubUrl(categoryDir: string, agentDirOrSlug: string): string {
  const fileName = agentDirOrSlug.endsWith(".md") ? agentDirOrSlug : `${agentDirOrSlug}.md`;
  return `${repositoryConfig.blobUrl}/agents/${categoryDir}/${fileName}`;
}

export function getCategoryGitHubUrl(categoryDir: string): string {
  return `${repositoryConfig.treeUrl}/agents/${categoryDir}`;
}
