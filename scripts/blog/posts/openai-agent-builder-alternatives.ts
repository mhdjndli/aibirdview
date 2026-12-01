// Sources checked 2026-12-01 (official pages unless noted):
// - https://developers.openai.com/api/docs/deprecations : notice Jun 3, 2026, shutdown Nov 30, 2026 for Agent Builder; same dates for "Evals API and dashboard, Datasets, prompt optimizer, and graders" and "/v1/prompts and reusable prompt objects"; replacements "Agents SDK or ChatGPT Workspace Agents"; new self-serve fine-tuning jobs restricted from May 7, 2026 and ending Dec 15, 2026
// - https://developers.openai.com/changelog : Jun 3, 2026, "Announced the deprecation of reusable prompt objects, the Evals platform, and Agent Builder."
// - https://openai.com/index/introducing-agentkit/ : AgentKit launched Oct 6, 2025; Jun 3, 2026 banner: winding down Agent Builder and Evals, unavailable from Nov 30, 2026; points to Agents SDK and Workspace Agents; no shutdown banner for ChatKit, Connector Registry or Guardrails
// - https://developers.openai.com/api/docs/guides/chatkit : "Agent Builder shut down on November 30, 2026. ChatKit remains available."; workflow-ID apps must move to a custom server integration
// - https://developers.openai.com/api/docs/guides/agent-builder/migrate-from-agent-builder : exported TypeScript/Python code "targets the Agents SDK"; without an export, rebuild from requirements; Agents API option on an OpenAI-managed harness; Workspace Agents need ChatGPT Business, Enterprise or Edu, and deterministic workflows "may not migrate faithfully"
// - https://community.openai.com/t/deprecation-notice-evals-will-be-shut-down-on-november-30th-2026/1385537 : Promptfoo recommended; Promptfoo config or JSONL export
// - https://github.com/openai/openai-agents-python and https://github.com/openai/openai-agents-js : MIT, Python and TypeScript, MCP tools, handoffs, guardrails, sessions, tracing, human-in-the-loop; Python supports 100+ other LLMs
// - https://n8n.io/pricing/ : Starter EUR 20/mo billed annually (2.5K executions), Pro EUR 50/mo (10K), Business EUR 667/mo; trial 1,000 executions, no card; Community Edition free self-hosted; AI Agent node, MCP server trigger and client
// - https://github.com/n8n-io/n8n : Sustainable Use License (fair-code)
// - https://zapier.com/pricing and https://zapier.com/l/agents-pricing : Free 100 tasks/mo; Pro from $19.99/mo annual or $29.99 monthly; all plans include basic Agents access; Zapier MCP on all plans
// - https://zapier.com/agents : agents connect to 9,000+ apps
// - https://www.make.com/en/ai-agents and https://www.make.com/en/pricing : AI Agents available on all plans; free plan 1,000 credits/mo
// - https://www.gumloop.com/blog/introducing-the-solo-and-team-plans-on-gumloop : Pro $37/mo with 20K credits (pricing page did not load for us)
// - https://www.lindy.ai/pricing : Free $0 with $50 of credits lasting 7 days; Team from $29.99/mo with 3,000 credits; MCP support; model choice per task
// - https://relevanceai.com/docs/get-started/pricing : Free plan retired; Pro $19/mo annual or $29 monthly, 2,500 actions; Team $234/mo annual
// - https://github.com/crewAIInc/crewAI and https://www.crewai.com/pricing : MIT, MCP and A2A; AMP Basic free with 50 workflow executions/mo; Enterprise custom
// - https://github.com/langchain-ai/langgraph and https://www.langchain.com/pricing : MIT; LangSmith Developer $0 (5K traces), Plus $39/seat/mo
// - https://github.com/langgenius/dify and https://dify.ai/pricing : Dify Open Source License (Apache 2.0 with conditions); Sandbox free 200 message credits; Professional $590/yr; self-host free; MCP tools
// - https://github.com/langflow-ai/langflow : MIT, self-hostable, deploy flows as MCP servers
// - https://flowiseai.com/sunset : Flowise code freeze Jul 29, 2026, end of life Aug 31, 2026
// - https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio : $200/mo for 25,000 Copilot Credits or pay-as-you-go
// - https://github.com/google/adk-python and https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform : ADK Apache 2.0; Vertex AI Agent Builder became Gemini Enterprise Agent Platform (Apr 22, 2026)
// - https://code.claude.com/docs/en/agent-sdk/overview : Claude Agent SDK, Python and TypeScript, tools, hooks, subagents, MCP; API key auth
// Left out (could not verify): whether OpenAI deletes old workflow data, Make's US plan prices, n8n US-dollar prices, Gumloop's current free plan, Zapier Agents activity limits.
import type { Post } from "../types";

const post: Post = {
  slug: "openai-agent-builder-alternatives",
  title: "OpenAI Agent Builder Alternatives: What Replaced It After the November 30 Shutdown, and 10 Tools to Switch To",
  excerpt:
    "OpenAI shut down Agent Builder and the Evals dashboard on November 30, 2026. Here is exactly what closed, what still works, OpenAI's official migration path, and the best alternatives grouped by how you want to build: no-code, open source or code.",
  seoTitle: "OpenAI Agent Builder Alternatives (2026): 10 Options",
  seoDescription:
    "OpenAI Agent Builder shut down Nov 30, 2026. What replaces it, how to migrate, and 10 alternatives like n8n, Zapier and Dify, with prices checked Dec 2026.",
  metaKeywords:
    "openai agent builder alternatives, openai agent builder, openai agent builder shutdown, agentkit alternative, agent builder deprecated, openai evals shutdown, openai agents sdk, chatgpt workspace agents, n8n vs openai agent builder, open source agent builder, no code ai agent builder, best ai agent builder, migrate from agent builder, chatkit agent builder",
  categories: ["guides", "news"],
  body: [
    { p: "**OpenAI shut down Agent Builder on November 30, 2026, together with the Evals dashboard, Datasets and reusable prompt objects. OpenAI's replacements are the open-source Agents SDK for code and ChatGPT Workspace Agents for no-code builders on Business, Enterprise or Edu plans. If you want another visual builder, n8n is the best overall alternative, Zapier Agents the easiest, and Dify the best open-source pick.** ChatKit, Guardrails and the Connector Registry still work." },
    { p: "Everything about the shutdown comes from OpenAI's deprecations page, migration guide and changelog; prices come from each vendor's pricing page or docs. All were checked on December 1, 2026. We did not build test agents for this guide." },
    { logos: ["n8n", "zapier-ai", "make", "dify", "langflow", "crewai", "langchain", "lindy"] },

    { h2: "What happened to OpenAI Agent Builder" },
    { table: {
      head: ["Product", "Status", "OpenAI's suggested replacement"],
      rows: [
        ["Agent Builder (visual canvas)", "Shut down Nov 30, 2026", "Agents SDK, Workspace Agents or the Agents API"],
        ["Evals API and dashboard, Datasets, prompt optimizer, graders", "Shut down Nov 30, 2026", "Promptfoo (export as config or JSONL)"],
        ["/v1/prompts and reusable prompt objects", "Shut down Nov 30, 2026", "Keep prompts in your own code"],
        ["ChatKit (embeddable chat UI)", "Still available", "Connect it to your own server instead of a workflow ID"],
        ["Guardrails, Connector Registry", "No shutdown announced", "No change"],
        ["Self-serve fine-tuning", "New jobs end Dec 15, 2026", "Plan around it now"],
      ],
    } },
    { p: "OpenAI launched Agent Builder as part of AgentKit on October 6, 2025, and announced the wind-down on June 3, 2026, giving about six months' notice. The AgentKit page now says Agent Builder and Evals \"will no longer be available on the OpenAI platform\" from November 30, 2026. OpenAI doesn't say whether old workflow data is deleted." },

    { h2: "How to migrate from Agent Builder" },
    { ol: [
      "**Find your exported code.** Agent Builder's Code button exported each workflow as TypeScript or Python, and OpenAI says \"the exported code targets the Agents SDK.\" If you exported before November 30, that is your starting point.",
      "**No export? Rebuild from your notes.** The builder is gone, so OpenAI's guide says to rebuild from your workflow requirements and configuration: list each agent, its instructions, tools, guardrails and the branching logic.",
      "**Pick a target.** Developers: the Agents SDK (Python or TypeScript). Non-developers on ChatGPT Business, Enterprise or Edu: Workspace Agents. Long-running jobs on OpenAI's managed Codex harness: the Agents API. Anyone wanting a visual canvas or other models: one of the alternatives below.",
      "**Fix ChatKit embeds.** Chat widgets that pointed at an Agent Builder workflow ID must switch to a custom server integration, meaning your own backend runs the agent and ChatKit talks to it.",
      "**Move prompt objects into code.** Anything calling /v1/prompts needs its prompts stored in your app or a prompt tool.",
      "**Replace evals.** OpenAI recommends Promptfoo. [Langfuse](/tools/langfuse) and [Braintrust](/tools/braintrust) also run datasets and scoring.",
      "**Test side by side.** Run the same 20-50 real inputs through the new version and compare outputs before switching users over.",
    ] },
    { p: "One warning from OpenAI's guide: workflows built on strict, deterministic branching \"may not migrate faithfully\" to a Workspace Agent, which decides its own steps. For fixed if-this-then-that logic, the Agents SDK or a workflow tool like n8n is safer." },

    { h2: "Quick picks" },
    { ul: [
      "**Stay on OpenAI, in code:** [OpenAI Agents SDK](https://github.com/openai/openai-agents-python), free and MIT licensed.",
      "**Best visual alternative overall:** [n8n](/tools/n8n), self-hostable with an AI Agent node.",
      "**Easiest no-code agents:** [Zapier Agents](/tools/zapier-ai), with 9,000+ app connections.",
      "**Best budget visual automation:** [Make](/tools/make), AI Agents on every plan including free.",
      "**Best open-source agent builder:** [Dify](/tools/dify), closest to Agent Builder's canvas plus chat UI.",
      "**Best free open-source canvas:** [Langflow](/tools/langflow).",
      "**Best AI assistant that does the work for you:** [Lindy](/tools/lindy).",
      "**Best for marketing and ops teams:** [Gumloop](/tools/gumloop) or [Relevance AI](/tools/relevance-ai).",
      "**Best code frameworks:** [LangGraph](/tools/langchain) for control, [CrewAI](/tools/crewai) for multi-agent crews.",
    ] },

    { h2: "Agent Builder alternatives compared" },
    { table: {
      head: ["Tool", "Best for", "Free plan", "Paid from", "Standout"],
      rows: [
        ["OpenAI Agents SDK", "Developers staying with OpenAI", "Free, MIT (pay for API use)", "API usage only", "Direct target of Agent Builder exports"],
        ["[n8n](/tools/n8n)", "Visual workflows with agents", "Self-hosted Community Edition", "€20/mo yearly (Starter cloud)", "AI Agent node, MCP client and server"],
        ["[Zapier Agents](/tools/zapier-ai)", "Non-technical teams", "100 tasks/mo, basic Agents", "$19.99/mo yearly (Pro)", "9,000+ apps"],
        ["[Make](/tools/make)", "Budget visual automation", "1,000 credits/mo", "Credit-based plans", "AI Agents on all plans"],
        ["[Dify](/tools/dify)", "Open-source LLM apps", "Sandbox, 200 message credits; free self-host", "$590/yr (Professional)", "Canvas plus chat UI and RAG"],
        ["[Langflow](/tools/langflow)", "Free open-source canvas", "Free, MIT", "No paid tier listed", "Deploy flows as MCP servers"],
        ["[Lindy](/tools/lindy)", "AI assistants for email and meetings", "$50 of credits for 7 days", "$29.99/mo (Team)", "Model choice per task"],
        ["[Gumloop](/tools/gumloop)", "Ops and marketing workflows", "Check current terms", "$37/mo (Pro)", "Unlimited seats on Pro"],
        ["[Relevance AI](/tools/relevance-ai)", "AI agent teams for sales and support", "Retired", "$19/mo yearly (Pro)", "Bring your own LLM key"],
        ["[CrewAI](/tools/crewai)", "Multi-agent Python apps", "Open source; AMP Basic 50 runs/mo", "Enterprise custom", "MCP and A2A support"],
        ["[LangGraph](/tools/langchain)", "Complex, stateful agents in code", "Open source; LangSmith 5K traces", "$39/seat/mo (LangSmith Plus)", "Fine control over each step"],
      ],
    } },

    { h2: "Stay with OpenAI" },
    { h3: "1. OpenAI Agents SDK: the official replacement" },
    { p: "The [Agents SDK](https://github.com/openai/openai-agents-python) is OpenAI's open-source framework for Python and [TypeScript](https://github.com/openai/openai-agents-js), MIT licensed. It has the same building blocks Agent Builder had on its canvas: agents, handoffs, guardrails, MCP tools, sessions, tracing and human-in-the-loop approvals, plus voice. The Python version can also call 100+ other LLMs." },
    { ul: [
      "**Pricing (Dec 2026):** free; you pay only for model usage.",
      "**Who it's for:** developers, and anyone holding an exported workflow.",
      "**Limits:** it's code. There's no visual editor, and you host and monitor it yourself.",
    ] },
    { p: "**ChatGPT Workspace Agents** are the no-code option inside ChatGPT for Business, Enterprise and Edu workspaces. They suit internal assistants, not customer-facing apps, and connected apps and permissions need a fresh review." },

    { h2: "No-code and low-code visual builders" },
    { h3: "2. n8n: best visual alternative overall" },
    { p: "[n8n](/tools/n8n) is a workflow automation canvas with an AI Agent node, human approval for tool calls, and MCP both as a client and as a trigger. Unlike Agent Builder, it mixes AI steps with hundreds of ordinary app integrations and fixed logic, and you can self-host it." },
    { ul: [
      "**Pricing (Dec 2026):** the self-hosted Community Edition is free. n8n Cloud starts at €20 a month billed yearly for 2,500 executions; Pro is €50 a month. The pricing page lists euros. Trials include 1,000 executions with no card.",
      "**Who it's for:** technical teams that want visual building without lock-in to one model provider.",
      "**Limits:** n8n uses a \"fair-code\" Sustainable Use License, not an OSI open-source license, and there's no free cloud plan.",
    ] },
    { p: "Start with our [n8n AI agent tutorial](/blog/how-to-build-an-ai-agent-with-n8n), and see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) for the full comparison." },

    { h3: "3. Zapier Agents: easiest for non-developers" },
    { p: "[Zapier Agents](/tools/zapier-ai) let you describe a job in plain English and give the agent access to 9,000+ apps. Every Zapier plan includes basic Agents access, and Zapier MCP lets other AI tools trigger Zapier actions." },
    { ul: [
      "**Pricing (Dec 2026):** Free with 100 tasks a month. Pro from $19.99 a month billed yearly, or $29.99 monthly. Premium agent add-ons cost extra.",
      "**Who it's for:** operations and business teams who already live in Zapier.",
      "**Limits:** task-based pricing gets expensive at volume, and you can't self-host.",
    ] },

    { h3: "4. Make: best budget visual automation" },
    { p: "[Make](/tools/make) builds AI Agents inside its visual scenario builder, and they're available on every plan, including the free one with 1,000 credits a month." },
    { ul: [
      "**Pricing (Dec 2026):** free plan with 1,000 credits a month; paid plans scale by credits. Make's pricing page didn't show us US prices, so check it for your region.",
      "**Who it's for:** teams that want detailed visual control at a lower price than Zapier.",
      "**Limits:** credit math takes some learning, and complex scenarios get hard to read.",
    ] },

    { h3: "5. Lindy: best for personal AI assistants" },
    { p: "[Lindy](/tools/lindy) builds agents that handle email, meetings, scheduling and research, with MCP support, computer use, approval gates and a choice of model for each task." },
    { ul: [
      "**Pricing (Dec 2026):** free with $50 of credits that last 7 days; Team from $29.99 a month with 3,000 credits.",
      "**Limits:** credits run out quickly on heavy workflows, and the free plan is really a short trial.",
    ] },

    { h3: "6. Gumloop and Relevance AI: best for ops, marketing and sales teams" },
    { p: "[Gumloop](/tools/gumloop) is a no-code canvas for AI workflows and agents that run on triggers. Its last pricing announcement put Pro at $37 a month with 20,000 credits and unlimited seats; its pricing page wouldn't load for us, so confirm current free-plan terms. [Relevance AI](/tools/relevance-ai) builds teams of AI agents for sales and support; its free plan is retired, and Pro costs $19 a month billed yearly ($29 monthly) for 2,500 actions, with your own LLM key allowed on every plan." },

    { h2: "Open-source visual builders" },
    { h3: "7. Dify: best open-source Agent Builder replacement" },
    { p: "[Dify](/tools/dify) combines a visual workflow canvas, agents with MCP tools, knowledge bases and a ready-made chat interface, and works with hundreds of models. That makes it the closest match to Agent Builder plus ChatKit in one product." },
    { ul: [
      "**Pricing (Dec 2026):** self-hosting is free. Dify Cloud has a free Sandbox with 200 message credits; Professional is $590 a year.",
      "**Limits:** the Dify Open Source License is Apache 2.0 with extra conditions, so read it before offering Dify as a hosted service.",
    ] },
    { h3: "8. Langflow: best free open-source canvas" },
    { p: "[Langflow](/tools/langflow) is an MIT-licensed visual builder for agents and RAG flows. You can self-host it or use a free cloud account, and deploy any flow as an MCP server." },
    { p: "**Avoid Flowise for new projects:** after Workday acquired it, Flowise froze its code on July 29, 2026, and reached end of life on August 31, 2026." },

    { h2: "Code frameworks" },
    { h3: "9. LangGraph: best for complex, stateful agents" },
    { p: "LangGraph, from [LangChain](/tools/langchain), models an agent as a graph of steps with state, retries and human checkpoints, which suits agents that must follow a strict process. It is MIT licensed for Python and JavaScript. LangSmith adds tracing, evals and hosting: the Developer plan is free with 5,000 traces a month, Plus is $39 per seat a month, and self-hosting needs Enterprise." },
    { h3: "10. CrewAI: best for multi-agent teams" },
    { p: "[CrewAI](/tools/crewai) is an MIT-licensed Python framework where you define agents with roles that work together as a crew. It supports MCP and Google's A2A protocol. Its AMP platform has a free Basic tier with 50 workflow executions a month and a visual editor; Enterprise pricing is custom." },
    { h3: "Other frameworks worth a look" },
    { ul: [
      "**[Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview):** runs Claude Code's agent loop from Python or TypeScript with built-in tools, hooks, subagents and MCP. Needs an Anthropic API key.",
      "**[Google ADK](https://github.com/google/adk-python):** Apache 2.0, works with many models, deploys to Google Cloud. Vertex AI Agent Builder is now part of the Gemini Enterprise Agent Platform.",
      "**Microsoft Agent Framework and Copilot Studio:** the MIT-licensed framework reached 1.0 in April 2026; Copilot Studio is the no-code option at $200 a month for 25,000 credits.",
    ] },

    { h2: "How to choose" },
    { ul: [
      "**You exported your workflow code?** Run it on the Agents SDK. It's the shortest path.",
      "**Your team is on ChatGPT Business or Enterprise and the agent is internal?** Try Workspace Agents first.",
      "**You want a canvas again and don't mind hosting?** n8n or Dify.",
      "**Nobody on the team codes?** Zapier Agents, Make or Lindy.",
      "**You want models from more than one provider?** n8n, Dify, Langflow, Make or LangGraph; none ties you to OpenAI.",
      "**Your agent must follow a fixed process?** LangGraph or n8n, not a free-roaming agent.",
      "**You were using OpenAI Evals?** Move to Promptfoo, Langfuse or Braintrust.",
    ] },
    { p: "Our [best AI agents](/blog/best-ai-agents) guide covers ready-made agents if you'd rather not build one at all." },

    { h2: "How we picked" },
    { p: "We read OpenAI's deprecations page, migration guide, changelog and ChatKit docs to confirm exactly what shut down, then checked each alternative's pricing page, documentation and GitHub license on December 1, 2026. We did not build test agents. We favored tools that can replace a visual agent canvas, support MCP or several model providers, and publish clear prices. We flagged Flowise as discontinued and left out prices we couldn't confirm on an official page." },

    { h2: "FAQ" },
    { h3: "Is OpenAI Agent Builder shut down?" },
    { p: "Yes. Agent Builder shut down on November 30, 2026, after OpenAI announced the deprecation on June 3, 2026. The Evals dashboard, Datasets and reusable prompt objects closed the same day." },
    { h3: "What replaced OpenAI Agent Builder?" },
    { p: "OpenAI points developers to the Agents SDK and no-code users to ChatGPT Workspace Agents. Its migration guide also lists the Agents API for long-running sessions on an OpenAI-managed harness." },
    { h3: "Does ChatKit still work?" },
    { p: "Yes. ChatKit remains available, but apps that used an Agent Builder workflow ID must connect ChatKit to their own server running the agent." },
    { h3: "Can I still export my Agent Builder workflows?" },
    { p: "Not anymore; the builder closed on November 30, 2026. If you exported earlier, the TypeScript or Python code targets the Agents SDK. If not, OpenAI says to rebuild from your workflow requirements." },
    { h3: "What is the best alternative to OpenAI Agent Builder?" },
    { p: "n8n is the best visual alternative for most teams because it's self-hostable and works with any model. Zapier Agents is easiest for non-developers, and Dify is the best open-source option." },
    { h3: "What replaced OpenAI Evals?" },
    { p: "OpenAI recommends Promptfoo and offered exports as a Promptfoo config or JSONL results. Langfuse and Braintrust are also popular eval platforms." },
    { h3: "Is there a free open-source alternative to Agent Builder?" },
    { p: "Yes. Langflow (MIT) and self-hosted Dify are free open-source visual builders, and n8n's Community Edition is free to self-host under a fair-code license." },

    { h2: "Bottom line" },
    { p: "Agent Builder is gone, but its parts weren't unique. If you have exported code, finish the job on the Agents SDK. If you want a canvas again, n8n is the strongest all-rounder, Dify the closest open-source match, and Zapier Agents the easiest. Whichever you choose, pick one that isn't tied to a single model provider, so the next shutdown costs you less." },

    { hr: true },
    { p: "Browse more agent builders in the [AI agents category](/categories/agents). Built an agent builder we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
