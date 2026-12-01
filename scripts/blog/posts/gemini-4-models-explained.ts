// Sources checked 2026-12-01 (official Google pages unless noted):
// - https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/ : Argon announced Sept 30, 2026; frontier model for coding, enterprise knowledge work (legal, finance) and cyber defense; output limit raised to 1M tokens from 64K; first to trusted cyber defenders (Fairwind Program), then paid API customers and Google AI Ultra; intro API price $2/$10 per 1M, then $4/$20; DeepSWE v1.1 77.9%, Zapier AutomationBench 51.3%
// - https://9to5google.com/2026/10/13/gemini-app-4-argon/ (news) : Oct 13, 2026 Argon reached Google AI Pro and Ultra in the Gemini app (Ultra only before); intro API pricing until Nov 30, 2026, then $4/$20
// - https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/ : Carbon general release Nov 10, 2026 (to cyber defenders two weeks earlier); Google's strongest model; uses more tokens than Argon; Argon recommended for most software engineering and knowledge work; Gemini app, AI Mode and Antigravity for Google AI Ultra only; API for paying developers; $2/$10 intro through Nov 30, 2026, then $4/$20; free Antigravity top tier for scientists for six months (application)
// - https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/ : Hydrogen Nov 12, 2026; fast everyday coding and agentic model; 1M context, up to 1M output; $1.50/$7.50 flat; thinking low/medium/high (default)/xhigh; free Gemini app users get it via auto model selection; Search for all users; AI Studio and API all tiers; Antigravity for Pro and Ultra; AA Intelligence Index 51 (high) vs Argon 50, 54 at xhigh; Terminal-Bench 4.1 57% vs 18.2% for 3.8 Flash; 2.5x faster than 3.8 Flash
// - https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/ : Neon Nov 18, 2026; balances depth and efficiency between Carbon and Hydrogen; 1M context; $3 input, $0.15 cached, $15 output; Gemini app for Pro and Ultra; API paid tier; Antigravity for Pro and Ultra; AA Intelligence Index 61 at xhigh (#3); AA Coding Agent Index 58.6 (#1); 32% lower cost per task than Carbon at default high thinking
// - https://9to5google.com/2026/11/18/gemini-4-neon/ (news) : app picker now Auto, Everyday help (4 Hydrogen), Deeper analysis (4 Neon), Code & complex work (4 Carbon); Neon takes Argon's place; 3.1 Pro going away
// - https://aistudio.google.com/docs/pricing : Carbon and Argon $4/$20 (cached $0.20, batch $2/$10); Neon $3/$15; Hydrogen $1.50/$7.50; only Hydrogen has a free tier among Gemini 4 models; 3.8 Flash $0.75/$3.75 through 2026, $1.50/$7.50 from Jan 1, 2027
// - https://gemini.google/us/subscriptions/?hl=en : Free $0 (Gemini 4 Hydrogen); AI Plus $4.99/mo (Hydrogen); AI Pro $19.99/mo (Neon and Hydrogen); AI Ultra from $99.99/mo, $199.99 higher tier (Carbon, Neon, Hydrogen)
// - https://support.google.com/gemini/answer/16275805 : context 32k free, 128k Plus, 1M Pro and Ultra; Plus 2x, Pro 4x standard limits, Ultra 5x or 20x Pro; limits refresh every 5 hours up to a weekly cap
// - https://artificialanalysis.ai/models/claude-fable-5-2 and https://artificialanalysis.ai/models/gpt-6-2-astra : Intelligence Index Claude Fable 5.2 65 (max), GPT-6.2 Astra 62 (max)
import type { Post } from "../types";

const post: Post = {
  slug: "gemini-4-models-explained",
  title: "Gemini 4 Explained: Carbon, Argon, Neon and Hydrogen, and Which One You Get",
  excerpt:
    "Google's Gemini 4 family has four models: Carbon, Argon, Neon and Hydrogen. Here is what each one is for, which Gemini plan or API tier gets it, what it costs per million tokens, and which to pick.",
  seoTitle: "Gemini 4: Carbon, Argon, Neon and Hydrogen Explained (2026)",
  seoDescription:
    "Gemini 4 has four models: Carbon, Argon, Neon and Hydrogen. What each does, which plan gets it, API prices and context, all checked December 2026.",
  metaKeywords:
    "gemini 4, gemini 4 models, gemini 4 carbon, gemini 4 argon, gemini 4 neon, gemini 4 hydrogen, gemini 4 pricing, gemini 4 api price, is gemini 4 free, gemini 4 release date, gemini 4 carbon vs argon, gemini 4 neon vs hydrogen, which gemini 4 model is best, gemini 4 context window, gemini 4 for coding",
  categories: ["guides", "deep-dives"],
  body: [
    { p: "**Gemini 4 is Google's current model family, and it has four members: Carbon (the strongest), Argon (the first frontier release), Neon (the mid-tier) and Hydrogen (the fast, cheap one).** In the Gemini app, free users get Hydrogen, Google AI Pro ($19.99 a month) adds Neon, and only Google AI Ultra (from $99.99) gets Carbon. Developers pay $1.50 to $4 per million input tokens, and only Hydrogen has a free API tier." },
    { p: "Everything below comes from Google's own launch posts, the Gemini API pricing page and the Gemini plans page, plus news coverage where Google's pages are silent, all checked on December 1, 2026. We did not benchmark the models ourselves; every score here is attributed to whoever published it." },

    { logos: ["gemini"] },
    { h2: "Gemini 4 at a glance" },
    { p: "API prices are per million tokens, input / output, at standard rates. Google's introductory Argon and Carbon prices ($2 / $10) ended on November 30, 2026." },
    { table: {
      head: ["Model", "Best for", "Released", "Gemini app", "API price", "Context"],
      rows: [
        ["**Gemini 4 Carbon**", "Hardest long-running coding, research and security work", "Nov 10, 2026 (general release)", "Google AI Ultra only", "$4 / $20", "Not stated by Google"],
        ["**Gemini 4 Argon**", "Frontier coding and knowledge work through the API", "Sept 30, 2026 (announced)", "Replaced by Neon in the model picker", "$4 / $20", "Not stated; up to 1M output tokens"],
        ["**Gemini 4 Neon**", "Near-frontier quality at a lower cost per task", "Nov 18, 2026", "Google AI Pro and Ultra", "$3 / $15", "1M tokens"],
        ["**Gemini 4 Hydrogen**", "Fast everyday chat, coding and agents", "Nov 12, 2026", "Everyone, including free", "$1.50 / $7.50", "1M tokens, up to 1M output"],
      ],
    } },
    { p: "The names are elements, not a size ladder, so they don't sort neatly. Think of it this way: Carbon is the top model, Argon is the earlier frontier model that developers can still call, Neon is the new middle, and Hydrogen is the default most people will actually use." },

    { h2: "The four Gemini 4 models, one by one" },

    { h3: "Gemini 4 Carbon: Google's strongest model" },
    { p: "Google calls Carbon its strongest model so far, aimed at work that pushes a model to its limit: multi-step coding and debugging, open-ended research, long agentic workflows and cybersecurity. It went to vetted cyber defenders through Google's Fairwind Program first, then reached everyone else on November 10, 2026." },
    { ul: [
      "**What it's for:** tasks where getting it right matters more than speed or cost. Google says Carbon spends more tokens than Argon to explore, reason and check its work.",
      "**Who gets it:** Google AI Ultra subscribers in the Gemini app, AI Mode in Search and [Google Antigravity](/tools/google-antigravity), plus all paying developers in [Google AI Studio](/tools/google-ai-studio) and the Gemini API.",
      "**API price:** $4 input and $20 output per million tokens, $0.20 for cached input, and half price in batch. There is no free API tier.",
      "**Published results:** Google says Carbon ranked first on CursorBench 4.0, Perplexity's WANDR and Zapier's AutomationBench, and that it cut the per-attempt breach rate in its red-team tests to 0.8% from 3.1% on Argon. These are Google's numbers.",
      "**Extra:** Antigravity users on Ultra get a `/swarm` preview for coordinating teams of agents, and Google offers eligible scientists six months of Antigravity's top tier for free through an application.",
    ] },

    { h3: "Gemini 4 Argon: the first Gemini 4 model" },
    { p: "Argon opened the family on September 30, 2026, pitched at real-world coding, legal and finance work, and cyber defense. It raised the output limit to 1 million tokens, up from 64,000 on earlier models, so it can write very long files or reports in one go. It reached Google AI Pro and Ultra in the Gemini app on October 13." },
    { ul: [
      "**Where it is now:** when Neon launched, 9to5Google reported that Neon took Argon's place in the app's model picker. Argon is still listed on the Gemini API pricing page for developers.",
      "**API price:** $4 / $20 per million tokens, the same as Carbon. In its Carbon post, Google still recommends Argon over Carbon for most software engineering and knowledge work, because Carbon uses more tokens.",
      "**Published results:** 77.9% on DeepSWE v1.1 and 51.3% on Zapier's AutomationBench, per Google.",
    ] },

    { h3: "Gemini 4 Neon: the middle of the range" },
    { p: "Neon arrived on November 18, 2026, and sits between Carbon and Hydrogen. Google built it for complex coding, analysis and enterprise workflows where you want close to frontier quality without Carbon's cost." },
    { ul: [
      "**Who gets it:** Google AI Pro and Ultra subscribers in the Gemini app (it is the \"Deeper analysis\" option), Pro and Ultra users in Antigravity, and paid API developers.",
      "**API price:** $3 input, $0.15 cached input and $15 output per million tokens. Context window: 1 million tokens.",
      "**Published results:** Google cites a score of 61 on the Artificial Analysis Intelligence Index at its highest thinking level (third overall at launch), first place on Artificial Analysis's Coding Agent Index at 58.6, and a 32% lower cost per task than Carbon at default settings.",
    ] },

    { h3: "Gemini 4 Hydrogen: the fast default" },
    { p: "Hydrogen, released November 12, 2026, is the model most people will meet. Google calls it the \"daily driver\" for agentic workflows: fast, cheap and good enough for most coding and chat." },
    { ul: [
      "**Who gets it:** everyone. Free Gemini app users get it through automatic model selection, it powers AI answers in Google Search for all users, and it is the only Gemini 4 model on the free API tier.",
      "**API price:** $1.50 input and $7.50 output per million tokens, flat across the full 1-million-token context. It can also write up to 1 million output tokens.",
      "**Thinking levels:** low, medium, high (the default) and a new xhigh.",
      "**Published results:** Google says Hydrogen scores 51 on the Artificial Analysis Intelligence Index at default settings, one point above Argon, and 54 at xhigh. It scored 57% on Terminal-Bench 4.1 versus 18.2% for Gemini 3.8 Flash and finishes tasks about 2.5 times faster than that model.",
    ] },

    { h2: "Which Gemini 4 model you get on each plan" },
    { p: "Google's plan page lists models per tier, and the help center lists the context window and relative usage. US prices:" },
    { table: {
      head: ["Plan", "Price", "Gemini 4 models", "Context window", "Usage vs free"],
      rows: [
        ["Free", "$0", "Hydrogen (via Auto)", "32k tokens", "Standard"],
        ["Google AI Plus", "$4.99/mo", "Hydrogen", "128k tokens", "2x"],
        ["Google AI Pro", "$19.99/mo", "Neon, Hydrogen", "1M tokens", "4x"],
        ["Google AI Ultra", "From $99.99/mo; $199.99 tier", "Carbon, Neon, Hydrogen", "1M tokens", "5x or 20x the Pro limits"],
      ],
    } },
    { p: "Limits refresh every 5 hours until you hit a weekly cap, and paid users who run out can keep chatting on a Flash-Lite model. In the app, the picker now reads **Auto**, **Everyday help** (Hydrogen), **Deeper analysis** (Neon) and **Code & complex work** (Carbon). For the full breakdown of what the free tier includes, see [Is Gemini free?](/blog/is-gemini-free)" },

    { h2: "Gemini 4 API pricing" },
    { p: "Prices per million tokens from the Gemini API pricing page, checked December 1, 2026. Batch requests cost half the standard rate." },
    { table: {
      head: ["Model", "Input", "Cached input", "Output", "Free API tier"],
      rows: [
        ["Gemini 4 Carbon", "$4.00", "$0.20", "$20.00", "No"],
        ["Gemini 4 Argon", "$4.00", "$0.20", "$20.00", "No"],
        ["Gemini 4 Neon", "$3.00", "$0.15", "$15.00", "No"],
        ["Gemini 4 Hydrogen", "$1.50", "$0.075", "$7.50", "Yes"],
        ["Gemini 3.8 Flash (for reference)", "$0.75", "$0.075", "$3.75", "Yes"],
      ],
    } },
    { p: "Two things to plan for. First, the cheap launch prices are gone: Argon and Carbon doubled to $4 / $20 on December 1. Second, Gemini 3.8 Flash and 3.6 Flash double to $1.50 / $7.50 on January 1, 2027, the same as Hydrogen, so for most new projects Hydrogen is the better buy. Free-tier traffic may be used to improve Google's products, so keep sensitive data on the paid tier." },

    { h2: "How Gemini 4 compares with Claude and GPT" },
    { p: "On Artificial Analysis's Intelligence Index, the most-cited independent leaderboard, Neon scores 61 (per Google), OpenAI's GPT-6.2 Astra 62 and Anthropic's Claude Fable 5.2 65 at their highest settings. Those gaps are small, and the index blends many tests. On price, Gemini 4 is cheaper: Carbon costs half of GPT-6.2 Astra or Claude Fable 5.2 per token ($4 / $20 versus $8 / $40). Anthropic's own launch table shows Carbon ahead of Fable 5.2 on AutomationBench (53.9% vs 51.4%) but behind on agentic coding tests. For the full picture, read our [Claude Fable 5.2 vs GPT-6.2](/blog/claude-fable-5-2-vs-gpt-6-2) comparison, [ChatGPT vs Gemini](/blog/chatgpt-vs-gemini) and [Claude vs Gemini](/blog/claude-vs-gemini)." },

    { h2: "Which Gemini 4 model should you use?" },
    { ul: [
      "**Everyday chat, email, summaries, quick code:** Hydrogen. It is free in the app and the cheapest Gemini 4 model in the API.",
      "**Serious analysis or coding on a $20 budget:** Neon, through Google AI Pro. It is the best Gemini 4 model you can get without Ultra.",
      "**The hardest multi-hour coding or research jobs:** Carbon, if you can justify Ultra or $4 / $20 API pricing. Expect it to use more tokens per task.",
      "**An existing Argon integration:** it still works in the API at the same price as Carbon. Test Neon, which is 25% cheaper per token and scored higher on the Intelligence Index than Hydrogen, which in turn edged Argon.",
      "**High-volume API work (classification, extraction, chat bots):** Hydrogen, or Gemini 3.5 Flash-Lite at $0.30 / $2.50 if quality holds.",
      "**Agentic coding in an IDE:** Neon or Carbon inside [Google Antigravity](/tools/google-antigravity), which needs a paid Pro or Ultra plan for Gemini 4.",
    ] },

    { h2: "How we researched this" },
    { p: "We read Google's launch post for each Gemini 4 model, the Gemini API pricing page, the Gemini subscriptions page and the Gemini Apps help center on December 1, 2026, and used 9to5Google's reporting for app changes Google didn't document itself. We did not run our own tests. Benchmark figures are vendor-reported or from Artificial Analysis and are labeled that way. Google says app limits can change without notice." },

    { h2: "FAQ" },
    { h3: "What is Gemini 4?" },
    { p: "Gemini 4 is Google's latest family of AI models, released from September to November 2026. It has four models: Carbon, Argon, Neon and Hydrogen, which power the [Gemini app](/tools/gemini), AI Mode in Search, Antigravity and the Gemini API." },
    { h3: "When did Gemini 4 come out?" },
    { p: "Google announced Gemini 4 Argon on September 30, 2026. Carbon reached general availability on November 10, Hydrogen on November 12 and Neon on November 18, 2026." },
    { h3: "Is Gemini 4 free?" },
    { p: "Partly. Gemini 4 Hydrogen is free in the Gemini app and on the free Gemini API tier. Neon needs Google AI Pro ($19.99 a month) and Carbon needs Google AI Ultra (from $99.99 a month)." },
    { h3: "What is the difference between Gemini 4 Carbon and Argon?" },
    { p: "Carbon is Google's stronger, later model for the hardest tasks and uses more tokens per job. Argon came first and Google still recommends it over Carbon for most software and knowledge work. Both cost $4 / $20 per million tokens in the API, but only Carbon is in the Gemini app, on Ultra." },
    { h3: "Which Gemini 4 model is best for coding?" },
    { p: "Carbon for the hardest, longest coding tasks, and Neon for most professional coding at lower cost. Google cites Neon as first on Artificial Analysis's Coding Agent Index at launch. Hydrogen is the pick for fast, cheap everyday coding." },
    { h3: "How much does the Gemini 4 API cost?" },
    { p: "From $1.50 / $7.50 per million input / output tokens for Hydrogen, $3 / $15 for Neon, and $4 / $20 for Argon and Carbon. Batch requests are half price, and only Hydrogen has a free tier." },
    { h3: "What is the Gemini 4 context window?" },
    { p: "Neon and Hydrogen take 1 million tokens. Google doesn't state a context window for Carbon or Argon, though Argon can write up to 1 million output tokens. In the Gemini app, free users get 32k tokens, Plus 128k, and Pro and Ultra 1 million." },

    { h2: "Bottom line" },
    { p: "For most people, Gemini 4 means Hydrogen, and it is free. If you pay for one plan, Google AI Pro is the sweet spot because it unlocks Neon, a 1-million-token context and four times the free limits for $19.99. Ultra and Carbon are for people whose work genuinely needs the strongest model. Developers should default to Hydrogen and move up only when tests show a gap. Our [Gemini review](/blog/gemini-review) and [how to use Gemini](/blog/how-to-use-gemini) guide cover the app itself." },

    { hr: true },
    { p: "Browse every assistant we track in the [AI chat category](/categories/chat) and coding tools in the [AI code category](/categories/code). Built an AI tool on Gemini we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
