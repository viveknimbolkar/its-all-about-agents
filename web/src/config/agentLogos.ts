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
  "openhands": "https://raw.githubusercontent.com/All-Hands-AI/OpenHands/main/frontend/public/favicon.ico",
  "cline": "https://raw.githubusercontent.com/cline/cline/main/assets/icons/icon128.png",
  "roo-code": "https://raw.githubusercontent.com/RooVetGit/Roo-Code/main/assets/icons/icon128.png",
  "goose": "https://block.github.io/goose/img/logo.svg",
  "pythagora": "https://raw.githubusercontent.com/Pythagora-io/gpt-pilot/main/assets/logo.png",
  "mentat": "https://mentat.ai/favicon.ico",
  "codebuff": "https://codebuff.com/favicon.ico",
  "sweep": "https://sweep.dev/favicon.ico",
  "tabby": "https://raw.githubusercontent.com/TabbyML/tabby/main/assets/logo.png",
  "cody": "https://raw.githubusercontent.com/sourcegraph/cody/main/vscode/resources/cody.svg",

  // Research Agents
  "gpt-researcher": "https://raw.githubusercontent.com/assafelovic/gpt-researcher/master/docs/docs/img/gptr-logo.png",
  "storm": "https://raw.githubusercontent.com/stanford-oval/storm/main/assets/storm_logo.png",
  "elicit": "https://elicit.com/favicon.ico",
  "paperqa": "https://raw.githubusercontent.com/Future-House/paper-qa/main/paper_qa/docs/img/logo.png",
  "chemcrow": "https://raw.githubusercontent.com/ur-whitelab/chemcrow-public/main/assets/chemcrow-logo.png",
  "openperplex": "https://openperplex.com/favicon.ico",
  "scite": "https://scite.ai/favicon.ico",
  "consensus": "https://consensus.app/favicon.ico",
  "chatpdf": "https://www.chatpdf.com/favicon.ico",
  "deep-research": "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",

  // DevOps Agents
  "k8sgpt": "https://raw.githubusercontent.com/k8sgpt-ai/k8sgpt/main/images/banner.png",
  "pr-agent": "https://raw.githubusercontent.com/Codium-ai/pr-agent/main/docs/images/pr_agent_logo.png",
  "komiser": "https://raw.githubusercontent.com/tailwarden/komiser/master/doc/img/komiser.png",
  "kubiya": "https://kubiya.ai/favicon.ico",
  "localstack-ai": "https://raw.githubusercontent.com/localstack/localstack/master/doc/logo.svg",
  "terrascan": "https://runterrascan.io/img/terrascan-logo.svg",
  "devops-gpt": "https://raw.githubusercontent.com/kuang-da/DevOps-GPT/main/docs/images/logo.png",
  "infracost": "https://www.infracost.io/favicon.ico",
  "checkov": "https://www.checkov.io/favicon.ico",

  // Data Agents
  "pandasai": "https://raw.githubusercontent.com/sinaptik-ai/pandas-ai/main/docs/assets/images/pandasai.png",
  "dataherald": "https://raw.githubusercontent.com/Dataherald/dataherald/main/docs/images/dataherald_logo.png",
  "mindsdb": "https://raw.githubusercontent.com/mindsdb/mindsdb/staging/assets/mindsdb_logo.svg",
  "vanna": "https://vanna.ai/img/vanna.svg",
  "wrenai": "https://raw.githubusercontent.com/Canner/WrenAI/main/docs/static/img/wrenai-logo.png",
  "db-gpt": "https://raw.githubusercontent.com/eosphoros-ai/DB-GPT/main/docs/assets/images/logo.png",
  "sql-coder": "https://defog.ai/favicon.ico",
  "open-interpreter": "https://openinterpreter.com/favicon.ico",
  "duckdb-nsql": "https://motherduck.com/favicon.ico",
  "chatchat": "https://raw.githubusercontent.com/chatchat-space/Langchain-Chatchat/master/docs/img/logo.png",

  // Productivity Agents
  "autogpt": "https://github.com/Significant-Gravitas.png?size=128",
  "agentgpt": "https://raw.githubusercontent.com/reworkd/AgentGPT/main/next/public/logo.svg",
  "babyagi": "https://raw.githubusercontent.com/yoheinakajima/babyagi/main/docs/babyagi-logo.png",
  "fabric": "https://raw.githubusercontent.com/danielmiessler/fabric/main/assets/fabric_logo.png",
  "gpt-engineer": "https://gptengineer.app/favicon.ico",
  "khoj": "https://khoj.dev/favicon.ico",
  "quivr": "https://quivr.app/favicon.ico",
  "mem": "https://mem.ai/favicon.ico",
  "notion-ai": "https://www.notion.so/front-static/favicon.ico",

  // Automation Agents
  "langflow": "https://raw.githubusercontent.com/langflow-ai/langflow/dev/docs/static/img/logo.png",
  "flowise": "https://raw.githubusercontent.com/FlowiseAI/Flowise/main/packages/ui/public/FlowiseLogo.svg",
  "n8n-ai-agent": "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
  "smolagents": "https://huggingface.co/datasets/huggingface/documentation-images/raw/main/smolagents/logo.png",
  "langgraph": "https://raw.githubusercontent.com/langchain-ai/langgraph/main/docs/static/img/langgraph.png",
  "superagi": "https://superagi.com/assets/images/logo.svg",
  "activepieces": "https://raw.githubusercontent.com/activepieces/activepieces/main/packages/ui/common/src/assets/img/custom/logo.svg",
  "autopr": "https://raw.githubusercontent.com/irgolic/AutoPR/main/docs/assets/logo.png",
  "haystack": "https://raw.githubusercontent.com/deepset-ai/haystack/main/docs/img/haystack_logo.png",
  "semantic-kernel": "https://raw.githubusercontent.com/microsoft/semantic-kernel/main/dotnet/notebooks/resources/sk-banner.png",
  "taskweaver": "https://microsoft.github.io/TaskWeaver/img/logo.svg",
  "browser-use": "https://raw.githubusercontent.com/browser-use/browser-use/main/docs/static/img/logo.png",

  // Creative Agents
  "stable-diffusion-webui": "https://raw.githubusercontent.com/AUTOMATIC1111/stable-diffusion-webui/master/favicon.svg",
  "musicgen": "https://raw.githubusercontent.com/facebookresearch/audiocraft/main/docs/images/audiocraft.png",
  "runwayml": "https://runwayml.com/favicon.ico",
  "comfyui": "https://comfy.org/favicon.ico",
  "whisperx": "https://raw.githubusercontent.com/m-bain/whisperX/main/docs/images/whisperx_logo.png",
  "bark": "https://suno.com/favicon.ico",
  "audiocraft": "https://raw.githubusercontent.com/facebookresearch/audiocraft/main/docs/images/audiocraft.png",
  "foocus": "https://raw.githubusercontent.com/lllyasviel/Fooocus/main/icon.png",

  // Customer Support Agents
  "botpress": "https://raw.githubusercontent.com/botpress/botpress/master/docs/static/img/botpress.svg",
  "rasa": "https://raw.githubusercontent.com/RasaHQ/rasa/main/docs/static/img/rasa.svg",
  "chatwoot": "https://raw.githubusercontent.com/chatwoot/chatwoot/develop/public/brand-assets/logo.svg",
  "typebot": "https://typebot.io/favicon.ico",
  "livekit-agent": "https://livekit.io/favicon.ico",
  "vocode": "https://vocode.dev/favicon.ico",
  "papercups": "https://raw.githubusercontent.com/papercups-io/papercups/master/assets/logo.svg",
  "cal-ai": "https://cal.ai/favicon.ico",

  // Cybersecurity Agents
  "pentestgpt": "https://raw.githubusercontent.com/GreyDGL/PentestGPT/main/assets/logo.png",
  "hackergpt": "https://raw.githubusercontent.com/Hacker-GPT/HackerGPT-2.0/main/public/logo.png",
  "burpgpt": "https://raw.githubusercontent.com/aress31/burpgpt/main/img/icon.png",
  "garak": "https://docs.garak.ai/favicon.ico",
  "pyrit": "https://azure.github.io/PyRIT/favicon.ico",
  "vigil": "https://raw.githubusercontent.com/deadbits/vigil-llm/main/docs/img/logo.png",
  "recon-ng": "https://raw.githubusercontent.com/lanmaster53/recon-ng/master/data/icon.png",
  "snort-agent": "https://www.snort.org/favicon.ico",
  "nuclei-ai": "https://raw.githubusercontent.com/projectdiscovery/nuclei/main/static/nuclei-logo.png",

  // Multi-Agent Systems
  "crewai": "https://raw.githubusercontent.com/crewAIInc/crewAI/main/docs/images/crewai_logo.png",
  "metagpt": "https://raw.githubusercontent.com/geekan/MetaGPT/main/docs/image/metagpt_logo.png",
  "autogen": "https://raw.githubusercontent.com/microsoft/autogen/main/website/static/img/flaml.svg",
  "chatdev": "https://raw.githubusercontent.com/OpenBMB/ChatDev/main/misc/logo.png",
  "camel": "https://raw.githubusercontent.com/camel-ai/camel/master/misc/logo.png",
  "dify": "https://raw.githubusercontent.com/langgenius/dify/main/web/public/logo/logo-site.png",
  "openai-swarm": "https://raw.githubusercontent.com/openai/swarm/main/assets/swarm_logo.png",
  "autogen-studio": "https://microsoft.github.io/autogen/img/ag.svg",
  "phidata": "https://agno.com/favicon.ico",
  "agentverse": "https://docs.agentverse.ai/favicon.ico",
  "agency-swarm": "https://raw.githubusercontent.com/VRSEN/agency-swarm/main/assets/logo.png",
  "gpteam": "https://raw.githubusercontent.com/10xGenAI/gpteam/main/assets/logo.png",
};
