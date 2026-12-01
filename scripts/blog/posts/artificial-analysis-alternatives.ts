// Sources checked 2026-12-01 (each site fetched live):
// - https://artificialanalysis.ai/methodology/intelligence-benchmarking : Intelligence Index v5.0.2, 9 evaluations in 4 equally weighted categories (knowledge work, coding, science, general)
// - https://artificialanalysis.ai/leaderboards/models : leaderboard shows index, time per task and cost per task; #1 Claude Fable 5.2 (Max) at 65
// - https://artificialanalysis.ai/methodology/performance-benchmarking : speed tests every 6 hours, 5-day averages, time to first token, output tokens/s
// - https://artificialanalysis.ai/pricing : free to browse; Pro $417/month per seat with API access and data export; Enterprise custom
// - https://arena.ai/ and https://arena.ai/blog/lmarena-is-now-arena/ : lmarena.ai redirects to arena.ai; "LMArena is now Arena" announced Jan 28, 2026; free to use
// - https://arena.ai/faq : anonymous pairwise votes, Bradley-Terry ratings with style control
// - https://arena.ai/leaderboard and https://arena.ai/leaderboard/text : categories (text, WebDev, vision, text-to-image, image edit, video, search, document, agent); text #1 Gemini 4 Carbon (High) 1,527 on Nov 22, 2026; ~9.24M votes; Coding Index #1 Claude Fable 5.2
// - https://openrouter.ai/rankings : ranks models by tokens processed per week; #1 DeepSeek V4.1 Flash 1017 at 107.3T tokens/week
// - https://openrouter.ai/anthropic/claude-sonnet-4.5/providers : model pages list per-provider input/output prices per 1M tokens
// - https://epoch.ai/benchmarks and https://epoch.ai/benchmarks/eci : Benchmarking Hub with 102 benchmarks and 433 models; Epoch Capabilities Index combines 50+ benchmarks; record Claude Fable 5.2 at 173 (Nov 9, 2026, preliminary); nonprofit, free
// - https://epoch.ai/benchmarks/swe-bench-pro/review : Epoch flags SWE-Bench Pro, citing audits estimating 30%+ of tasks broken
// - https://www.vellum.ai/llm-leaderboard : redirects to https://llmleaderboard.com/ ("Curated by Anita Kirkovska", updated Nov 19, 2026; benchmarks, agent index vs cost, speed, prices; CSV/JSON download)
// - https://livebench.ai and https://github.com/LiveBench/LiveBench : LiveBench 2.0, contamination-limited private task sets; suites include reasoning, coding, data analysis, browser, research and long agentic tasks
// - https://www.swebench.com/ : Verified (500 human-validated tasks), Multimodal, Multilingual, Lite, Full leaderboards
// - https://labs.scale.com/leaderboard/swe_bench_pro_public : SWE-Bench Pro run by Scale
// - https://labs.scale.com/leaderboard : scale.com/leaderboard redirects here; 14 benchmarks incl. HLE (Diamond), SWE-Bench Pro, MCP Atlas, Remote Labor Index; HLE Diamond #1 Claude Fable 5.2 (high) 72.40
// - https://lastexam.ai/ : Humanity's Last Exam by Center for AI Safety and Scale AI, 2,500 questions
// - https://www.tbench.ai/ : Terminal-Bench 4.1; #1 Copilot Fusion (max) in GitHub Copilot at 71.2%, listed Nov 17, 2026
// - https://aider.chat/docs/leaderboards/ : last updated Nov 20, 2025 (stale)
// - https://huggingface.co/posts/burtenshaw/596060753193040 and https://huggingface.co/OpenEvals : Open LLM Leaderboard retired March 2025, archived
// - https://llm-stats.com/ : 300+ models, composite score, speed, price, benchmarks; #1 Claude Fable 5.2
// - https://pricepertoken.com/ : input, output and cached-input prices, updated Dec 1, 2026; free, ad-supported
// - https://artificialanalysis.ai/models/open-source : open-weights view of the index
// Left out (could not verify): current SWE-bench Verified #1, LiveBench 2.0 #1, OpenRouter latency/throughput fields, llm-stats operator.
import type { Post } from "../types";

const post: Post = {
  slug: "artificial-analysis-alternatives",
  title: "Artificial Analysis Alternatives: 10 Places to Compare AI Models on Quality, Price and Speed (2026)",
  excerpt:
    "Artificial Analysis is the go-to benchmark site for AI models, but it answers one kind of question. These alternatives cover human preference, real usage, coding, open models, provider prices and expert evals, with what each measures and what it costs.",
  seoTitle: "Artificial Analysis Alternatives (2026): 10 Free Options",
  seoDescription:
    "The best Artificial Analysis alternatives for comparing AI models: Arena, OpenRouter, Epoch AI, SWE-bench, Scale Labs and more, grouped by need. Dec 2026.",
  metaKeywords:
    "artificial analysis alternatives, artificial analysis, sites like artificial analysis, llm leaderboard, ai model leaderboard, best llm leaderboard, lmarena alternative, arena ai leaderboard, openrouter rankings, epoch ai benchmarks, swe-bench leaderboard, llm price comparison, compare ai models, ai benchmark sites, open llm leaderboard replacement",
  categories: ["guides", "reviews"],
  body: [
    { p: "**The best Artificial Analysis alternatives are Arena (formerly LMArena) for human-preference rankings, OpenRouter for real usage and per-provider prices, and Epoch AI for research-grade benchmark data. For coding, check SWE-bench and Terminal-Bench; for hard expert questions, Scale Labs and Humanity's Last Exam.** All of them are free to browse. Use two or three together, because they rarely agree on who is #1." },
    { p: "We visited every site on December 1, 2026, and describe what each one measures and how, from its own methodology pages. We did not run our own benchmarks, and we don't sell a competing leaderboard. For a deeper look at Artificial Analysis itself, read our [Artificial Analysis review](/blog/artificial-analysis-review)." },
    { logos: ["artificial-analysis", "arena-ai", "openrouter", "scale-ai", "langfuse", "braintrust"] },

    { h2: "Why look beyond Artificial Analysis?" },
    { p: "[Artificial Analysis](/tools/artificial-analysis) runs its own tests on models and API providers. Its Intelligence Index (v5.0.2) blends 9 evaluations across knowledge work, coding, science and general reasoning, and it measures speed every 6 hours, averaged over 5 days. It is free to browse; API access and data export need the Pro plan at $417 a month per seat." },
    { p: "People look elsewhere for four reasons:" },
    { ul: [
      "**A composite score hides trade-offs.** One number can't tell you which model writes best or fixes bugs best.",
      "**Benchmarks aren't preferences.** A model can score well and still feel worse to use.",
      "**Price and speed vary by provider.** You may need live per-provider prices for the exact model you'll call.",
      "**Data access costs money.** Exports and the API sit behind the $417 Pro plan.",
    ] },

    { h2: "Quick picks" },
    { ul: [
      "**Best for which model people prefer:** [Arena](/tools/arena-ai), formerly LMArena.",
      "**Best for real-world usage and provider prices:** [OpenRouter](/tools/openrouter) rankings.",
      "**Best research-grade benchmark data:** Epoch AI Benchmarking Hub.",
      "**Best for coding agents:** SWE-bench and Terminal-Bench.",
      "**Best for contamination-resistant scores:** LiveBench 2.0.",
      "**Best for expert-level and enterprise evals:** Scale Labs leaderboards and Humanity's Last Exam.",
      "**Best all-in-one table with downloads:** LLM Leaderboard (formerly Vellum's) and llm-stats.",
      "**Best for testing on your own data:** [Langfuse](/tools/langfuse) or [Braintrust](/tools/braintrust).",
    ] },

    { h2: "Artificial Analysis alternatives compared" },
    { table: {
      head: ["Site", "Best for", "What it measures", "Free?", "Standout"],
      rows: [
        ["[Arena](/tools/arena-ai)", "Crowd preference", "Blind head-to-head votes", "Yes", "Text, coding, image, video and search arenas"],
        ["[OpenRouter](/tools/openrouter)", "Usage and provider prices", "Tokens processed per week; price per provider", "Yes", "Shows what developers actually pay for"],
        ["Epoch AI", "Research data", "102 benchmarks, Capabilities Index", "Yes", "Nonprofit, methodology in the open"],
        ["SWE-bench", "Coding", "Fixing real GitHub issues", "Yes", "Human-validated Verified set"],
        ["Terminal-Bench", "Coding agents", "Tasks in a real terminal", "Yes", "Ranks agent plus model combos"],
        ["LiveBench", "Fresh, uncontaminated scores", "Private, rotating task sets", "Yes", "Hard to train on the test"],
        ["Scale Labs", "Expert and enterprise evals", "Private expert-built benchmarks", "Yes", "HLE, SWE-Bench Pro, MCP Atlas"],
        ["LLM Leaderboard", "One-page comparison", "Benchmarks, price, speed", "Yes", "CSV and JSON download"],
        ["llm-stats", "Quick specs lookup", "Composite score, price, context", "Yes", "Covers 300+ models"],
        ["pricepertoken", "Price only", "Input, output and cached prices", "Yes", "Updated daily"],
      ],
    } },

    { h2: "Who is #1 depends on where you look" },
    { p: "Here is how the top spot differed across sites in late November 2026. Rankings move weekly; treat these as a snapshot, not advice." },
    { table: {
      head: ["Site", "Ranking", "#1 at the time"],
      rows: [
        ["Artificial Analysis", "Intelligence Index", "Claude Fable 5.2 (Max)"],
        ["Arena", "Text leaderboard (Nov 22)", "Gemini 4 Carbon (High)"],
        ["OpenRouter", "Weekly token usage", "DeepSeek V4.1 Flash"],
        ["Epoch AI", "Capabilities Index (Nov 9, preliminary)", "Claude Fable 5.2"],
        ["Scale Labs", "Humanity's Last Exam (Diamond)", "Claude Fable 5.2 (high)"],
        ["Terminal-Bench 4.1", "Agent and model (Nov 17)", "Copilot Fusion (max) in GitHub Copilot"],
      ],
    } },
    { p: "The pattern is useful: benchmark sites favor the strongest reasoning model, voters favor the model whose answers they like reading, and usage favors the cheapest model that is good enough." },

    { h2: "Crowd preference: which model do people like?" },
    { h3: "1. Arena (formerly LMArena): best for human preference" },
    { p: "[Arena](/tools/arena-ai) shows you two anonymous answers to your prompt and asks which is better. Votes feed a Bradley-Terry rating with \"style control\" to reduce the pull of longer, prettier answers, and only votes cast while models are hidden count. LMArena renamed itself Arena on January 28, 2026, and lmarena.ai now redirects to arena.ai." },
    { ul: [
      "**What it covers:** text, WebDev, vision, document, search, text-to-image, image editing and video, plus agent and coding indexes. The text board has about 9.2 million votes.",
      "**Price:** free to use and browse.",
      "**Limits:** it measures what voters prefer in short chats, not accuracy on hard tasks. Arena makes its money selling evaluations to AI labs and enterprises, the same companies it ranks.",
    ] },

    { h2: "Price and speed: what does it cost to run?" },
    { h3: "2. OpenRouter rankings: best for real usage and provider prices" },
    { p: "[OpenRouter](/tools/openrouter) routes API calls to hundreds of models, so its rankings show which models developers actually spend tokens on each week. In late November, DeepSeek V4.1 Flash led with about 107 trillion tokens a week. Each model page lists the input and output price per million tokens at every provider that hosts it." },
    { ul: [
      "**Best for:** picking the cheapest provider for a model you've chosen, and spotting models that win in production.",
      "**Price:** rankings are free; you pay per token if you use the API.",
      "**Limits:** popularity isn't quality. Cheap models top usage charts because they are cheap.",
    ] },
    { h3: "3. pricepertoken: best for price alone" },
    { p: "pricepertoken.com lists input, output and cached-input prices and context windows for models across providers, updated daily, with a few benchmark scores. It's free and ad-supported. Use it as a price check, not a quality guide." },

    { h2: "Research-grade benchmarks" },
    { h3: "4. Epoch AI: best for serious benchmark data" },
    { p: "Epoch AI is a nonprofit that tracks 102 benchmarks across 433 models and runs several itself, including GPQA Diamond, FrontierMath and SWE-bench Verified. Its Epoch Capabilities Index puts 50+ benchmarks on one scale, anchored so that Claude 3.5 Sonnet scores 130 and GPT-5 scores 150. It also audits benchmarks, and has flagged SWE-Bench Pro as unreliable." },
    { ul: [
      "**Best for:** researchers, analysts and journalists who need sourced numbers and trends over time.",
      "**Price:** free.",
      "**Limits:** no speed data and little on per-provider pricing; new models can take time to appear.",
    ] },
    { h3: "5. LLM Leaderboard (formerly Vellum) and llm-stats: best one-page tables" },
    { p: "Vellum's old leaderboard URL now redirects to **llmleaderboard.com**, curated by Anita Kirkovska and updated November 19, 2026. It combines benchmark rankings, an agent index plotted against cost, speed, time to first token and prices, with CSV and JSON downloads. **llm-stats.com** covers 300+ models with a composite score, context windows, output speed and price per million tokens." },
    { ul: [
      "**Best for:** a quick side-by-side table, or free data to drop in a spreadsheet.",
      "**Limits:** both mostly aggregate scores published elsewhere, and neither says much about who runs it or how often each figure is checked.",
    ] },

    { h2: "Coding benchmarks" },
    { h3: "6. SWE-bench: best for real bug fixing" },
    { p: "SWE-bench tests whether a model can resolve real GitHub issues. **SWE-bench Verified** uses 500 human-validated tasks and is the version most labs quote; the site also has Lite, Full, Multimodal and Multilingual boards. Scale runs a harder spin-off, SWE-Bench Pro." },
    { ul: [
      "**Price:** free.",
      "**Limits:** scores depend heavily on the agent harness used, and popular benchmarks risk training contamination. Epoch cites audits estimating that 30% or more of SWE-Bench Pro tasks are broken.",
    ] },
    { h3: "7. Terminal-Bench: best for coding agents" },
    { p: "Terminal-Bench (tbench.ai), now at version 4.1, scores agents on tasks they must complete in a real terminal. It ranks the agent and model together, which is closer to how you'll actually use tools like Claude Code or GitHub Copilot. Artificial Analysis also uses Terminal-Bench inside its index." },
    { p: "One to skip: the Aider polyglot leaderboard hasn't been updated since November 2025. Our [best AI coding tools](/blog/best-ai-coding-tools) guide covers the agents themselves." },
    { h3: "8. LiveBench: best for contamination-resistant scores" },
    { p: "LiveBench 2.0 keeps its task sets private and runs every model itself, on the principle that a public task is a contaminated task. Suites cover reasoning, coding, data analysis, browser use, research and long agentic jobs. It's free, though the leaderboard loads in the browser and changes as tasks rotate." },

    { h2: "Expert and enterprise evals" },
    { h3: "9. Scale Labs leaderboards: best for expert-built tests" },
    { p: "Scale AI's leaderboards, formerly branded SEAL, now live at labs.scale.com. They cover 14 benchmarks built by human experts with private data, including Humanity's Last Exam (Diamond), SWE-Bench Pro, MCP Atlas for tool use and the Remote Labor Index. **Humanity's Last Exam**, created by the Center for AI Safety and [Scale AI](/tools/scale-ai), is 2,500 expert questions and is the hardest general test most labs report." },
    { ul: [
      "**Price:** free to browse.",
      "**Limits:** private datasets can't be checked independently, and not every new model is tested right away.",
    ] },
    { h3: "10. Your own evals: Langfuse and Braintrust" },
    { p: "No public leaderboard knows your prompts. Once you have a shortlist, run 50-100 real examples through each model and score them. [Langfuse](/tools/langfuse) (open source) and [Braintrust](/tools/braintrust) handle datasets, scoring and comparisons. OpenAI shut its own Evals dashboard on November 30, 2026, and points users to Promptfoo; see our [OpenAI Agent Builder alternatives](/blog/openai-agent-builder-alternatives) for details." },

    { h2: "What about open models?" },
    { p: "The **Hugging Face Open LLM Leaderboard is gone**: Hugging Face retired it in March 2025 and archived it. For open-weight models now, use Artificial Analysis's open-weights view, OpenRouter's usage rankings (an open model, DeepSeek V4.1 Flash, tops them), or Epoch's hub. Our [best open source AI models](/blog/best-open-source-ai-models) list sums up the current leaders, licenses and hardware needs." },

    { h2: "How to choose" },
    { ul: [
      "**Choosing a chatbot to use every day?** Start with Arena, then try the top two yourself.",
      "**Choosing an API model for a product?** Artificial Analysis or Epoch for quality, OpenRouter for price per provider, then your own evals.",
      "**Choosing a coding model or agent?** SWE-bench Verified and Terminal-Bench, read together.",
      "**Need numbers for a report?** Epoch AI, which documents its methods and sources.",
      "**Want data without paying $417 a month?** Download LLM Leaderboard's CSV or use Epoch's free data.",
      "**Picking an open model to self-host?** Artificial Analysis open-weights view plus our open models guide.",
    ] },

    { h2: "How we picked" },
    { p: "We fetched every site live on December 1, 2026, and read its methodology, FAQ or about page to confirm what it measures, who runs it and whether it's free. We dropped sites that are retired (the Hugging Face Open LLM Leaderboard) or stale (Aider polyglot). We did not run models ourselves, and we quote rankings only as a dated snapshot. We favored sites that explain their methods and cover models released in the past month." },

    { h2: "FAQ" },
    { h3: "What is the best alternative to Artificial Analysis?" },
    { p: "Arena is the best alternative for human-preference rankings, OpenRouter for real usage and per-provider prices, and Epoch AI for research-grade benchmark data. Each answers a different question, so use more than one." },
    { h3: "Is Artificial Analysis free?" },
    { p: "Yes, the website is free to browse. API access, data export and custom charts need the Pro plan at $417 a month per seat; Enterprise is custom-priced." },
    { h3: "Is LMArena the same as Arena?" },
    { p: "Yes. LMArena renamed itself Arena on January 28, 2026, and lmarena.ai redirects to arena.ai. It began as Chatbot Arena at UC Berkeley." },
    { h3: "What happened to the Hugging Face Open LLM Leaderboard?" },
    { p: "Hugging Face retired it in March 2025 and archived it. For open models, use the Artificial Analysis open-weights page, OpenRouter rankings or Epoch AI." },
    { h3: "Which AI leaderboard is most reliable?" },
    { p: "No single one. Epoch AI and Artificial Analysis publish the most detailed methods, Arena reflects real user preference, and LiveBench limits contamination. Trust a model when several of them agree." },
    { h3: "Where can I compare LLM API prices?" },
    { p: "OpenRouter model pages show the price at every provider for a given model, Artificial Analysis compares providers on price and speed, and pricepertoken lists prices across models, updated daily." },
    { h3: "What is the best leaderboard for coding models?" },
    { p: "SWE-bench Verified for fixing real GitHub issues and Terminal-Bench for agents working in a terminal. Arena's WebDev board adds human votes on generated web apps." },

    { h2: "Final verdict" },
    { p: "Artificial Analysis remains a strong first stop for a composite view of quality, speed and price. Pair it with Arena to see what people prefer, OpenRouter to see what developers pay for, and SWE-bench or Terminal-Bench if you code. Then test your top two models on your own prompts, because that's the only leaderboard that matches your work." },

    { hr: true },
    { p: "Browse more research and model tools in the [AI research category](/categories/research). Built a model benchmark or comparison tool we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
