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
  websiteUrl: "https://viveknimbolkar.github.io/its-all-about-agents",
};

export function getAgentGitHubUrl(categoryDir: string, agentDir: string): string {
  return `${repositoryConfig.treeUrl}/agents/${categoryDir}/${agentDir}`;
}

export function getCategoryGitHubUrl(categoryDir: string): string {
  return `${repositoryConfig.treeUrl}/agents/${categoryDir}`;
}
