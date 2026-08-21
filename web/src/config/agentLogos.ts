/**
 * Curated & Manual Logo Registry
 * 
 * Allows exact, official logos (SVG or high-res PNG) for agents, avoiding
 * personal GitHub user photos.
 * 
 * To customize or add a logo for any agent, simply add or edit its slug below:
 * e.g. "my-agent": "/logos/my-agent.svg" or "https://..."
 */
export const agentLogoRegistry: Record<string, string> = {
  // Coding Agents
  "swe-agent": "https://raw.githubusercontent.com/princeton-nlp/SWE-agent/main/assets/swe-agent-banner.png",
  "aider": "https://aider.chat/assets/icons/favicon.svg",
  "continue": "https://raw.githubusercontent.com/continuedev/continue/main/docs/static/img/logo.png",

  // Research Agents
  "gpt-researcher": "https://raw.githubusercontent.com/assafelovic/gpt-researcher/master/docs/docs/img/gptr-logo.png",
  "storm": "https://raw.githubusercontent.com/stanford-oval/storm/main/assets/storm_logo.png",
  "elicit": "https://elicit.com/favicon.ico",

  // DevOps Agents
  "k8sgpt": "https://raw.githubusercontent.com/k8sgpt-ai/k8sgpt/main/images/banner.png",
  "pr-agent": "https://raw.githubusercontent.com/Codium-ai/pr-agent/main/docs/images/pr_agent_logo.png",
  "komiser": "https://raw.githubusercontent.com/tailwarden/komiser/master/doc/img/komiser.png",

  // Data Agents
  "pandasai": "https://raw.githubusercontent.com/sinaptik-ai/pandas-ai/main/docs/assets/images/pandasai.png",
  "dataherald": "https://raw.githubusercontent.com/Dataherald/dataherald/main/docs/images/dataherald_logo.png",
  "mindsdb": "https://raw.githubusercontent.com/mindsdb/mindsdb/staging/assets/mindsdb_logo.svg",

  // Productivity Agents
  "autogpt": "https://github.com/Significant-Gravitas.png?size=128",
  "agentgpt": "https://raw.githubusercontent.com/reworkd/AgentGPT/main/next/public/logo.svg",
  "babyagi": "https://raw.githubusercontent.com/yoheinakajima/babyagi/main/docs/babyagi-logo.png",

  // Automation Agents
  "langflow": "https://raw.githubusercontent.com/langflow-ai/langflow/dev/docs/static/img/logo.png",
  "flowise": "https://raw.githubusercontent.com/FlowiseAI/Flowise/main/packages/ui/public/FlowiseLogo.svg",
  "n8n-ai-agent": "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",

  // Creative Agents
  "stable-diffusion-webui": "https://raw.githubusercontent.com/AUTOMATIC1111/stable-diffusion-webui/master/favicon.svg",
  "musicgen": "https://raw.githubusercontent.com/facebookresearch/audiocraft/main/docs/images/audiocraft.png",
  "runwayml": "https://runwayml.com/favicon.ico",

  // Customer Support Agents
  "botpress": "https://raw.githubusercontent.com/botpress/botpress/master/docs/static/img/botpress.svg",
  "rasa": "https://raw.githubusercontent.com/RasaHQ/rasa/main/docs/static/img/rasa.svg",
  "chatwoot": "https://raw.githubusercontent.com/chatwoot/chatwoot/develop/public/brand-assets/logo.svg",

  // Cybersecurity Agents
  "pentestgpt": "https://raw.githubusercontent.com/GreyDGL/PentestGPT/main/assets/logo.png",
  "hackergpt": "https://raw.githubusercontent.com/Hacker-GPT/HackerGPT-2.0/main/public/logo.png",
  "burpgpt": "https://raw.githubusercontent.com/aress31/burpgpt/main/img/icon.png",

  // Multi-Agent Systems
  "crewai": "https://raw.githubusercontent.com/crewAIInc/crewAI/main/docs/images/crewai_logo.png",
  "metagpt": "https://raw.githubusercontent.com/geekan/MetaGPT/main/docs/image/metagpt_logo.png",
  "autogen": "https://raw.githubusercontent.com/microsoft/autogen/main/website/static/img/flaml.svg",
};
