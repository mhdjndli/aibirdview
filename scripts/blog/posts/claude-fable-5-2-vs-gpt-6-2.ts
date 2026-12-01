// Sources checked 2026-12-01 (official vendor pages unless noted):
// - https://www.anthropic.com/claude-fable-and-mythos-5-2 : Claude Fable 5.2 announced November 9, 2026; $8/$40; fast mode $16/$80 up to 2.5x faster; effort low to max, medium default in apps and Claude Code; launch table compares GPT-6 Astra (not 6.2): FrontierCode 2.0 49.1% vs 42.8%, FrontierSWE v2 69.9% vs 65.5%, OSWorld 2.1 89.3% vs 79.5%, HLE with tools 74.2% vs 57.2%; testers say it communicates more clearly than 5.1
// - https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2 : 1M context, 128K output; cache reads $0.20, 5-minute cache writes $10, 1-hour $16; batch $4/$20; 30-day data retention required; no forced tool choice; follows style rules closely; computer use via toolset
// - https://platform.claude.com/docs/en/about-claude/models/overview : text and image input, text output; Jun 2026 knowledge cutoff; Opus 5.5 $4/$20, Sonnet 5.5 $2/$10
// - https://claude.com/pricing : Claude Pro $20/mo ($17 yearly) Fable paid with usage credits, Claude Code included; Max $100 Fable up to half weekly limit; Ultra $200; Free has no Fable
// - https://openai.com/index/introducing-gpt-6-2-astra-sol/ : Astra for hardest projects, Sol efficient everyday model; ChatGPT Plus, Pro, Enterprise, Edu in ChatGPT Work and Codex; Ultrafast for Pro 500 (both), Pro 200 (Sol first); API Astra $8 / $0.40 cached / $40, Sol $2 / $0.10 / $10; AA-3D Elo Astra 1,318, Fable 5.2 1,271, Sol 1,259; Agents' Last Exam Astra 5.5 points ahead of Fable 5.2; Harvey LAB-AA v1.1 Astra pass rate more than double Fable 5.2; tighter cyber safeguards
// - https://developers.openai.com/api/docs/models/gpt-6.2-astra : 1,050,000 context, 922,000 max input, 128,000 output; knowledge cutoff May 18, 2026; text and image in, text out; cache writes $10; batch 50%; fast 2x; Ultrafast 3x through Feb 28, 2027, 6x from Mar 1, 2027; tools web_search, file_search, image_generation, code_interpreter, hosted_shell, apply_patch, skills, computer_use, mcp, tool_search
// - https://developers.openai.com/api/docs/models/gpt-6.2-sol : 1,050,000 context, 128,000 output, cutoff Jun 1, 2026, $2 / $0.10 / $10, same tools
// - https://developers.openai.com/api/docs/guides/latest-model : Astra for most demanding tasks, Sol for complex work at lower cost; US and EU data residency; no Flex processing
// - https://learn.chatgpt.com/docs/pricing : Plus $20; Pro $100/$200/$500; Plus/Business Codex estimates per 5 hours: GPT-6.2 Astra 6-50, GPT-6.2 Sol 17-180 local messages; Pro has no five-hour limit
// - https://artificialanalysis.ai/models/claude-fable-5-2 : Intelligence Index 65 (max), 62 (high/xhigh), 54 (low); $26.54 per index task at max; ~109 output tokens/s
// - https://artificialanalysis.ai/models/gpt-6-2-astra : Intelligence Index 62 (max/xhigh), 60 (high), 46 (low); $4.00 per index task at max; ~40 output tokens/s; released Nov 17, 2026; GPT-6.2 Sol family top score 57
import type { Post } from "../types";

const post: Post = {
  slug: "claude-fable-5-2-vs-gpt-6-2",
  title: "Claude Fable 5.2 vs GPT-6.2 Astra and Sol: Price, Coding, Benchmarks and Plans Compared",
  excerpt:
    "Anthropic's Claude Fable 5.2 and OpenAI's GPT-6.2 Astra cost the same per token, but they differ on speed, cost per task, consumer plans and tools. Here is how they compare, with every benchmark attributed to its source.",
  seoTitle: "Claude Fable 5.2 vs GPT-6.2: Which Is Better? (2026)",
  seoDescription:
    "Claude Fable 5.2 vs GPT-6.2 Astra and Sol: same $8/$40 top price, different speed, plans and benchmarks. Which to pick, with sources checked Dec 2026.",
  metaKeywords:
    "claude fable 5.2 vs gpt-6.2, gpt-6.2 vs claude fable 5.2, claude fable vs gpt-6.2 astra, gpt-6.2 astra vs claude, gpt-6.2 sol vs claude, claude vs gpt-6.2, best ai model december 2026, claude fable 5.2 vs gpt-6.2 coding, gpt-6.2 astra price, claude fable 5.2 price, gpt-6.2 vs claude benchmarks, which is better claude or gpt-6.2",
  categories: ["reviews", "deep-dives"],
  body: [
    { p: "**Claude Fable 5.2 scores slightly higher on independent tests and generates text faster, while GPT-6.2 Astra is far cheaper per task and easier to reach on a $20 plan.** Both cost $8 / $40 per million tokens in the API, but Artificial Analysis measured Fable 5.2 at $26.54 per task on its test suite against $4.00 for Astra. If you want the strongest model for long coding agents and have Claude Max, pick Fable 5.2. If you want frontier quality on ChatGPT Plus or the lowest cost, pick GPT-6.2 Astra, or Sol for everyday work." },
    { p: "We compared the two from Anthropic's and OpenAI's launch posts, model docs and pricing pages, plus Artificial Analysis's independent scores, all checked December 1, 2026. We did not run our own head-to-head tests. Each lab mostly compares itself against older rival models, so we flag who measured what." },

    { logos: ["claude", "chatgpt"] },
    { h2: "At a glance" },
    { table: {
      head: ["", "Claude Fable 5.2", "GPT-6.2 Astra", "GPT-6.2 Sol"],
      rows: [
        ["Maker", "Anthropic", "OpenAI", "OpenAI"],
        ["Released", "Nov 9, 2026", "Nov 17, 2026", "Nov 17, 2026"],
        ["API price (in / out per 1M)", "$8 / $40", "$8 / $40", "$2 / $10"],
        ["Cached input", "$0.20", "$0.40", "$0.10"],
        ["Context window", "1M tokens", "1.05M (922K max input)", "1.05M (922K max input)"],
        ["Max output", "128K", "128K", "128K"],
        ["Knowledge cutoff", "June 2026", "May 18, 2026", "June 1, 2026"],
        ["AA Intelligence Index (max)", "65", "62", "57 (Sol family)"],
        ["Output speed (AA)", "~109 tokens/s", "~40 tokens/s", "Not checked"],
        ["Cheapest consumer plan with it", "Claude Pro $20 (usage credits); included from Max $100", "ChatGPT Plus $20", "ChatGPT Plus $20"],
        ["Image output", "No (text only)", "Yes, via image generation tool", "Yes, via image generation tool"],
      ],
    } },

    { h2: "Which models are we comparing?" },
    { p: "**Claude Fable 5.2** is Anthropic's top widely available model, a tier above Claude Opus 5.5. Its twin, Claude Mythos 5.2, is the same model with lighter safeguards for vetted security and biomedical teams. Our [Claude Fable 5.2 review](/blog/claude-fable-5-2-review) covers it in depth." },
    { p: "**GPT-6.2** comes in two sizes. OpenAI calls **Astra** its frontier model \"for your hardest projects\" and **Sol** the efficient, everyday model. Astra is the fair match for Fable 5.2; Sol competes more with Claude Opus 5.5 ($4 / $20) and Sonnet 5.5 ($2 / $10)." },

    { h2: "Price" },
    { h3: "API pricing" },
    { p: "Per token, Fable 5.2 and GPT-6.2 Astra are identical at $8 input and $40 output per million tokens, and both halve that in batch mode. Differences show up elsewhere:" },
    { ul: [
      "**Caching:** Fable charges $0.20 per million cached tokens versus $0.40 for Astra, which matters when you resend a large codebase or document every turn.",
      "**Speed tiers:** Fable's fast mode costs $16 / $80 (2x) for up to 2.5x faster output. OpenAI's Fast mode is 2x the standard rate, and Ultrafast is 3x until February 28, 2027, then 6x.",
      "**Cost per task:** this is the number that decides your bill. Artificial Analysis spent $26.54 per task running Fable 5.2 at max effort versus $4.00 for Astra at max, because Fable thinks and writes far more tokens. At lower effort the gap narrows, but expect Fable to cost more per finished job.",
      "**Budget option:** GPT-6.2 Sol costs a quarter of Astra. Anthropic's closest equivalents are Opus 5.5 ($4 / $20) and Sonnet 5.5 ($2 / $10).",
    ] },
    { h3: "Consumer plans" },
    { table: {
      head: ["Plan", "Price", "Top model access"],
      rows: [
        ["ChatGPT Plus", "$20/mo", "GPT-6.2 Astra and Sol in ChatGPT Work and Codex"],
        ["ChatGPT Pro", "$100, $200 or $500/mo", "Astra and Sol with more usage; Ultrafast on Pro 500 (and Sol on Pro 200)"],
        ["Claude Pro", "$20/mo ($17 yearly)", "Fable 5.2 paid with usage credits"],
        ["Claude Max", "$100/mo", "Fable 5.2 up to half your weekly limit"],
        ["Claude Ultra", "$200/mo", "Fable 5.2 up to 50% of weekly limits"],
      ],
    } },
    { p: "On $20 plans, ChatGPT gives you more of its top model. OpenAI estimates Plus users get 6 to 50 local Codex messages per 5 hours on Astra and 17 to 180 on Sol; Claude Pro users pay extra for every Fable message. For daily Fable use, you need Claude Max or higher. Our [is ChatGPT Plus worth it](/blog/is-chatgpt-plus-worth-it) guide breaks down the ChatGPT tiers." },

    { h2: "Coding" },
    { p: "Both are built for agentic coding, and both run in their maker's coding agent: Fable 5.2 in [Claude Code](/tools/claude-code), GPT-6.2 in [OpenAI Codex](/tools/openai-codex)." },
    { ul: [
      "**Anthropic's numbers (vs the older GPT-6 Astra):** Fable 5.2 scored 49.1% on FrontierCode 2.0 versus 42.8%, and 69.9% on FrontierSWE v2 versus 65.5%. GPT-6.2 Astra had not launched yet, so these don't measure it.",
      "**OpenAI's numbers:** OpenAI says Astra and Sol land within half a point of each other on FrontierCode 2.0 at max settings, which makes Sol unusually strong for its price. It did not print a direct FrontierCode score against Fable 5.2.",
      "**Speed:** Artificial Analysis measured Fable 5.2 at about 109 output tokens a second against about 40 for Astra, so Fable streams code noticeably faster once it starts writing.",
      "**Behavior:** Anthropic's docs warn that at low and medium effort Fable may stop a long task early with a to-do list, so long agent runs work best at high effort or above.",
    ] },
    { p: "**Our read:** published evidence slightly favors Fable 5.2 on the hardest agentic coding, but no lab has published a clean, same-day head-to-head. If cost per task matters, GPT-6.2 Sol is the value pick. See [OpenAI Codex vs Claude Code](/blog/openai-codex-vs-claude-code) for the agents themselves." },

    { h2: "Reasoning, research and professional work" },
    { ul: [
      "**Artificial Analysis Intelligence Index:** Fable 5.2 leads at 65 (max) and 62 (high); Astra scores 62 (max) and 60 (high). At low effort the gap widens: 54 for Fable versus 46 for Astra.",
      "**Humanity's Last Exam with tools (Anthropic):** Fable 5.2 74.2% versus 57.2% for the older GPT-6 Astra.",
      "**Agents' Last Exam (OpenAI):** OpenAI says Astra scores 5.5 points ahead of Fable 5.2.",
      "**Legal (OpenAI):** on Harvey's LAB-AA v1.1, OpenAI says Astra's pass rate is more than double Fable 5.2's.",
      "**3D and design (OpenAI):** on Artificial Analysis's AA-3D leaderboard, OpenAI reports Astra at 1,318 Elo, Fable 5.2 at 1,271 and Sol at 1,259.",
      "**Computer use (Anthropic):** Fable 5.2 scored 89.3% on OSWorld 2.1 versus 79.5% for GPT-6 Astra.",
    ] },
    { p: "The pattern: each lab wins its own charts. The one neutral scorecard, Artificial Analysis, puts Fable 5.2 a few points ahead overall, while OpenAI's strongest claims are in legal work and agentic tasks." },

    { h2: "Writing" },
    { p: "No shared, independent writing benchmark covers both models, so treat any \"better writer\" claim with care. Anthropic says testers found Fable 5.2 communicates more clearly than Fable 5.1, and its docs note that it follows style rules very closely, to the point that a strict sentence-length rule can make prose choppy. OpenAI says Astra scores 6.2 points above GPT-6 Astra on GDPval v2, its test of real professional tasks, but it doesn't compare writing with Fable. In practice, most people judge writing by taste: try the same brief in both." },

    { h2: "Context, tools and multimodal" },
    { ul: [
      "**Context:** effectively a tie. Both take about 1 million tokens of input and write up to 128K tokens per response.",
      "**Inputs and outputs:** both accept text and images and return text. GPT-6.2 can call OpenAI's image generation tool to make images; Fable 5.2 can't create images.",
      "**API tools:** GPT-6.2 supports web search, file search, code interpreter, a hosted shell, apply_patch, skills, computer use, MCP and tool search in the Responses API. Fable 5.2 supports web search, code execution, computer use through Anthropic's toolset, MCP and server-side compaction.",
      "**Developer gotchas:** Fable 5.2 doesn't allow forced tool choice and thinking can't be turned off. GPT-6.2 rejects `none` reasoning effort and doesn't support OpenAI's cheaper Flex processing.",
    ] },

    { h2: "Privacy and safety" },
    { ul: [
      "**Data retention:** Fable 5.2 requires 30-day data retention on the API and isn't available under legacy zero data retention without Anthropic's approval.",
      "**Data residency:** OpenAI offers US and EU data residency for both GPT-6.2 models, with Ultrafast in the US only.",
      "**Security work:** both labs added tighter cybersecurity safeguards. Anthropic's classifiers block many cyber and biology requests on Fable (vetted teams can apply for Mythos 5.2), and OpenAI says it launched Astra with tighter safeguards on higher-risk cybersecurity help.",
    ] },

    { h2: "Choose Claude Fable 5.2 if" },
    { ul: [
      "You run long, autonomous coding or research agents and want the top independent score.",
      "You already pay for Claude Max, Ultra or Enterprise, where Fable is included.",
      "You need fast streaming output or heavy prompt caching on large codebases.",
      "Computer-use automation is central to your work.",
    ] },
    { h2: "Choose GPT-6.2 if" },
    { ul: [
      "You want frontier quality on a $20 plan: ChatGPT Plus includes Astra and Sol.",
      "Cost per finished task matters more than a few benchmark points.",
      "You do legal or 3D design work, where OpenAI's published results lead.",
      "You need image generation in the same workflow, or EU data residency.",
      "You want a cheaper everyday model from the same generation: GPT-6.2 Sol at $2 / $10.",
    ] },

    { h2: "FAQ" },
    { h3: "Is Claude Fable 5.2 better than GPT-6.2?" },
    { p: "On Artificial Analysis's independent Intelligence Index, Fable 5.2 scores 65 against 62 for GPT-6.2 Astra, a small lead. OpenAI's own tests show Astra ahead on legal work and Agents' Last Exam, so the better model depends on the task." },
    { h3: "Which is cheaper, Claude Fable 5.2 or GPT-6.2?" },
    { p: "Per token they match at $8 / $40, but GPT-6.2 Astra cost about $4 per task on Artificial Analysis's suite against $26.54 for Fable 5.2 at max effort. GPT-6.2 Sol is cheaper still at $2 / $10." },
    { h3: "Which is better for coding?" },
    { p: "Anthropic's published coding scores favor Fable 5.2, but they compare against the older GPT-6 Astra. GPT-6.2 Sol offers near-Astra coding at a quarter of the price, per OpenAI." },
    { h3: "Can I use Claude Fable 5.2 or GPT-6.2 for free?" },
    { p: "No. Neither is on its maker's free plan. GPT-6.2 starts with ChatGPT Plus at $20 a month; Fable 5.2 needs Claude Pro usage credits or a Max plan at $100." },
    { h3: "What is the difference between GPT-6.2 Astra and Sol?" },
    { p: "Astra is OpenAI's frontier model for the hardest tasks at $8 / $40 per million tokens. Sol is the efficient everyday model at $2 / $10, and both share a 1.05-million-token context window." },
    { h3: "Which has the bigger context window?" },
    { p: "They are close: GPT-6.2 lists 1.05 million tokens (922K max input) and Fable 5.2 lists 1 million. Both output up to 128K tokens." },

    { h2: "Verdict" },
    { p: "Fable 5.2 is the slightly stronger and faster model on neutral tests, and the better pick for long agentic work if your plan includes it. GPT-6.2 is the better deal: Astra matches Fable's per-token price with a much lower cost per task, ChatGPT Plus includes it, and Sol covers everyday work for a quarter of the price. For a wider view of the assistants, see [Claude vs ChatGPT](/blog/claude-vs-chatgpt), our [ChatGPT review](/blog/chatgpt-review), and where Google fits in [Gemini 4 explained](/blog/gemini-4-models-explained)." },

    { hr: true },
    { p: "Compare more assistants in the [AI chat category](/categories/chat) and coding agents in the [AI code category](/categories/code). Built an AI tool on Claude or GPT we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
