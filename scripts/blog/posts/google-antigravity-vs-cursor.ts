// Sources checked December 1, 2026 (official pages unless noted):
// - https://antigravity.google/pricing : Individual $0 with Gemini 4 Hydrogen and a weekly-refreshed baseline quota; Google AI Pro adds 5-hour quota refresh plus higher weekly limits, /boost, multi-agent teamwork, Remote Control, Gemini 4 Neon and Carbon, Orchestrator, Claude Sonnet 5.5 and Opus 5.5 (thinking, non-trial subscriptions only), optional AI credit overages; Ultra highest quota; Business via Google Cloud from $30/seat/mo (Standard/Plus) or $0-seat pay-as-you-go, pooled seat credits $10 or $15/mo, Claude requires admin opt-in and token billing
// - https://gemini.google/us/subscriptions/?hl=en : Google AI Plus $4.99/mo, Pro $19.99/mo, Ultra from $99.99/mo (5x) and $199.99/mo (20x)
// - https://one.google.com/about/google-ai-plans/?hl=en-US&gl=US : Antigravity agent requests Limited (Plus), Expanded (Pro), Higher (Ultra 5x), Highest (Ultra 20x)
// - https://blog.google/products-and-platforms/products/google-one/google-ai-subscriptions : May 19, 2026, new $100 Ultra tier, top Ultra cut from $250 to $200; Pro and Ultra can buy pay-as-you-go Antigravity top-up credits
// - https://antigravity.google/ and https://antigravity.google/docs/overview : Antigravity IDE (agent manager, artifacts, Tab completion), Antigravity App (desktop command center for parallel local agents), CLI, IDE extensions (VS Code), SDK; macOS, Windows, Linux, Googlebook; sandboxed Chromium browser automation with recordings; SKILL.md skills and rules; stdio and SSE MCP servers; plugin marketplace; models Gemini 4 Neon/Carbon/Hydrogen/Argon, Gemini 3.8 Flash, 3.1 Pro, Claude Sonnet 5.5, Claude Opus 5.5, Orchestrator
// - https://antigravity.google/blog : launch Nov 18, 2025; Antigravity 2.0, CLI and SDK May 19, 2026; Remote Control Aug 21, 2026; Plugin Marketplace Oct 29, 2026; Gemini 4 Carbon and /swarm Nov 10; Gemini 4 Hydrogen and Orchestrator Nov 12; Gemini 4 Neon Nov 18; MCP Apps Nov 24, 2026
// - https://antigravity.google/docs/faq : individuals can opt out of data collection in Settings; Workspace accounts get no Antigravity plan by default; enterprise access through Gemini Enterprise licenses
// - https://cursor.com/ and https://cursor.com/blog : banner "Cursor is now Grok Build"; "Cursor is now a part of SpaceX" Aug 14, 2026; Grok 4.7 Sep 21, 2026; Agent SDK Oct 20; Projects multiplayer Nov 10, 2026
// - https://grok.com/news/cursor-is-now-grok-build : Nov 30, 2026, Cursor becomes the Grok Build desktop app; "The core app experience is unchanged"; integrations tag @Build instead of @Cursor from December 7; Grok Build TUI absorbs the Cursor agent harness
// - https://grok.com/product/build : Grok Build 2.0 (v2.0.5) Nov 30, 2026; cloud agents with their own machines, Bugbot, Security Review, SSO, SOC 2 Type 2
// - https://cursor.com/pricing (redirects to https://grok.com/pricing) and https://docs.grok.com/x-subscription/pricing : Free $0; Plus $8/mo ($80/yr); Premium $30/mo ($300/yr); Super $100/mo ($1,000/yr); Ultra $200/mo ($2,000/yr); team seats Premium $30, Super $100, Ultra $200
// - https://docs.grok.com/build/agents-window/models-and-pricing : Free has no third-party models; Plus uses Grok 4.7, 4.6, 4.5 and Composer 2.5 only, no cloud agents; Premium 4x Plus usage, cloud agents, automations, Bugbot, third-party models at API list price; Super 15x; Ultra 50x; weekly pool shared with Grok; Teams/Enterprise $0.25 per million token rate on eligible third-party requests; legacy Cursor plans continue; third-party list includes Claude Opus 5.5 ($4/$20), Sonnet 5.5 ($2/$10), Gemini 4 models
// - https://docs.grok.com/build/agents-window/help/ai-features/tab : Tab is the AI autocomplete
// - https://cursor.com/security : Privacy Mode available to any user, no training on data with it on; SOC 2 Type II
// - https://devin.ai/desktop (windsurf.com redirects here) : "Devin Desktop is the new name for Windsurf"; Free, Pro $20/mo, Max $200/mo, Teams $80/mo; plans and pricing unchanged
import type { Post } from "../types";

const post: Post = {
  slug: "google-antigravity-vs-cursor",
  title: "Google Antigravity vs Cursor (2026): Free Agent IDE or the Editor Now Called Grok Build?",
  excerpt:
    "Google Antigravity is a free-to-start, agent-first IDE with Gemini 4 and Claude models through Google AI plans. Cursor, renamed Grok Build on November 30, 2026, is still the polished AI editor with Tab completions, now sold through SpaceX's X Subscription. Here is how they compare on price, models, agents and limits.",
  seoTitle: "Google Antigravity vs Cursor (2026): Which AI IDE Wins?",
  seoDescription:
    "Google Antigravity vs Cursor (now Grok Build): free tiers, Gemini 4 and Claude access, agent features and plan limits compared, prices checked December 2026.",
  metaKeywords:
    "google antigravity vs cursor, antigravity vs cursor, cursor vs antigravity, google antigravity, is google antigravity free, antigravity pricing, cursor pricing 2026, cursor grok build, cursor alternative, best ai ide, antigravity vs windsurf, antigravity claude opus, gemini 4 coding, is antigravity better than cursor",
  categories: ["reviews", "deep-dives"],
  body: [
    { p: "**Short verdict: pick [Google Antigravity](/tools/google-antigravity) if you want a capable agent IDE for free, or the cheapest way to run Gemini 4 and Claude Opus 5.5 in one editor (Google AI Pro at $19.99 a month). Pick [Cursor](/tools/cursor) if you want the most polished hands-on editor with Tab completions and cloud agents, and you're fine with its new owner and pricing.** Cursor's Premium plan costs $30 a month, and Claude or Gemini models cost extra there at API prices." },
    { p: "**Big change first:** on November 30, 2026, Cursor was renamed **Grok Build**. SpaceX finished buying Cursor's maker, Anysphere, on August 14, 2026, and the Cursor editor is now the Grok Build desktop app. SpaceX says the core app experience is unchanged. We still call it Cursor below because that is what most people search for." },
    { p: "This comparison uses official pricing pages, documentation, blogs and changelogs checked on December 1, 2026. We did not run hands-on benchmarks." },

    { logos: ["google-antigravity", "cursor"] },

    { h2: "At a glance" },
    { table: {
      head: ["", "Google Antigravity", "Cursor (Grok Build)"],
      rows: [
        ["**Maker**", "Google", "Anysphere, now part of SpaceX"],
        ["**Free plan**", "Yes, Gemini 4 Hydrogen, weekly quota", "Yes, limited Agent and Chat, no third-party models"],
        ["**Paid from**", "$19.99/mo (Google AI Pro)", "$8/mo (Plus, Grok and Composer models only)"],
        ["**Claude models**", "Sonnet 5.5 and Opus 5.5 included on paid, non-trial Pro and Ultra", "Premium ($30) and up, billed at API list price"],
        ["**House models**", "Gemini 4 Neon, Carbon, Hydrogen, Argon", "Grok 4.7, 4.6, 4.5, Composer 2.5"],
        ["**Agent style**", "Agent-first: App for parallel agents, browser agent, artifacts", "Editor-first: Tab, in-editor Agent, cloud agents"],
        ["**Limits**", "5-hour and weekly quotas on Pro and Ultra", "Weekly pool shared with Grok chat"],
        ["**Teams**", "Google Cloud from $30/seat or pay-as-you-go", "Premium seats from $30"],
      ],
    } },

    { h2: "What each tool is" },
    { p: "[Google Antigravity](/tools/google-antigravity) launched on November 18, 2025 as Google's agent-first development platform. Version 2.0 arrived at Google I/O on May 19, 2026, along with a CLI and a Python SDK. It now comes in four parts: the **Antigravity IDE** (an editor with an agent manager, artifacts and Tab completion), the **Antigravity App** (a desktop command center for running several local agents in parallel), the **CLI**, and **IDE extensions** for editors like VS Code. It runs on macOS, Windows, Linux and Googlebook." },
    { p: "[Cursor](/tools/cursor) is the AI code editor that made AI-native editing mainstream. You get **Tab**, its autocomplete that predicts your next edit, an in-editor **Agent** for multi-file changes, **cloud agents** that each get their own machine to build and test features, and **Bugbot** for pull request review. Our [Cursor review](/blog/cursor-review) covers it in depth. Under Grok Build, the editor, your agent sessions and third-party models work as before, and from December 7 integrations such as Slack and GitHub respond to @Build instead of @Cursor." },

    { h2: "Pricing" },
    { h3: "Google Antigravity" },
    { table: {
      head: ["Plan", "Price", "Antigravity access"],
      rows: [
        ["Individual", "$0", "Gemini 4 Hydrogen, baseline quota refreshed weekly"],
        ["Google AI Plus", "$4.99/mo", "Limited agent requests"],
        ["Google AI Pro", "$19.99/mo", "Quota refreshes every 5 hours plus weekly limit; Gemini 4 Neon and Carbon, Orchestrator, Claude Sonnet 5.5 and Opus 5.5"],
        ["Google AI Ultra", "$99.99/mo (5x) or $199.99/mo (20x)", "Higher or highest limits, priority access"],
        ["Business (Google Cloud)", "From $30/seat/mo, or $0 seat fee pay-as-you-go", "Pooled credits, spend caps, admin controls"],
      ],
    } },
    { p: "Google doesn't publish numeric quotas, only that Pro refreshes every 5 hours with a weekly cap and that Ultra gets 5x or 20x Pro's usage. Pro and Ultra subscribers can buy top-up credits when they run out. Claude models aren't available during free trials, and on Business plans an admin must opt in and they bill by tokens. Prices are from [Antigravity's pricing page](https://antigravity.google/pricing) and [Google's subscription page](https://gemini.google/us/subscriptions/)." },
    { h3: "Cursor (Grok Build)" },
    { p: "cursor.com/pricing now redirects to Grok's pricing page, because Cursor is sold as part of the X Subscription, which also covers Grok chat and X features. The usage pool is shared across Grok and Grok Build and refreshes weekly." },
    { table: {
      head: ["Plan", "Price", "What you get for coding"],
      rows: [
        ["Free", "$0", "Limited Agent and Chat, no third-party models"],
        ["Plus", "$8/mo ($80/yr)", "Agent with Grok 4.7, 4.6, 4.5 and Composer 2.5 only; no cloud agents"],
        ["Premium", "$30/mo ($300/yr)", "4x Plus usage, cloud agents, automations, Bugbot, third-party models at API list price"],
        ["Super", "$100/mo ($1,000/yr)", "15x Plus usage, priority at peak times"],
        ["Ultra", "$200/mo ($2,000/yr)", "50x Plus usage, earliest access"],
        ["Teams", "Premium, Super or Ultra seats at the same prices", "Plus not available; $0.25 per million tokens on eligible third-party requests"],
      ],
    } },
    { p: "Existing subscribers on legacy Cursor plans (Hobby, Pro, Pro+, Ultra and older Teams seats) keep them for now, per the [Grok Build models and pricing docs](https://docs.grok.com/build/agents-window/models-and-pricing). Third-party models are billed from prepaid credit: Claude Opus 5.5 at $4 per million input tokens and $20 per million output tokens, Sonnet 5.5 at $2 and $10." },
    { p: "**Value verdict:** for Claude Opus 5.5 or Gemini 4 at a flat price, Antigravity on Google AI Pro is the better deal, since Cursor charges API rates for both on top of $30. For the cheapest paid AI editor, Cursor Plus at $8 wins if you're happy with Grok and Composer models." },

    { h2: "Models" },
    { p: "Antigravity leans on Google's Gemini 4 family, which arrived in Antigravity in stages: Argon in October 2026, then Carbon (with a /swarm command) on November 10, Hydrogen and an **Orchestrator** mode on November 12, and Neon on November 18. Free users get Hydrogen; Pro and Ultra add Neon, Carbon, Orchestrator and Anthropic's Claude Sonnet 5.5 and Opus 5.5. Older Gemini 3.x Flash and 3.1 Pro models remain on Business plans." },
    { p: "Cursor's included models are its own Composer 2.5 and SpaceX's Grok 4.7, 4.6 and 4.5. Premium and above can pick Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5, the Gemini 4 models and others, all billed separately at list price. If you mostly want Grok, Cursor includes it; if you mostly want Claude or Gemini, Antigravity includes them." },

    { h2: "Agent features" },
    { p: "**Antigravity is built around agents you supervise.** The App lets you launch several local agents in parallel, inspect their plans and review visual diffs. Agents report through **artifacts**: interactive implementation plans, multi-file diffs and recordings of browser sessions. A sandboxed Chromium browser lets agents click through your web app to test it. You can extend it with `SKILL.md` skills, rules, MCP servers (stdio and SSE), plugins from its marketplace and, since November 24, MCP Apps. Remote Control (August 2026) and voice mode (November 2026) let you steer it away from the keyboard." },
    { p: "**Cursor is built around an editor you drive.** Tab handles the keystroke-level work, the Agent handles multi-file edits in front of you, and cloud agents run longer jobs on their own machines and come back with a pull request. Premium adds automations, Bugbot and Security Review. Projects, now multiplayer, and an Agent SDK (October 2026) add team and scripting features, and the Grok Build terminal app now runs the same agent harness." },
    { p: "**Bottom line on agents:** Antigravity is stronger for watching and testing what agents do in a browser. Cursor is stronger for fast, hands-on editing and for background agents that return pull requests." },

    { h2: "Editor experience" },
    { p: "Both offer tab completion and an agent panel. Cursor's Tab remains the feature its users cite most, and Cursor has years of polish as a daily editor. Antigravity splits work between an IDE and a separate agent App, which suits people who delegate more than they type. If you want to keep VS Code, Antigravity also ships an IDE extension." },

    { h2: "Limits and privacy" },
    { ul: [
      "**Antigravity limits:** Free refreshes weekly; Pro refreshes every 5 hours but also has a weekly cap. Google publishes no numbers, so heavy users should expect to buy top-up credits or move to Ultra.",
      "**Cursor limits:** one weekly pool shared with Grok chat. Requests are not downgraded when you hit limits; you buy more or wait for the reset.",
      "**Antigravity privacy:** individuals can opt out of data collection in Settings, per the [Antigravity FAQ](https://antigravity.google/docs/faq). Google Workspace accounts don't get Antigravity by default; companies license it through Gemini Enterprise or Google Cloud.",
      "**Cursor privacy:** Privacy Mode is available on every plan, and with it on Cursor says it will not train on your data. It holds a SOC 2 Type II attestation. Teams should also review the new SpaceX ownership terms.",
    ] },

    { h2: "What about Windsurf?" },
    { p: "Windsurf is now called **Devin Desktop**. Cognition, the company behind the Devin agent, renamed it and says only the name and branding changed; plans and pricing stayed the same (Free, Pro $20 a month, Max $200, Teams $80). See our [Devin Desktop listing](/tools/windsurf) and [Cursor vs Windsurf vs Trae](/blog/cursor-vs-windsurf-vs-trae) for that comparison." },

    { h2: "Choose Antigravity if / Choose Cursor if" },
    { p: "**Choose Google Antigravity if:**" },
    { ul: [
      "You want a serious agent IDE for $0.",
      "You want Claude Opus 5.5 and Gemini 4 in one flat $19.99 plan.",
      "You build web apps and want agents that test in a real browser and show recordings.",
      "Your company already runs on Google Cloud or Gemini Enterprise.",
    ] },
    { p: "**Choose Cursor (Grok Build) if:**" },
    { ul: [
      "You write a lot of code by hand and want the best Tab completions.",
      "You want cloud agents that open pull requests and Bugbot reviews.",
      "Grok and Composer models are enough, so the $8 Plus plan covers you.",
      "Your team already standardized on Cursor and its legacy plan still fits.",
    ] },

    { h2: "FAQ" },
    { h3: "Is Google Antigravity free?" },
    { p: "Yes. The Individual plan is free with Gemini 4 Hydrogen and a quota that refreshes weekly. Google AI Pro ($19.99 a month) adds faster refreshes, more models including Claude, and multi-agent features." },
    { h3: "Is Google Antigravity better than Cursor?" },
    { p: "For agent-driven work and value, often yes: it is free to start and includes Claude and Gemini 4 on Pro. Cursor is better for hands-on editing with Tab and for cloud agents that return pull requests." },
    { h3: "Is Cursor now Grok Build?" },
    { p: "Yes. On November 30, 2026, SpaceX renamed Cursor to Grok Build, and the Cursor editor became the Grok Build desktop app. SpaceX says the IDE, agent sessions and third-party models work as before." },
    { h3: "How much does Cursor cost now?" },
    { p: "Cursor is sold through the X Subscription: Free, Plus $8 a month, Premium $30, Super $100 and Ultra $200. Third-party models such as Claude need Premium or higher and are billed at API list price." },
    { h3: "Can I use Claude in Google Antigravity?" },
    { p: "Yes. Claude Sonnet 5.5 and Opus 5.5 are included on paid Google AI Pro and Ultra plans, though not during free trials. On Business plans an admin must enable them and they bill by tokens." },
    { h3: "What happened to Windsurf?" },
    { p: "Windsurf was renamed Devin Desktop by Cognition. Plans and pricing did not change: Free, Pro at $20 a month, Max at $200 and Teams at $80." },

    { h2: "Final verdict" },
    { p: "Antigravity has become the value pick among AI IDEs: free to start, Gemini 4 and Claude Opus 5.5 in a $19.99 plan, and the best browser-testing agents of the two. Cursor, now Grok Build, is still the better editor to live in, with Tab and pull-request-ready cloud agents, but non-Grok models cost extra and its ownership and branding are in flux. Try Antigravity free first; pay for Cursor if Tab and cloud agents are what make you fast. For terminal agents instead, see [Claude Code vs Cursor](/blog/claude-code-vs-cursor)." },

    { hr: true },
    { p: "Compare more AI editors and coding agents in the [AI code category](/categories/code). Built a coding tool we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
