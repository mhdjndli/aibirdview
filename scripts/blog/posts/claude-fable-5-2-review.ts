// Sources checked 2026-12-01 (official Anthropic pages unless noted):
// - https://www.anthropic.com/claude-fable-and-mythos-5-2 : announced November 9, 2026; Fable 5.2 and Mythos 5.2 are the same model, Fable with stronger cyber and bio safeguards for everyone, Mythos for vetted cyber and biomedical orgs; "a step above Opus 5.5 in almost all the capabilities we evaluated"; start with Opus 5.5 for most tasks; outputs up to 30% faster than 5.1; $8/$40; fast mode up to 2.5x faster at $16/$80; effort low to max, medium default in Claude apps and Claude Code; at high effort roughly matches Opus 5.5 at max on FrontierCode 2.0 for about half the cost per task; benchmark table (FrontierCode 2.0 49.1% vs Opus 5.5 45.5%, GPT-6 Astra 42.8%, Gemini 4 Carbon 41.1%; FrontierSWE v2 69.9/62.3/65.5/61.2; AutomationBench 51.4/42.5/41.4/53.9; Terminal-Bench-Science 0.1 74.6/58.7/68.1/64.8; OSWorld 2.1 89.3/87.2/79.5/81.5; HLE with tools 74.2/67.7/57.2; Remote Labor Index 41.3/21.3/20.8; AA-Briefcase Elo 1785 vs Opus 5.5 1800); cyber/bio classifier blocks about 55% fewer than Fable 5.1, blocked queries fall back to Opus 4.8 (cyber) or Opus 5 (bio); AI R&D capabilities deliberately limited to about Opus 5.5 level
// - https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2 : claude-fable-5-2; 1M context, 128K output; adaptive thinking always on; API default effort high; $8 input, $0.20 cache reads, $40 output; batch $4/$20; fast mode $16/$80; Fable 5.1 was $10/$50; 30-day data retention required, not under legacy ZDR; no forced tool choice; behaviors: may end turns before work is done at low/medium effort, long tool runs with little text, follows style rules closely; refusals can fall back to Opus 4.8 or Opus 5; available on Claude API, AWS, Bedrock, Google Cloud, Microsoft Foundry
// - https://platform.claude.com/docs/en/about-claude/models/overview : Fable 5.2 $8/$40, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 from $0.10/$0.50; all 1M context, 128K output, Jun 2026 knowledge cutoff; Anthropic says start with Opus 5.5 for most workloads
// - https://claude.com/pricing : Free (Sonnet, Haiku, no Fable); Pro $20/mo or $17/mo yearly, "Fable, paid with usage credits", includes Claude Code; Max $100 "Fable included, up to half your weekly limit"; Ultra $200, 50% of weekly limits; Team premium seats 50%; Enterprise includes Fable, usage billed at API rates
// - https://artificialanalysis.ai/models/claude-fable-5-2 : Intelligence Index 65 (max, #1 of 96), 62 (xhigh and high), 56 (medium), 54 (low); $26.54 per index task at max; about 109 output tokens/s; Opus 5.5 scores 59; released Nov 9, 2026
// - https://openai.com/index/introducing-gpt-6-2-astra-sol/ : OpenAI says GPT-6.2 Astra more than doubles Claude Fable 5.2's pass rate on Harvey LAB-AA v1.1 and leads AA-3D (1,318 Elo vs Fable 5.2 1,271)
// - https://platform.claude.com/docs/en/models/mythos-5-2/overview and https://www.anthropic.com/claude/mythos : Mythos 5.2 only via Anthropic's Cyber or Life Sciences Verification Programs
import type { Post } from "../types";

const post: Post = {
  slug: "claude-fable-5-2-review",
  title: "Claude Fable 5.2 Review: Anthropic's Top Model, What It Costs and Who Should Use It",
  excerpt:
    "Claude Fable 5.2 is Anthropic's most capable widely available model, released November 9, 2026. We cover its $8 / $40 API price, which Claude plans include it, how it compares with Opus 5.5 and Mythos 5.2, published benchmarks, and its real limits.",
  seoTitle: "Claude Fable 5.2 Review: Price, Plans, Benchmarks (2026)",
  seoDescription:
    "Claude Fable 5.2 is Anthropic's strongest public model: $8/$40 per million tokens, in Max and Enterprise plans. Benchmarks and limits checked Dec 2026.",
  metaKeywords:
    "claude fable 5.2, claude fable 5.2 review, claude fable, fable 5.2 pricing, claude fable 5.2 api, claude fable 5.2 vs opus 5.5, claude mythos 5.2, claude fable 5.2 benchmarks, is claude fable 5.2 free, claude fable 5.2 claude code, claude fable 5.2 context window, claude fable pro plan, claude-fable-5-2",
  categories: ["reviews", "deep-dives"],
  body: [
    { p: "**Claude Fable 5.2 is the strongest AI model most people can use today: Anthropic released it on November 9, 2026, and it tops Artificial Analysis's Intelligence Index with a score of 65.** It costs $8 per million input tokens and $40 per million output tokens, twice Claude Opus 5.5. In the Claude apps it is included on Max, Ultra, Team premium seats and Enterprise, while Pro users pay for it with usage credits. For most everyday work, Anthropic itself says to start with Opus 5.5." },
    { p: "This review rests on Anthropic's announcement, its API documentation and pricing pages, Artificial Analysis's independent scores and OpenAI's competing claims, all read on December 1, 2026. We did not run our own tests, so every benchmark is attributed to whoever published it." },

    { logos: ["claude"] },
    { h2: "Claude Fable 5.2 at a glance" },
    { table: {
      head: ["Spec", "Claude Fable 5.2"],
      rows: [
        ["Released", "November 9, 2026"],
        ["API model ID", "`claude-fable-5-2`"],
        ["API price", "$8 input / $40 output per million tokens; cache reads $0.20; batch $4 / $20"],
        ["Fast mode", "Up to 2.5x faster output at $16 / $80"],
        ["Context window", "1M tokens, 128K max output"],
        ["Knowledge cutoff", "June 2026"],
        ["Effort levels", "Low, medium, high, xhigh, max (thinking always on)"],
        ["Claude apps", "Max, Ultra, Team premium, Enterprise; Pro via usage credits; not on Free"],
        ["Platforms", "Claude API, Claude Code, AWS, Amazon Bedrock, Google Cloud, Microsoft Foundry"],
        ["Sibling model", "Claude Mythos 5.2 (same model, vetted organizations only)"],
      ],
    } },

    { h2: "What is Claude Fable 5.2?" },
    { p: "Fable is Anthropic's tier above Opus, built for demanding reasoning and long agentic jobs: multi-hour coding sessions, research, and tasks that run through many tools and subagents. Fable 5.2 replaces Fable 5.1 and, unusually, costs less: Fable 5.1 was $10 / $50 per million tokens. Anthropic says outputs are up to 30% faster than the 5.1 models and that testers found it communicates more clearly." },
    { p: "Fable 5.2 and **Claude Mythos 5.2** are the same underlying model. Fable ships with stronger cybersecurity and biology safeguards and is open to everyone; Mythos drops some of those safeguards and is only for organizations approved through Anthropic's Cyber or Life Sciences Verification Programs. If you are not a vetted security or biomedical team, Fable is the version you get." },

    { h2: "Where Fable 5.2 sits in the Claude lineup" },
    { p: "Anthropic describes Fable 5.2 as \"a step above Opus 5.5 in almost all the capabilities we evaluated,\" but its own docs recommend starting with Opus 5.5 and moving up only when your tests on Opus at higher effort fall short." },
    { table: {
      head: ["Model", "Best for", "API price (in / out)", "Speed"],
      rows: [
        ["Claude Fable 5.2", "Hardest reasoning and long agentic work", "$8 / $40", "Moderate"],
        ["Claude Opus 5.5", "Default for agentic coding and knowledge work", "$4 / $20", "Moderate"],
        ["Claude Sonnet 5.5", "Speed and intelligence balance", "$2 / $10", "Fast"],
        ["Claude Haiku 5.5", "High-volume classification, extraction, routing", "From $0.10 / $0.50", "Fastest"],
        ["Claude Mythos 5.2", "Vetted cyber and life-sciences teams", "$8 / $40", "Moderate"],
      ],
    } },
    { p: "All five models have a 1-million-token context window and 128K output. The practical choice is between Opus 5.5 and Fable 5.2. Anthropic's own figure helps: at high effort, Fable 5.2 roughly matches Opus 5.5 at max effort on its FrontierCode 2.0 coding test, for about half the cost per task." },

    { h2: "Which Claude plans include Fable 5.2" },
    { p: "Per Claude's pricing page on December 1, 2026:" },
    { table: {
      head: ["Plan", "Price", "Fable 5.2 access"],
      rows: [
        ["Free", "$0", "Not included (Sonnet and Haiku only)"],
        ["Pro", "$20/mo, or $17/mo billed yearly", "Paid with usage credits"],
        ["Max", "$100/mo", "Included, up to half your weekly limit"],
        ["Ultra", "$200/mo", "Included, up to 50% of weekly limits"],
        ["Team", "$25 standard / $125 premium per seat monthly", "Premium seats, up to 50% of weekly limits"],
        ["Enterprise", "$20/seat/mo yearly plus usage at API rates", "Included"],
      ],
    } },
    { p: "Fable 5.2 also runs in [Claude Code](/tools/claude-code), Anthropic's coding agent, on the same plans. Note that the Claude apps and Claude Code default to **medium** effort, while the API defaults to high; switch it up for hard tasks. Our [how to use Claude Code](/blog/how-to-use-claude-code) guide shows where to change the model and effort." },

    { h2: "Published benchmarks" },
    { p: "These are Anthropic's launch numbers, mostly at each model's highest effort. Note that Anthropic compared against OpenAI's older **GPT-6 Astra**, not GPT-6.2, which launched eight days later." },
    { table: {
      head: ["Benchmark (Anthropic-reported)", "Fable 5.2", "Opus 5.5", "GPT-6 Astra", "Gemini 4 Carbon"],
      rows: [
        ["FrontierCode 2.0 (agentic coding)", "49.1%", "45.5%", "42.8%", "41.1%"],
        ["FrontierSWE v2 (agentic coding)", "69.9%", "62.3%", "65.5%", "61.2%"],
        ["Terminal-Bench-Science 0.1", "74.6%", "58.7%", "68.1%", "64.8%"],
        ["OSWorld 2.1 (computer use)", "89.3%", "87.2%", "79.5%", "81.5%"],
        ["Humanity's Last Exam (with tools)", "74.2%", "67.7%", "57.2%", "Not listed"],
        ["AutomationBench (business workflows)", "51.4%", "42.5%", "41.4%", "53.9%"],
        ["Remote Labor Index", "41.3%", "21.3%", "20.8%", "Not listed"],
      ],
    } },
    { p: "**Independent view:** Artificial Analysis ranks Fable 5.2 first of 96 models on its Intelligence Index at 65 (max effort), 62 at high or xhigh, and 54 at low, against 59 for Opus 5.5. It also measured about 109 output tokens a second, but at max effort its test suite cost $26.54 per task, against $4.00 for OpenAI's GPT-6.2 Astra at max." },
    { p: "**Where it loses:** Gemini 4 Carbon beats it on AutomationBench in Anthropic's own table, and Opus 5.5 edges it on the AA-Briefcase Elo rating (1,800 vs 1,785). OpenAI says GPT-6.2 Astra, released November 17, more than doubles Fable 5.2's pass rate on Harvey's legal benchmark and leads it on Artificial Analysis's AA-3D leaderboard. See our [Claude Fable 5.2 vs GPT-6.2](/blog/claude-fable-5-2-vs-gpt-6-2) breakdown." },

    { h2: "Strengths" },
    { ul: [
      "**Long, hard coding and agent work.** It leads Anthropic's agentic coding tests by several points over Opus 5.5 and roughly doubles Opus 5.5 on the Remote Labor Index of real freelance-style tasks.",
      "**Big context, big output.** 1 million tokens in and up to 128K out, so it can read a large codebase and write long files.",
      "**Cheaper than the model it replaces.** $8 / $40 against $10 / $50 for Fable 5.1, and cache reads at $0.20 per million tokens make repeated long prompts cheap.",
      "**Speed options.** Fast mode generates up to 2.5x faster for double the price, available in the API and Claude Code.",
      "**Wide availability.** Same model ID on Anthropic's API, AWS, Google Cloud and Microsoft Foundry.",
    ] },

    { h2: "Limits and trade-offs" },
    { ul: [
      "**Cost per task.** The per-token price is double Opus 5.5, and at max effort it can think for a long time. Artificial Analysis measured $26.54 per task at max effort, more than six times GPT-6.2 Astra's $4.00.",
      "**Not on the free plan, and metered on Pro.** Pro users pay usage credits for every Fable message; included access starts with Max at $100.",
      "**Security work is restricted.** Fable's classifiers block many cybersecurity and biology requests. Anthropic says blocks fell about 55% versus Fable 5.1, and blocked requests can fall back to Opus 4.8 or Opus 5, but defenders who need the full model must apply for Mythos 5.2.",
      "**Privacy rules.** API use requires 30-day data retention; it isn't available under legacy zero data retention unless Anthropic authorizes it.",
      "**Quirks to manage.** Anthropic's docs say that at low and medium effort it sometimes stops a long task early with a list of what's left, can run long chains of tool calls with little explanation, and keeps thinking even when told not to.",
      "**Developer changes.** Thinking can't be turned off and forced tool choice isn't supported, so some older integrations need edits.",
    ] },

    { h2: "Who should use Claude Fable 5.2" },
    { ul: [
      "**Use it** for multi-hour coding agents, large refactors, research that chains many tools, and hard technical analysis where a wrong answer is costly.",
      "**Use it on Max or Enterprise** if you will reach for it daily; on Pro, credits add up fast.",
      "**Skip it** for everyday chat, writing and quick coding. Opus 5.5 or Sonnet 5.5 in [Claude](/tools/claude) costs less and Anthropic recommends them first.",
      "**Skip it for high-volume API jobs** like tagging or extraction, where Haiku 5.5 is 80 times cheaper per input token.",
    ] },

    { h2: "How we reviewed it" },
    { p: "We read Anthropic's November 9 announcement, the Claude Platform model docs, migration notes and pricing, and the Claude.com plans page, then checked independent results from Artificial Analysis and OpenAI's competing claims, all on December 1, 2026. We did not run hands-on tests. Benchmarks are vendor-reported unless marked as Artificial Analysis." },

    { h2: "FAQ" },
    { h3: "What is Claude Fable 5.2?" },
    { p: "Claude Fable 5.2 is Anthropic's most capable widely available AI model, released November 9, 2026, for demanding reasoning, coding and long agentic tasks. It sits above Claude Opus 5.5 in Anthropic's lineup." },
    { h3: "How much does Claude Fable 5.2 cost?" },
    { p: "In the API it costs $8 per million input tokens and $40 per million output tokens, with batch at half price and fast mode at $16 / $80. In the Claude apps it is included on Max ($100 a month) and higher, and paid with usage credits on Pro." },
    { h3: "Is Claude Fable 5.2 free?" },
    { p: "No. The free Claude plan includes Sonnet and Haiku but not Fable." },
    { h3: "Is Claude Fable 5.2 better than Opus 5.5?" },
    { p: "On most published tests, yes: Anthropic calls it a step above Opus 5.5, and Artificial Analysis scores it 65 vs 59. But it costs twice as much per token, and Anthropic recommends starting with Opus 5.5 for most work." },
    { h3: "What is the difference between Claude Fable 5.2 and Mythos 5.2?" },
    { p: "They are the same model. Fable 5.2 has stronger cyber and biology safeguards and is open to all customers, while Mythos 5.2 is limited to organizations verified through Anthropic's Cyber or Life Sciences programs." },
    { h3: "Can I use Claude Fable 5.2 in Claude Code?" },
    { p: "Yes. Fable 5.2 is available in Claude Code on plans that include it, with medium effort by default and an optional fast mode." },
    { h3: "What is Claude Fable 5.2's context window?" },
    { p: "1 million tokens, with up to 128,000 output tokens per response." },

    { h2: "Final verdict" },
    { p: "Claude Fable 5.2 is the most capable model you can buy without special access, and it is cheaper than the Fable it replaced. It earns its price on long, hard coding and agent jobs, not on everyday prompts. If you are on Claude Max or Enterprise, make it your go-to for difficult work. On Pro or the API, start with Opus 5.5 and step up to Fable when a task clearly beats it. For the wider Claude picture, read our [Claude review](/blog/claude-review) and [Claude vs ChatGPT](/blog/claude-vs-chatgpt)." },

    { hr: true },
    { p: "Browse more assistants in the [AI chat category](/categories/chat) and coding agents in the [AI code category](/categories/code). Built an AI tool on Claude we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
