// Sources checked December 1, 2026 (official pages unless noted):
// - https://opencode.ai/ : "open source coding agent for any model", MIT licensed, built by Anomaly; Desktop app (macOS, Windows, Linux), Terminal UI, mobile app (iPhone, Android), SDK; 200+ LLM providers through Models.dev including local models; free models with no account; OpenCode Go from $10/month; bring your own ChatGPT Plus/Pro or GitHub Copilot subscription; vendor claims 22M developers a month
// - https://api.github.com/repos/anomalyco/opencode : MIT license, 230,430 GitHub stars on Dec 1, 2026
// - https://opencode.ai/docs/ : install via curl, Homebrew, npm, Bun, pnpm, Yarn, AUR, mise; CLI binaries for macOS, Windows, Linux; desktop for macOS, Windows, Linux; web access via `opencode pair`; `/connect` to add providers; MCP servers supported
// - https://opencode.ai/docs/agents/ : built-in primary agents Build (default) and Plan (explores and plans without editing project files); subagents General and Explore; permission rules with allow, ask or deny
// - https://opencode.ai/docs/providers/ : Claude Agent provider "runs Claude Code on your machine" (Claude Code 2.1.248+, `claude auth login`); OpenAI via Sign in with ChatGPT (Plus or Pro); GitHub Copilot via device OAuth; Ollama, LM Studio and vLLM auto-discovery; Azure, Amazon Bedrock, Google Vertex, OpenRouter, xAI and custom endpoints
// - https://opencode.ai/docs/ide/ : extension for VS Code, Cursor, Windsurf and VSCodium; works in any IDE with a terminal
// - https://opencode.ai/docs/zen/ (now describes OpenCode Console) : optional pay-as-you-go credits, priced per 1M tokens; 4.6% + $0.31 processing fee per credit purchase; models hosted in the US and EU; providers generally zero-retention, but OpenAI and Anthropic requests retained 30 days and Google up to 55 days for abuse monitoring; some free models may use data to improve the model
// - https://opencode.ai/docs/go/ : Go $10/month, Go Plus $40/month, Go Teams $20/member/month (2-member minimum); 5-hour limit is 20% of the monthly allowance, weekly limit 50%; models include Grok 4.7, GPT 6 Luna, Claude Haiku 5.5, Gemini 4 Argon, GLM-5.3, Kimi K3, Qwen3.8 Max, DeepSeek V4 Pro, MiniMax M3; paid endpoints that train on request data blocked by default
// - https://opencode.ai/enterprise : SSO through Okta, Microsoft Entra ID, Google Workspace, OIDC or SAML 2.0; volume pricing by contact
// - https://claude.com/pricing : Free (no Claude Code); Pro $20/mo or $17/mo billed annually; Max $100/mo (5x Pro, includes $100/mo API credits); Ultra $200/mo (10x Pro weekly, no 5-hour limit for verified accounts, $200/mo API credits); Team Standard $25 or $20/seat annually, Premium $125 or $100; Enterprise $20/seat/mo plus usage at API rates, 20-seat minimum
// - https://platform.claude.com/docs/en/about-claude/pricing : Opus 5.5 $4/$20 per MTok, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50 (prompts up to 100K tokens), Fable 5.2 $8/$40; no free API tier, $5 minimum credit purchase
// - https://code.claude.com/docs/en/model-config : aliases opus = Opus 5.5, sonnet = Sonnet 5.5, haiku = Haiku 5.5, fable = Fable 5.2; default Opus 5.5 on Pro, Max, Ultra, Team, Enterprise and API; opusplan; effort levels low to max; 1M context default on current models
// - https://code.claude.com/docs/en/overview : terminal, VS Code (and Cursor), JetBrains, desktop app (macOS, Windows, Linux beta), web at claude.ai/code, iOS and Android app; GitHub Actions and GitLab CI; CLAUDE.md (reads AGENTS.md), auto memory, skills, hooks, subagents, background agents, scheduled tasks, Remote Control, Agent SDK, Slack on Team and Enterprise; Bedrock, Google Cloud and Foundry support in CLI, VS Code and JetBrains
// - https://raw.githubusercontent.com/anthropics/claude-code/main/LICENSE.md : "All rights reserved", use subject to Anthropic's Commercial Terms (not open source)
// - https://code.claude.com/docs/en/legal-and-compliance : OAuth for Free/Pro/Max/Ultra/Team/Enterprise is for Claude Code and native Anthropic apps; third parties may not route requests through Free, Pro, Max or Ultra credentials; an end user may sign in to the unmodified Claude Code binary with their own subscription
// - https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access (news) : February 2026 terms clarification that subscription OAuth tokens may not be used in other products
// - https://code.claude.com/docs/en/data-usage : consumer plans train on data only if the setting is on; 5-year retention if allowed, 30 days if not; commercial plans no training, 30-day retention, ZDR for qualified Enterprise; local transcripts kept 30 days in ~/.claude/projects; DISABLE_TELEMETRY opt-out
import type { Post } from "../types";

const post: Post = {
  slug: "opencode-vs-claude-code",
  title: "OpenCode vs Claude Code (2026): Open-Source Agent or Anthropic's Own?",
  excerpt:
    "OpenCode is a free, MIT-licensed coding agent that works with 200+ model providers, local models and existing ChatGPT or Copilot subscriptions. Claude Code is Anthropic's closed-source agent, tuned for Claude and sold through Claude Pro, Max and Ultra. We compare price, models, features, privacy and the subscription rules that decide which one fits.",
  seoTitle: "OpenCode vs Claude Code (2026): Which Coding Agent Wins?",
  seoDescription:
    "OpenCode vs Claude Code: free open-source agent with any model vs Anthropic's Claude-only tool. Prices, models, features and privacy, checked December 2026.",
  metaKeywords:
    "opencode vs claude code, claude code vs opencode, opencode, opencode ai, is opencode free, opencode claude subscription, opencode go pricing, claude code alternative, open source claude code alternative, claude code pricing, opencode with claude max, opencode local models, best terminal coding agent, opencode review",
  categories: ["reviews", "deep-dives"],
  body: [
    { p: "**Short verdict: choose [Claude Code](/tools/claude-code) if you want the strongest Claude-based agent and are happy paying Anthropic $20 to $200 a month for it. Choose [OpenCode](/tools/opencode) if you want a free, open-source agent that runs any model, including local ones, or if you already pay for ChatGPT or GitHub Copilot.** Claude Code only runs Claude models. OpenCode runs more than 200 providers, and it can even drive your installed Claude Code as a provider." },
    { p: "This comparison is based on each project's official documentation, pricing pages, license files and terms, plus news coverage, all checked on December 1, 2026. We did not run hands-on benchmarks. Both tools ship updates weekly, so confirm prices before you buy." },

    { logos: ["opencode", "claude-code"] },

    { h2: "OpenCode vs Claude Code at a glance" },
    { table: {
      head: ["", "OpenCode", "Claude Code"],
      rows: [
        ["**Maker**", "Anomaly (open-source project)", "Anthropic"],
        ["**License**", "MIT, about 230,000 GitHub stars", "Proprietary (\"All rights reserved\")"],
        ["**Price of the tool**", "Free", "Included with Claude Pro and up; no free plan"],
        ["**Models**", "200+ providers, local models, free models", "Claude only: Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2"],
        ["**Use existing subscriptions**", "ChatGPT Plus/Pro, GitHub Copilot, Claude (via Claude Code)", "Claude plans or an Anthropic API key"],
        ["**Own paid plan**", "OpenCode Go from $10/mo; pay-as-you-go Console", "Pro $20/mo, Max $100, Ultra $200"],
        ["**Surfaces**", "Terminal UI, desktop app, mobile app, IDE extension, SDK", "Terminal, VS Code, JetBrains, desktop, web, mobile, Slack"],
        ["**Agents**", "Build and Plan, plus General and Explore subagents", "Plan mode, subagents, background agents, scheduled tasks"],
        ["**Best for**", "Model freedom, local or cheap models, open source", "Deepest Claude integration, cloud sessions, teams on Claude"],
      ],
    } },

    { h2: "What each tool is" },
    { p: "[OpenCode](/tools/opencode) is an open-source coding agent from the team at Anomaly. It ships as a terminal UI, a desktop app for macOS, Windows and Linux, a mobile app for iPhone and Android, and an SDK for scripts and CI. An extension connects it to VS Code, Cursor, Windsurf and VSCodium, and it works in any editor that has a terminal. Its pitch is simple: \"the open source coding agent for any model.\" The repository is MIT-licensed and had about 230,000 GitHub stars on December 1, 2026." },
    { p: "[Claude Code](/tools/claude-code) is Anthropic's agentic coding tool. You start it in a project, describe the job, and it reads the codebase, plans, edits files, runs commands and handles git. It runs in the terminal, in VS Code (the extension also installs in Cursor), in JetBrains IDEs, in the Claude desktop app, on the web at claude.ai/code and in the Claude mobile app. It is not open source: the repository's license file says \"All rights reserved.\" Our [Claude Code guide](/blog/how-to-use-claude-code) walks through setup." },

    { h2: "Pricing: free tool vs Claude subscription" },
    { h3: "OpenCode: the tool is free, you pay for models" },
    { p: "OpenCode itself costs nothing. What you pay depends on where the model comes from:" },
    { ul: [
      "**Free models:** OpenCode ships with a rotating set of free models that need no account. They are free for a limited time, and OpenCode warns that some may use collected data to improve the model.",
      "**Your existing subscriptions:** sign in with a ChatGPT Plus or Pro plan, or a GitHub Copilot account, and usage counts against that plan.",
      "**Your own API keys:** Amazon Bedrock, Google Vertex, Azure, OpenRouter, xAI or any compatible endpoint, billed by that provider.",
      "**Local models:** OpenCode auto-detects Ollama, LM Studio and vLLM on your machine. That costs only electricity. Our [Ollama guide](/blog/how-to-run-ai-locally-with-ollama) covers the setup.",
      "**OpenCode Go:** a subscription to a curated model set. Go is $10 a month, Go Plus $40, and Go Teams $20 per member (two-member minimum). Each 5-hour window can use up to 20% of your monthly allowance and each week up to 50%. Models include Grok 4.7, GPT 6 Luna, Claude Haiku 5.5, Gemini 4 Argon, Kimi K3, DeepSeek V4 Pro and GLM-5.3.",
      "**OpenCode Console:** prepaid pay-as-you-go credits for tested models, priced per million tokens, with a processing fee of 4.6% plus $0.31 on each credit purchase.",
    ] },
    { h3: "Claude Code: one of the Claude plans, or the API" },
    { table: {
      head: ["Plan", "Price", "What you get for Claude Code"],
      rows: [
        ["Free", "$0", "Claude chat only; Claude Code not included"],
        ["Pro", "$20/mo, or $17/mo billed annually", "Claude Code with Opus, Sonnet and Haiku; Fable via usage credits"],
        ["Max", "$100/mo", "5x Pro usage, Fable included, $100/mo in API credits"],
        ["Ultra", "$200/mo", "10x Pro weekly usage, no 5-hour limit for verified accounts, $200/mo API credits"],
        ["Team", "$25 Standard or $125 Premium per seat ($20/$100 annually)", "Claude Code on every seat, 2 to 150 seats"],
        ["Enterprise", "$20/seat/mo plus usage at API rates", "20-seat minimum, admin spend limits"],
        ["API key", "Pay per token", "Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50 per million input/output tokens"],
      ],
    } },
    { p: "To put API pricing in perspective: a session that reads 1 million tokens and writes 200,000 costs about $4 on Sonnet 5.5 and $8 on Opus 5.5, before caching discounts. Agents reread files constantly, so heavy daily use usually makes a flat subscription cheaper than paying per token. Prices are from [Claude's pricing page](https://claude.com/pricing) and Anthropic's [API pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)." },
    { p: "**Value verdict:** if you would pay for Claude anyway, Claude Pro at $20 is the cheapest way to run Claude as a coding agent. If you want to spend $0 to $10, or you already pay for ChatGPT or Copilot, OpenCode wins on cost." },

    { h2: "Can you use a Claude subscription in OpenCode?" },
    { p: "This is the question most people search, and the answer changed during 2026. Anthropic's [legal and compliance page](https://code.claude.com/docs/en/legal-and-compliance) says sign-in with a Claude Free, Pro, Max or Ultra account is meant for Claude Code and Anthropic's own apps, and that third-party developers may not route requests through those plan credentials. [The Register reported](https://www.theregister.com/2026/02/20/anthropic_clarifies_ban_third_party_claude_access) in February 2026 that Anthropic had clarified this ban, after blocking third-party tools that reused subscription logins. Community plugins that still do this break Anthropic's terms and can put your account at risk." },
    { p: "OpenCode's answer is a provider called **Claude Agent**, which, per [OpenCode's provider docs](https://opencode.ai/docs/providers/), \"runs Claude Code on your machine.\" You install Claude Code (version 2.1.248 or later), sign in with `claude auth login`, and OpenCode drives it. Anthropic's terms explicitly allow an end user to sign in to the unmodified Claude Code binary with their own subscription. So the supported paths to Claude inside OpenCode are this provider, an Anthropic API key through a compatible endpoint, or Claude models on Bedrock, Vertex or OpenCode's own Console and Go plans." },

    { h2: "Models and flexibility" },
    { p: "**OpenCode is model-agnostic.** It lists more than 200 providers through Models.dev, and you switch models per session. That matters if you want to run a cheap open model for routine edits and a frontier model for hard problems, or keep code on your machine with a local model. See our [open-source AI models guide](/blog/best-open-source-ai-models) for the strongest local options." },
    { p: "**Claude Code is Claude-only, and tuned for it.** On paid plans it defaults to Opus 5.5, and you can switch to Sonnet 5.5, Haiku 5.5 or Fable 5.2 with `/model`. The `opusplan` setting plans with Opus and executes with Sonnet, and an effort setting runs from low to max. Current models have a 1 million token context window by default. Claude Code can route through Bedrock, Google Cloud or Microsoft Foundry, but it still runs Claude models there. If you specifically want Claude, Anthropic's own agent is built around it; if you want choice, it is the wrong tool." },

    { h2: "Features in the terminal and the IDE" },
    { h3: "Agents and workflow" },
    { p: "OpenCode has two primary agents: **Build**, the default with full tool access, and **Plan**, which explores and plans without editing project files. Two subagents, **General** and **Explore**, handle research and code search. Permissions are rules you write with allow, ask or deny for actions such as shell, edit, web fetch and skills. It supports MCP servers, and an enterprise policy layer lets admins restrict providers, models and tools." },
    { p: "Claude Code goes further on orchestration. It has plan mode, subagents, background agents you watch from one screen, scheduled tasks that run in Anthropic's cloud or on your desktop, and Remote Control to continue a local session from your phone. It reads `CLAUDE.md` (or an existing `AGENTS.md`), builds auto memory between sessions, and supports skills, hooks, plugins and MCP. Cloud sessions on the web let it work on repos you don't have locally." },
    { h3: "Editors and surfaces" },
    { ul: [
      "**Terminal:** both are first-class terminal tools.",
      "**Desktop:** both have desktop apps. Claude's desktop app adds visual diffs, parallel sessions and cloud sessions.",
      "**IDE:** Claude Code has native VS Code and JetBrains integrations with inline diffs. OpenCode's extension covers VS Code-family editors and otherwise runs in the IDE terminal.",
      "**Mobile and web:** Claude Code runs in the browser and the Claude mobile app. OpenCode has a mobile app and a one-time `opencode pair` link for web access.",
      "**CI and chat:** Claude Code has GitHub Actions, GitLab CI and, on Team and Enterprise, a Slack integration. OpenCode offers an SDK for scripts and CI.",
    ] },
    { p: "For a three-way view with OpenAI's agent, see [OpenAI Codex vs Claude Code](/blog/openai-codex-vs-claude-code)." },

    { h2: "Privacy and data" },
    { p: "**OpenCode:** the agent runs locally and sends prompts to whichever provider you pick, so that provider's policy is the one that counts. With a local model, nothing leaves your machine. On OpenCode's own Console, models are hosted in the US and EU, most providers follow zero retention, but OpenAI and Anthropic requests are kept 30 days and Google requests up to 55 days for abuse monitoring. Go blocks paid endpoints that train on request data by default. Free models are the exception: OpenCode says some may use your data for training." },
    { p: "**Claude Code:** on consumer plans (Free, Pro, Max and Ultra), Anthropic trains on your sessions only if the model-improvement setting is on. If it is on, data is kept 5 years; if off, 30 days. Team, Enterprise and API use is not used for training and is kept 30 days by default, and qualified Enterprise customers can get zero data retention. Claude Code also keeps session transcripts on your machine for 30 days, and usage metrics can be turned off with `DISABLE_TELEMETRY=1`, per Anthropic's [data usage docs](https://code.claude.com/docs/en/data-usage)." },
    { p: "**Rule of thumb:** for code that must never leave the building, OpenCode with a local model is the only fully offline option of the two. For regulated teams that need contracts, Claude Code on Team or Enterprise offers no-training terms, HIPAA configurations and SSO. OpenCode Enterprise offers SSO through Okta, Entra ID, Google Workspace, OIDC or SAML." },

    { h2: "Pros and cons" },
    { h3: "OpenCode" },
    { ul: [
      "**Pros:** free and MIT-licensed, any model including local ones, reuses ChatGPT and Copilot subscriptions, cheap $10 Go plan, can drive Claude Code as a provider, huge community.",
      "**Cons:** quality depends on the model you pick, free models may train on your data, fewer cloud and team features than Claude Code, setup choices can overwhelm beginners.",
    ] },
    { h3: "Claude Code" },
    { ul: [
      "**Pros:** built by the model maker, deep agent features (subagents, background and scheduled agents, Remote Control), runs everywhere from terminal to web, strong enterprise terms.",
      "**Cons:** Claude models only, no free plan, closed source, usage limits on Pro can interrupt long days.",
    ] },

    { h2: "Choose OpenCode if / Choose Claude Code if" },
    { p: "**Choose OpenCode if:**" },
    { ul: [
      "You want an open-source agent you can inspect, fork or self-host.",
      "You already pay for ChatGPT Plus or Pro, or GitHub Copilot, and want a terminal agent on top.",
      "You want to mix cheap open models with frontier ones, or run fully local.",
      "Your budget is $0 to $10 a month.",
    ] },
    { p: "**Choose Claude Code if:**" },
    { ul: [
      "Claude is your main model and you want Anthropic's own agent around it.",
      "You want background agents, cloud sessions, scheduled tasks and mobile handoff out of the box.",
      "Your team needs vendor contracts, no-training terms and SSO from the model provider.",
      "You prefer one subscription over managing keys and providers.",
    ] },
    { p: "Many developers run both: Claude Code for big Claude-driven tasks, OpenCode for everything else. If you are weighing an editor instead of a terminal agent, read [Claude Code vs Cursor](/blog/claude-code-vs-cursor)." },

    { h2: "FAQ" },
    { h3: "Is OpenCode free?" },
    { p: "Yes. OpenCode is free and MIT-licensed, and it includes some free models that need no account. You pay only for the models you connect, such as an API key, a ChatGPT or Copilot plan, or OpenCode Go from $10 a month." },
    { h3: "Can I use my Claude Pro or Max subscription with OpenCode?" },
    { p: "Only through Claude Code itself. OpenCode's Claude Agent provider runs your installed Claude Code, signed in with your own account. Plugins that reuse Claude subscription logins in other tools break Anthropic's terms." },
    { h3: "Is OpenCode better than Claude Code?" },
    { p: "It depends on the model you want. OpenCode is better for model choice, local models and cost. Claude Code is better if you mainly use Claude and want deeper agent features like background and scheduled agents." },
    { h3: "Is Claude Code open source?" },
    { p: "No. Claude Code's public GitHub repository holds plugins, examples and issues, but its license file says \"All rights reserved\" and use falls under Anthropic's terms." },
    { h3: "Does OpenCode work with local models?" },
    { p: "Yes. OpenCode automatically detects models served by Ollama, LM Studio and vLLM on your machine, so you can code with no cloud provider at all." },
    { h3: "How much does Claude Code cost?" },
    { p: "Claude Code starts with Claude Pro at $20 a month ($17 billed annually). Max is $100, Ultra $200, and Team seats start at $25. You can also pay per token with an API key." },
    { h3: "What is OpenCode Go?" },
    { p: "OpenCode Go is OpenCode's own subscription to a curated set of models, at $10 a month, $40 for Go Plus or $20 per member for teams. Usage is capped per 5-hour window and per week." },

    { h2: "Final verdict" },
    { p: "OpenCode and Claude Code are both excellent terminal agents with different philosophies. Claude Code is the best way to put Claude to work, with the deepest agent features, but it locks you to one model family and a paid plan. OpenCode is free, open and model-agnostic, and it now even wraps Claude Code for those who want both. Start with OpenCode if cost or freedom matters most; pay for Claude Code if Claude is the model you trust with your codebase." },

    { hr: true },
    { p: "Compare more coding agents and AI editors in the [AI code category](/categories/code). Built a coding tool we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
