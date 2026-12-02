// Sources checked 2026-12-01 (official vendor pages unless noted):
// - https://learn.chatgpt.com/docs/pricing : Codex on Free and Go ($8) with GPT-6 Luna at Standard speed in the desktop app, subject to rollout; Plus $20 (GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Sol, GPT-6.1 Terra, GPT-6 Luna); Pro from $100 ($100/$200/$500), no five-hour limit currently, Ultrafast on $500; Business $20/user/mo annual or $25 monthly (2+ users); Enterprise/Edu: GPT-6.2 off until admin enables; Plus/Business local messages per 5 hours: GPT-6.2 Astra 6-50, GPT-6.2 Sol 17-180, GPT-6 Astra 5-45, GPT-6.1 Sol 15-160, GPT-6.1 Terra 35-285, GPT-6 Luna 350-3,000; weekly limits may apply; cloud tasks use more; Fast 2x (6.2 models) or 2.5x (others) of included usage; Ultrafast 6x (6.2 models); credit rates per 1M tokens (Astra 200/10/1,000, Sol 50/2.5/250, Luna 2.5/0.25/12.5)
// - https://learn.chatgpt.com/docs/models : recommended Codex models gpt-6.2-astra (demanding work, 272K default context in Codex), gpt-6.2-sol (everyday tasks, 500K default context, fewer credits than Astra), gpt-6-astra, gpt-6.1-sol, gpt-6.1-terra (fast, visual understanding, computer use), gpt-6-luna (most efficient, high-volume focused coding); effort Light/Low, Medium, High, Extra High, Max, Ultra (runs subagents in parallel; Luna supports Max not Ultra); switch with /model, --model/-m, config.toml, app picker; GPT-5.5 retired for ChatGPT sign-in Oct 14, 2026; GPT-5.3-Codex-Spark retired Sep 14, 2026
// - https://openai.com/index/introducing-gpt-6-2-astra-sol/ : GPT-6.2 Astra (hardest projects) and Sol (everyday) in ChatGPT Work and Codex for Plus, Pro, Enterprise, Edu; Ultrafast for Pro 500 (both) and Pro 200 (Sol first); Sol within 0.5 points of Astra on FrontierCode 2.0 at about one-fifth the cost; Astra 9 points above GPT-6 Astra on Terminal-Bench-Science 0.1 at under a third of the cost; Astra 5.5 points ahead of Fable 5.2 on Agents' Last Exam; Astra "cleaner code"; API Astra $8/$0.40/$40, Sol $2/$0.10/$10
// - https://developers.openai.com/api/docs/pricing : GPT-6.2 Astra $8/$0.40/$40, GPT-6.2 Sol $2/$0.10/$10, GPT-6.1 Terra $1/$0.05/$5, GPT-6 Luna $0.10/$0.01/$0.50 per 1M tokens (short context)
// - https://learn.chatgpt.com/docs/agent-approvals-security : sandbox modes read-only, workspace-write, danger-full-access; approval policies on-request, never, granular; Auto preset = workspace-write + on-request for version-controlled folders, read-only otherwise; network off by default; .git and .codex read-only in workspace-write; auto-review via approvals_reviewer = "auto_review", fails closed; OS sandbox Seatbelt (macOS), bwrap + seccomp (Linux), MXC (Windows)
// - https://learn.chatgpt.com/docs : surfaces ChatGPT desktop app, mobile, web, Codex CLI, IDE extension, Codex Cloud; https://learn.chatgpt.com/docs/app : desktop app on macOS, Windows, Linux, Chat/Work toggle, Codex from New chat, browser and computer use
// - https://learn.chatgpt.com/docs/hooks.md : Codex hooks enabled by default; PreToolUse, PermissionRequest, PostToolUse, SessionStart and more; configured in hooks.json or config.toml
// - https://learn.chatgpt.com/docs/code-review and https://learn.chatgpt.com/docs/third-party/github.md : GitHub code review generally available; automatic reviews or @codex review comment; flags only P0 and P1 issues; review rules in AGENTS.md; GitLab merge request review in preview; Slack and Linear integrations; llms.txt lists Codex GitHub Action, Codex SDK, non-interactive mode
// - https://api.github.com/repos/openai/codex : Apache-2.0 license, about 137,000 stars on Dec 1, 2026; https://api.github.com/repos/anthropics/claude-code : no open-source license
// - https://claude.com/pricing : Free (no Claude Code); Pro $20/mo or $17/mo annual, Claude Code, "Fable, paid with usage credits"; Max $100 (5x Pro, Fable up to half weekly limit, $100/mo API credits); Ultra $200 (10x Pro weekly, no 5-hour limit for verified accounts, $200 API credits); Team Standard $25 or $20 annual, Premium $125 or $100 annual (5x standard); Enterprise $20/seat/mo annual plus usage at API rates, 20-seat minimum
// - https://code.claude.com/docs/en/model-config : opus = Opus 5.5, sonnet = Sonnet 5.5, haiku = Haiku 5.5, fable = Fable 5.2; default Opus 5.5 on Pro, Max, Ultra, Team, Enterprise and API; no Fable model is a default; opusplan; effort low to max, Fable 5.2/Opus 5.5/Sonnet 5.5/Haiku 5.5 default medium; 1M context by default on current models
// - https://platform.claude.com/docs/en/about-claude/pricing : Fable 5.2 $8/$40, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50 (prompts up to 100K tokens) per MTok; fast mode Fable 5.2 $16/$80, Opus 5.5 $8/$40
// - https://www.anthropic.com/claude-fable-and-mythos-5-2 : Fable 5.2 released Nov 9, 2026; FrontierCode 2.0 49.1% vs Opus 5.5 45.5% vs GPT-6 Astra 42.8%; FrontierSWE v2 69.9/62.3/65.5; Terminal-Bench-Science 0.1 74.6/58.7/68.1; medium effort default in Claude Code; fast mode in Claude Code; Anthropic recommends starting most coding with Opus 5.5
// - https://artificialanalysis.ai/models/claude-fable-5-2 (independent) : Intelligence Index 65 at max, $26.54 per index task, about 109 output tokens/s, FrontierCode-AA 2.0 48.8%, Terminal-Bench 4.1 61.6%
// - https://artificialanalysis.ai/models/gpt-6-2-astra (independent) : Intelligence Index 62 at max, $4.00 per index task, about 39 output tokens/s, FrontierCode-AA 2.0 45.4%, Terminal-Bench 4.1 64.6%
// - https://code.claude.com/docs/en/overview : terminal, VS Code and Cursor, JetBrains, desktop app, web, iOS and Android; CLAUDE.md (reads AGENTS.md), auto memory, skills, hooks, subagents, background agents, Agent SDK, dynamic workflows, cloud and desktop scheduled tasks, Remote Control, /desktop and --teleport, GitHub Actions, GitLab CI/CD, GitHub Code Review, Slack on Team and Enterprise, Chrome
// - https://code.claude.com/docs/en/permission-modes : modes default (manual), acceptEdits, plan, auto, dontAsk, bypassPermissions; auto is the built-in starting mode for interactive terminal and VS Code sessions on v2.1.283+; classifier blocks curl | bash, force push, production deploys; optional Bash sandbox on macOS, Linux, WSL2 with no network by default
// - https://code.claude.com/docs/en/costs : enterprise average about $13 per developer per active day and $150-250 per developer per month, under $30 per active day for 90% of users; Team/Enterprise seat allowance on rolling five-hour and weekly windows shared with chat and Cowork; /usage breakdown
import type { Post } from "../types";

const post: Post = {
  slug: "openai-codex-vs-claude-code",
  title: "Codex vs Claude Code (December 2026): GPT-6.2 Models vs Claude Fable 5.2 and Opus 5.5",
  excerpt:
    "OpenAI Codex now runs GPT-6.2 Astra and Sol and starts free on any ChatGPT plan. Claude Code runs Opus 5.5 by default, adds Fable 5.2 for the hardest jobs and starts at $20 a month. We compare the exact models, usage limits, API prices, sandboxing, GitHub review and benchmarks, all checked December 1, 2026.",
  seoTitle: "Codex vs Claude Code (2026): GPT-6.2 vs Fable 5.2, Prices",
  seoDescription:
    "Codex vs Claude Code: GPT-6.2 Astra and Sol vs Opus 5.5 and Fable 5.2, usage limits, API prices, sandboxing and benchmarks, all checked December 1, 2026.",
  metaKeywords:
    "codex vs claude code, claude code vs codex, openai codex vs claude code, codex models, codex vs claude, claude codex, which codex model to use, gpt-6.2 codex, codex cli vs claude code, is codex better than claude code, codex pricing, claude code pricing, codex usage limits, claude code fable 5.2, best ai coding agent 2026",
  categories: ["reviews", "deep-dives"],
  body: [
    { p: "**Short verdict: pick [Claude Code](/tools/claude-code) if you want the most configurable agent and the strongest top-end model on Anthropic's own coding charts (Fable 5.2), and you can pay $20 to $200 a month. Pick [OpenAI Codex](/tools/openai-codex) if you want to start free, already pay for [ChatGPT](/tools/chatgpt), or care most about cost per task: GPT-6.2 Sol and Astra cost the same per token as Claude's Sonnet 5.5 and Fable 5.2, and Plus gives far more cheap-model volume.** In December 2026 the two agents cover the same surfaces. The real differences are the models, the limits and how much autonomy each grants by default." },
    { p: "How we compared them: everything below comes from OpenAI's and Anthropic's documentation, pricing pages and launch posts, plus Artificial Analysis for independent benchmark data, all checked on December 1, 2026. We did not run hands-on tests. Benchmark numbers are each vendor's own claims unless we say otherwise, and both companies ship changes weekly, so confirm limits before you buy." },

    { logos: ["openai-codex", "claude-code"] },

    { h2: "Codex vs Claude Code at a glance (December 2026)" },
    { table: {
      head: ["", "OpenAI Codex", "Claude Code"],
      rows: [
        ["**Top model**", "GPT-6.2 Astra", "Claude Fable 5.2"],
        ["**Everyday model**", "GPT-6.2 Sol", "Claude Opus 5.5 (default) or Sonnet 5.5"],
        ["**Cheap, fast model**", "GPT-6 Luna", "Claude Haiku 5.5"],
        ["**Free access**", "Yes, ChatGPT Free and Go (Luna only, rolling out)", "No"],
        ["**Paid from**", "$20/mo ChatGPT Plus ($8 Go for Luna only)", "$20/mo Claude Pro ($17/mo yearly)"],
        ["**Where it runs**", "ChatGPT desktop app, web, mobile, Codex CLI, IDE extension, Codex Cloud", "Terminal, VS Code and Cursor, JetBrains, desktop app, web, mobile, Slack, CI"],
        ["**Default autonomy**", "Sandboxed: edits and commands inside the workspace, network off, asks to go further", "Auto mode: a classifier approves safe actions, blocks risky ones"],
        ["**Instructions file**", "AGENTS.md", "CLAUDE.md (can read AGENTS.md), plus auto memory"],
        ["**GitHub PR review**", "Yes, automatic or `@codex review`", "Yes, GitHub Code Review plus GitHub Actions"],
        ["**Open-source CLI**", "Yes, Apache-2.0", "No"],
      ],
    } },

    { h2: "Codex models: GPT-6.2 Sol for daily work, Astra for the hard stuff" },
    { p: "If you searched for \"Codex models\", here is the short version. Codex runs only OpenAI models, and OpenAI's [Codex model guide](https://learn.chatgpt.com/docs/models) currently recommends six. GPT-6.2 Astra and Sol arrived on November 17, 2026 and are the ones most people should use. Older GPT-5.x models are being retired from ChatGPT sign-in: GPT-5.5 left on October 14, 2026." },
    { table: {
      head: ["Codex model", "What OpenAI says it is for", "Plus/Business local messages per 5 hours", "API price per 1M tokens (in/out)"],
      rows: [
        ["**GPT-6.2 Astra**", "Demanding multi-step work across code, apps and research", "6-50", "$8 / $40"],
        ["**GPT-6.2 Sol**", "Everyday edits, plans and reports; fewer credits than Astra", "17-180", "$2 / $10"],
        ["**GPT-6.1 Sol**", "Close to GPT-6 Astra at lower cost, for long repeated work", "15-160", "$2 / $10"],
        ["**GPT-6.1 Terra**", "Fast model for clear writing, visual understanding and computer use", "35-285", "$1 / $5"],
        ["**GPT-6 Astra**", "Previous flagship with reasoning plus computer use", "5-45", "$10 / $50"],
        ["**GPT-6 Luna**", "Most efficient model, high-volume focused coding", "350-3,000", "$0.10 / $0.50"],
      ],
    } },
    { p: "**How to pick a Codex model:**" },
    { ul: [
      "**Start with GPT-6.2 Sol.** OpenAI says Sol lands within 0.5 points of Astra on FrontierCode 2.0 at about one-fifth of the cost, and it allows roughly three times as many messages on Plus.",
      "**Switch to GPT-6.2 Astra** for large refactors, tricky debugging or work that spans several apps. It burns your five-hour window fastest.",
      "**Use GPT-6 Luna** for test backfills, lint fixes, renames and summaries. It is the only model on Free and Go.",
      "**Use GPT-6.1 Terra** when the task depends on screenshots, UI or computer use and you want speed.",
      "**Raise effort, not just the model.** Codex offers Light (Low in the CLI), Medium, High, Extra High, Max and Ultra, which runs subagents in parallel. Luna goes up to Max.",
    ] },
    { p: "To switch, type `/model` in the CLI, start with `codex -m gpt-6.2-sol`, set `model = \"gpt-6.2-sol\"` in `config.toml`, or use the model control under the composer in the app. Fast mode costs 2x your included usage on the 6.2 models; Ultrafast costs 6x and needs Pro 500 (or Pro 200 for Sol)." },

    { h2: "Claude Code models: Opus 5.5 by default, Fable 5.2 when it matters" },
    { p: "Claude Code runs only Claude models. Per Anthropic's [model configuration docs](https://code.claude.com/docs/en/model-config), the default on Pro, Max, Ultra, Team, Enterprise and the API is **Opus 5.5**. You pick others with `/model` or the aliases below. No plan defaults to Fable; you have to choose it." },
    { table: {
      head: ["Alias", "Model", "Best for", "API price per 1M tokens (in/out)"],
      rows: [
        ["`fable`", "**Claude Fable 5.2**", "Hardest, longest-running tasks", "$8 / $40"],
        ["`opus` (default)", "**Claude Opus 5.5**", "Complex reasoning and most coding", "$4 / $20"],
        ["`sonnet`", "**Claude Sonnet 5.5**", "Daily coding at lower cost", "$2 / $10"],
        ["`haiku`", "**Claude Haiku 5.5**", "Simple, fast tasks and subagents", "$0.10 / $0.50 (prompts up to 100K)"],
        ["`opusplan`", "Opus 5.5 in plan mode, Sonnet 5.5 to execute", "Cheaper big features", "Mixed"],
      ],
    } },
    { p: "Effort runs from low to max, and all four current models default to medium. Every current model gets a 1M-token context window by default, against 272K for GPT-6.2 Astra and 500K for Sol in Codex. Anthropic itself advises starting most coding with Opus 5.5 and moving up to Fable 5.2 when you need it; our [Claude Fable 5.2 review](/blog/claude-fable-5-2-review) explains when that extra cost pays off." },

    { h2: "Benchmarks: Fable 5.2 leads Anthropic's charts, GPT-6.2 Astra wins on cost per task" },
    { p: "No neutral head-to-head of the two agents exists, so note each source:" },
    { ul: [
      "**Anthropic's launch post** puts Fable 5.2 at 49.1% on FrontierCode 2.0 and 69.9% on FrontierSWE v2, against 45.5% and 62.3% for Opus 5.5 and 42.8% and 65.5% for GPT-6 Astra. It compared against GPT-6 Astra, not the newer 6.2.",
      "**OpenAI's launch post** says GPT-6.2 Astra beats GPT-6 Astra by 9 points on Terminal-Bench-Science at under a third of the cost, and leads Fable 5.2 by 5.5 points on Agents' Last Exam at about 5% of the cost.",
      "**Artificial Analysis (independent)** scores Fable 5.2 at 65 on its Intelligence Index and GPT-6.2 Astra at 62, both at max effort. On its coding evals, Fable leads FrontierCode-AA 2.0 (48.8% vs 45.4%) while Astra leads Terminal-Bench 4.1 (64.6% vs 61.6%).",
      "**Cost and speed:** Artificial Analysis measured $26.54 per index task for Fable 5.2 against $4.00 for GPT-6.2 Astra, but Fable output about 109 tokens per second against roughly 39 for Astra.",
    ] },
    { p: "The pattern: Claude's top model edges ahead on several coding scores and runs faster, while OpenAI's top model gets close for a fraction of the token spend. Our [Claude Fable 5.2 vs GPT-6.2](/blog/claude-fable-5-2-vs-gpt-6-2) comparison covers the models outside coding." },

    { h2: "Codex defaults to a sandbox; Claude Code defaults to a classifier" },
    { p: "Both agents plan, edit, run tests and iterate on their own. They differ in how they keep that autonomy safe." },
    { p: "**Codex** uses an OS-level sandbox: Seatbelt on macOS, bwrap with seccomp on Linux and MXC on Windows, according to its [approvals and security docs](https://learn.chatgpt.com/docs/agent-approvals-security). In a git repo it starts in the Auto preset: `workspace-write` plus `on-request` approvals, so it can edit and run commands in the project, network is off, `.git` stays read-only, and anything beyond that asks you first. Outside version control it starts read-only. An optional auto-review model can approve escalations for you and fails closed." },
    { p: "**Claude Code** has six permission modes, from manual approval through `plan` (read-only) to `bypassPermissions` for throwaway containers. Since version 2.1.283 interactive sessions start in **auto mode**, where a separate classifier approves routine actions and blocks risky ones such as `curl | bash`, force pushes and production deploys, per the [permission modes docs](https://code.claude.com/docs/en/permission-modes). An optional Bash sandbox on macOS, Linux and WSL2 adds network isolation." },
    { p: "**Our read:** Codex's default is stricter and easier to reason about, since it blocks by location. Claude Code's default interrupts you less, since it judges by intent." },

    { h2: "Surfaces and customization: near parity, Claude Code still goes deeper" },
    { p: "Codex lives inside the **ChatGPT desktop app** on macOS, Windows and Linux, next to Chat and Work, with a built-in browser and computer use. It also has an open-source CLI, an IDE extension, a web and mobile client and **Codex Cloud** for parallel tasks in OpenAI's environments. Claude Code is terminal-first, with the same engine in VS Code and Cursor, JetBrains, the Claude desktop app, claude.ai/code and mobile. You can hand a terminal session to the desktop app with `/desktop` or pull a cloud task down with `claude --teleport`." },
    { p: "On customization the gap has narrowed. Codex now has AGENTS.md, rules, subagents, skills, plugins, MCP, scheduled tasks, git worktrees and **hooks** (PreToolUse, PostToolUse, PermissionRequest and more), on by default. Claude Code has the same building blocks plus auto memory, background agents you watch from one screen, dynamic workflows that fan out many subagents, Remote Control from your phone and the Agent SDK. Its community ecosystem of skills and plugins is also larger. Codex wins on openness: its CLI is Apache-2.0, with about 137,000 GitHub stars, while Claude Code's source is not open." },
    { p: "New to Anthropic's agent? Start with [how to use Claude Code](/blog/how-to-use-claude-code)." },

    { h2: "GitHub and CI: both review pull requests, Claude Code has more automation hooks" },
    { p: "Codex's GitHub code review is generally available. Turn on automatic reviews per repository or comment `@codex review` on a pull request; it flags only P0 and P1 issues and reads review rules from the AGENTS.md closest to the code. GitLab merge request review is in preview, and there are Slack and Linear integrations, a Codex GitHub Action, `codex exec` for scripts and a Codex SDK." },
    { p: "Claude Code offers GitHub Code Review on every pull request, GitHub Actions and GitLab CI/CD integrations, `claude -p` for headless runs, cloud scheduled tasks that fire on GitHub events or API calls, and Slack routing from bug report to pull request on Team and Enterprise. **Verdict:** a tie for pull request review; Claude Code has the edge for CI automation." },

    { h2: "Pricing: Codex is cheaper to start, Claude Code buys bigger windows at the top" },
    { p: "Prices from OpenAI's [Codex pricing page](https://learn.chatgpt.com/docs/pricing) and [Claude's pricing page](https://claude.com/pricing), checked December 1, 2026:" },
    { table: {
      head: ["Plan", "Price", "Coding agent access"],
      rows: [
        ["**ChatGPT** Free / Go", "$0 / $8 per month", "Codex with GPT-6 Luna in the desktop app, subject to rollout"],
        ["**ChatGPT** Plus", "$20/mo", "All Codex models, five-hour windows (table above), weekly limits may apply"],
        ["**ChatGPT** Pro", "$100, $200 or $500/mo", "No five-hour limit currently; Ultrafast on $500 (and Sol on $200)"],
        ["**ChatGPT** Business", "$20/user/mo yearly, $25 monthly", "Plus-level Codex limits per seat"],
        ["**Claude** Free", "$0", "No Claude Code"],
        ["**Claude** Pro", "$20/mo, $17/mo yearly", "Claude Code with Opus, Sonnet, Haiku; Fable paid with usage credits"],
        ["**Claude** Max", "$100/mo", "5x Pro usage; Fable up to half the weekly limit; $100 API credits"],
        ["**Claude** Ultra", "$200/mo", "10x Pro weekly usage, no five-hour limit for verified accounts; $200 API credits"],
        ["**Claude** Team", "$25 Standard, $125 Premium per seat monthly ($20/$100 yearly)", "Claude Code on every seat; Premium is 5x Standard"],
      ],
    } },
    { p: "**What a heavy user really spends.** Anthropic reports that across enterprise deployments Claude Code averages about $13 per developer per active day, or $150-250 a month at API rates, with 90% of users under $30 a day. OpenAI does not publish an equivalent Codex average; it bills credits per token instead, and GPT-6.2 Sol costs a quarter of Astra's credit rate." },
    { p: "**Token prices line up almost exactly:** GPT-6.2 Astra and Fable 5.2 both cost $8 in and $40 out per million tokens; GPT-6.2 Sol and Sonnet 5.5 both cost $2 and $10; GPT-6 Luna and Haiku 5.5 both cost $0.10 and $0.50. The difference is the default: Claude Code reaches for Opus 5.5 at $4/$20, while Codex users on Plus mostly sit on Sol at $2/$10. Artificial Analysis also measured GPT-6.2 Astra at about a sixth of Fable 5.2's cost per benchmark task." },
    { p: "**Value verdict:** at $20, Codex on Plus gives more raw volume, and nothing beats free if you only need Luna. At $100 to $200, it is closer: ChatGPT Pro drops the five-hour cap, and Claude Ultra drops it for verified accounts while including Fable for half your weekly limit. If you are deciding whether Plus is worth it beyond coding, see [is ChatGPT Plus worth it](/blog/is-chatgpt-plus-worth-it)." },

    { h2: "Choose Codex if, choose Claude Code if" },
    { h3: "Choose OpenAI Codex if" },
    { ul: [
      "You want to start free, or you already pay for ChatGPT Plus.",
      "You run many small, well-specified tasks and want GPT-6 Luna's 350-3,000 messages per five hours.",
      "You care about cost per task more than peak benchmark scores.",
      "You want an open-source CLI you can read, fork and audit.",
      "You want coding, research and documents in one desktop app.",
    ] },
    { h3: "Choose Claude Code if" },
    { ul: [
      "You do long, multi-file refactors and want Fable 5.2 or Opus 5.5 with a 1M-token window.",
      "You want fewer approval prompts, with a classifier screening risky actions.",
      "You build repeatable team workflows with hooks, skills, plugins, background agents and the Agent SDK.",
      "You need mature CI: GitHub Actions, GitLab CI/CD and event-triggered cloud tasks.",
      "You live in the terminal or JetBrains.",
    ] },

    { h2: "Using Codex and Claude Code together" },
    { ol: [
      "**Keep one AGENTS.md** at the repo root. Codex reads it natively and Claude Code can read it in place of CLAUDE.md.",
      "**Send high-volume chores to Codex** on GPT-6 Luna or GPT-6.2 Sol: test backfills, lint fixes, dependency bumps.",
      "**Give big features to Claude Code,** starting in plan mode on Opus 5.5 and switching to Fable 5.2 only for the hardest step.",
      "**Let each review the other.** Comment `@codex review` on a Claude Code pull request, or run Claude Code's `/code-review` on a Codex branch.",
    ] },

    { h2: "Alternatives to both" },
    { ul: [
      "**[OpenCode](/tools/opencode):** free, open-source agent for 200+ model providers that can sign in with ChatGPT. See [OpenCode vs Claude Code](/blog/opencode-vs-claude-code).",
      "**[Google Antigravity](/tools/google-antigravity):** Google's agent-first IDE with a free tier. Compared in [Google Antigravity vs Cursor](/blog/google-antigravity-vs-cursor).",
      "**[Cursor](/tools/cursor):** the AI editor many developers run Codex and Claude Code inside. Read [Claude Code vs Cursor](/blog/claude-code-vs-cursor).",
      "**[GitHub Copilot](/tools/github-copilot)** and **[Aider](/tools/aider)** round out the field in our [best AI coding tools](/blog/best-ai-coding-tools) guide.",
    ] },

    { h2: "FAQ" },
    { h3: "Is Codex better than Claude Code?" },
    { p: "Neither wins outright. Claude Code with Fable 5.2 leads Anthropic's coding benchmarks and offers deeper customization, while Codex with GPT-6.2 Sol or Astra gets close on independent tests at much lower cost per task and starts free. Pick by budget and workflow, not by a single score." },
    { h3: "What models does Codex use?" },
    { p: "Codex uses OpenAI models only. In December 2026 OpenAI recommends GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra and GPT-6 Luna. Free and Go plans get GPT-6 Luna only." },
    { h3: "Which Codex model should I use?" },
    { p: "Use GPT-6.2 Sol by default, GPT-6.2 Astra for the hardest multi-step work and GPT-6 Luna for quick, high-volume tasks. Sol gives about three times Astra's message allowance on Plus, and OpenAI says it scores within 0.5 points of Astra on FrontierCode 2.0." },
    { h3: "What model does Claude Code use?" },
    { p: "Claude Code defaults to Claude Opus 5.5 on every paid plan and on the API. You can switch to Fable 5.2, Sonnet 5.5 or Haiku 5.5 with `/model`; no plan uses Fable by default." },
    { h3: "Is Codex free?" },
    { p: "Yes, in a limited form. ChatGPT Free and Go ($8 a month) include Codex with GPT-6 Luna in the desktop app, subject to rollout. Plus at $20 adds the GPT-6.2 models." },
    { h3: "Is Claude Code free?" },
    { p: "No. Claude Code needs a paid Claude plan, starting with Pro at $20 a month or $17 billed yearly, or an API key billed per token. The free Claude plan does not include it." },
    { h3: "Which has better usage limits, Codex or Claude Code?" },
    { p: "At $20, Codex on Plus usually allows more messages, especially on GPT-6 Luna. At the top end, ChatGPT Pro has no five-hour limit currently, and Claude Ultra at $200 drops it for verified accounts with 10x Pro weekly usage." },
    { h3: "Can Codex and Claude Code share AGENTS.md?" },
    { p: "Yes. AGENTS.md is Codex's native instructions file, and Claude Code can read it in place of a CLAUDE.md, so one file can steer both agents." },

    { h2: "Final verdict" },
    { p: "**Claude Code** is the pick for developers who want the strongest top-end model on Anthropic's charts, a 1M-token window, fewer interruptions and the deepest set of hooks, agents and CI integrations. **OpenAI Codex** is the better value: free to start, cheaper per task on GPT-6.2 Sol and Astra, stricter by default and open source at the CLI level." },
    { p: "If you already pay for ChatGPT, try Codex on GPT-6.2 Sol today at no extra cost. If big, multi-step changes are your daily work, Claude Pro or Max is money well spent. If you can spare $40 a month, running both from one AGENTS.md is the strongest setup in AI coding right now." },

    { hr: true },
    { p: "Compare every coding agent and AI editor we track in the [AI code tools category](/categories/code), or browse [AI agents](/categories/agents). Built a coding tool we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
