// Sources checked 2026-12-01 (official Google pages unless noted):
// - https://gemini.google/us/subscriptions/?hl=en : US prices Free $0 with a Google Account (Gemini 4 Hydrogen); Google AI Plus $4.99/mo (Hydrogen); Google AI Pro $19.99/mo (Gemini 4 Neon and Hydrogen); Google AI Ultra starting at $99.99/mo, $199.99/mo higher tier (Carbon, Neon, Hydrogen); "College students get a free Pro plan for one year"
// - https://gemini.google/subscriptions/ (Canada version, same plan structure) : Free 15 GB storage, limited Google Flow incl. limited Nano Banana Pro, Deep Research, image generation; Plus 400 GB, 200 Flow credits, video generation; Pro 5 TB, 1,000 Flow credits, Antigravity entry limits, YouTube Premium Lite (select countries); Ultra from 20 TB, 10,000 or 25,000 Flow credits, YouTube Premium Family
// - https://one.google.com/about/google-ai-plans/ : Plus has family sharing with up to five others; Pro adds YouTube Premium Lite, Google Home Premium Standard; Ultra 20x tier needed for Project Genie; students outside the US: Google AI Plus at no charge for one year, up to 70% off AI Pro, SheerID verification, varies by country
// - https://support.google.com/gemini/answer/16275805 : no AI plan "standard limits", Plus 2x, Pro 4x, Ultra 5x or 20x the Pro limits; refresh every 5 hours until weekly limit; context 32k free, 128k Plus, 1M Pro and Ultra; Deep Research and media generation use more of your usage; paid plans fall back to Flash-Lite at the limit; limits may change without notice
// - https://gemini.google/us/students/?hl=en : free 1-year Google AI Pro for eligible US college students 18+; redeem until December 31, 2026; payment method required; renews at $19.99/month unless canceled; eligibility re-verified each year
// - https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/ : free Gemini app users get Hydrogen via auto model selection; Hydrogen in Google Search for all users globally; free in AI Studio and API
// - https://9to5google.com/2026/11/18/gemini-4-neon/ (news) : Neon is for AI Pro and Ultra; picker shows Auto, Hydrogen, Neon, Carbon
// - https://aistudio.google.com/docs/pricing : free tier for Gemini 4 Hydrogen, 3.8 Flash, 3.5 Flash-Lite and others, not for Carbon, Argon or Neon; free-tier content used to improve Google products; Search grounding 5,000 free requests/month shared across Gemini 3 and newer
// - https://aistudio.google.com/docs/rate-limits : Free tier = active project, no billing; per-model free limits shown in AI Studio's rate-limit page; Tier 1 needs a linked billing account
// - https://support.google.com/notebooklm/answer/16213268 : Gemini Notebook free 100 notebooks, 50 sources each; Plus 200/100; Pro 500/300; Ultra 500/500 or 600
import type { Post } from "../types";

const post: Post = {
  slug: "is-gemini-free",
  title: "Is Gemini Free? What the Free Plan, AI Plus, AI Pro and Ultra Actually Include",
  excerpt:
    "Yes, Google Gemini is free with a Google account, using the Gemini 4 Hydrogen model. Here is exactly what the free plan includes, where its limits are, what Google AI Plus, Pro and Ultra add, the free API tier and the student offer.",
  seoTitle: "Is Gemini Free? What Free, Plus, Pro and Ultra Get (2026)",
  seoDescription:
    "Yes, Gemini is free with a Google account. What free includes, its limits, what AI Plus ($4.99), Pro and Ultra add, the free API and student deals.",
  metaKeywords:
    "is gemini free, is google gemini free, gemini free plan, gemini free vs pro, is gemini pro free, gemini free limits, google ai plus, google ai pro price, google ai ultra price, gemini free for students, is gemini api free, gemini free tier api, how much is gemini, gemini advanced free, is gemini 4 free",
  categories: ["guides", "reviews"],
  body: [
    { p: "**Yes, Gemini is free: anyone with a Google account can use the Gemini app at no cost, powered by Google's Gemini 4 Hydrogen model, with Deep Research, image generation and Gemini Notebook included.** The free plan has lower usage limits and a 32k-token context window. Paid plans start at $4.99 a month (Google AI Plus), and Google AI Pro at $19.99 unlocks the stronger Gemini 4 Neon. US college students can get Pro free for a year if they sign up by December 31, 2026." },
    { p: "We checked Google's subscription pages, the Gemini Apps help center, the Gemini API pricing docs and the student offer terms on December 1, 2026. Google publishes limits as multiples of the free tier rather than exact message counts, so where Google gives no number, we say so." },

    { logos: ["gemini"] },
    { h2: "Gemini plans compared" },
    { p: "US prices per month. \"Usage\" is Google's own multiple of the free plan's limits." },
    { table: {
      head: ["Plan", "Price", "Model", "Usage", "Context", "Storage", "Standout"],
      rows: [
        ["Free", "$0", "Gemini 4 Hydrogen", "Standard", "32k tokens", "15 GB", "Deep Research and images included"],
        ["Google AI Plus", "$4.99", "Gemini 4 Hydrogen", "2x free", "128k tokens", "400 GB", "Video generation, family sharing"],
        ["Google AI Pro", "$19.99", "Gemini 4 Neon + Hydrogen", "4x free", "1M tokens", "5 TB", "Neon, Antigravity, YouTube Premium Lite"],
        ["Google AI Ultra", "From $99.99 ($199.99 tier)", "Gemini 4 Carbon, Neon, Hydrogen", "5x or 20x Pro", "1M tokens", "From 20 TB", "Carbon, highest limits"],
      ],
    } },

    { h2: "What the free Gemini plan includes" },
    { p: "The free [Google Gemini](/tools/gemini) app is more generous than most free AI chatbots. With a Google account you get:" },
    { ul: [
      "**Gemini 4 Hydrogen**, Google's fast everyday model, picked for you through automatic model selection. Google released it on November 12, 2026.",
      "**Deep Research**, which browses the web and writes a cited report. It counts more heavily against your limit than a normal chat.",
      "**Image generation and editing** with Google's Nano Banana models, plus limited access to Google Flow.",
      "**Gemini Notebook** (formerly NotebookLM) for chatting with your own files: up to 100 notebooks with 50 sources each on the free plan.",
      "**Gemini in Google Search**: AI answers in Search also use Hydrogen for all users.",
      "**15 GB** of Google storage, the standard free amount.",
    ] },

    { h2: "Free plan limits: the catches" },
    { ul: [
      "**Usage caps:** free accounts get \"standard limits\" that refresh every 5 hours until you hit a weekly cap. Google doesn't publish the exact number of prompts.",
      "**Short memory per chat:** the free context window is 32k tokens, against 1 million on Pro and Ultra. Long PDFs or big codebases get cut off.",
      "**No Neon or Carbon:** the stronger Gemini 4 models are paid only.",
      "**No video generation:** Google lists video creation from Google AI Plus upward.",
      "**Heavy features drain faster:** Google says Deep Research and image or video generation \"consume more of your usage.\"",
      "**Limits move:** Google states they can change without notice.",
    ] },
    { p: "If you hit the cap often, the cheapest fix is Google AI Plus, which doubles the limits and quadruples the context window for $4.99." },

    { h2: "Google AI Plus, Pro and Ultra: what you pay for" },

    { h3: "Google AI Plus ($4.99 a month)" },
    { p: "Plus keeps the same model as free (Hydrogen) but doubles your usage, raises the context window to 128k tokens and adds video generation, 200 monthly Google Flow credits and 400 GB of storage you can share with up to five family members. It suits people who use Gemini daily and keep hitting the free limit but don't need a stronger model." },

    { h3: "Google AI Pro ($19.99 a month)" },
    { p: "Pro is the plan most people mean by \"Gemini Pro.\" It adds **Gemini 4 Neon**, Google's newer mid-tier model for analysis and coding, four times the free limits and a 1-million-token context window, enough for whole books or large codebases. You also get 5 TB of storage, 1,000 Flow credits, entry-level access to the [Google Antigravity](/tools/google-antigravity) coding agent, higher Gemini Notebook limits (500 notebooks, 300 sources each) and, in select countries, YouTube Premium Lite." },

    { h3: "Google AI Ultra (from $99.99 a month)" },
    { p: "Ultra is the only plan with **Gemini 4 Carbon**, Google's strongest model. It comes in two sizes: from $99.99 with 5x the Pro limits, and $199.99 with 20x. Both add at least 20 TB of storage, 10,000 or 25,000 Flow credits, YouTube Premium Family and the highest Antigravity limits. Only the 20x tier includes Project Genie. Ultra makes sense for professionals who run long research or coding jobs every day." },
    { p: "Not sure which model is which? Our [Gemini 4 models explained](/blog/gemini-4-models-explained) guide covers Carbon, Argon, Neon and Hydrogen in detail." },

    { h2: "Is Gemini free for students?" },
    { p: "Yes, in many countries, with conditions:" },
    { ul: [
      "**United States:** eligible college students aged 18 and over can claim **Google AI Pro free for one year**. You must redeem by December 31, 2026, add a payment method, and re-verify eligibility each year. Unless you cancel, it renews at $19.99 a month.",
      "**Other countries:** Google offers eligible students **Google AI Plus at no charge for one year**, with savings of up to 70% on Google AI Pro. Verification runs through SheerID and availability varies by country.",
    ] },
    { p: "Set a calendar reminder before the free year ends if you don't plan to pay. See our [best AI tools for students](/blog/best-ai-tools-for-students) for other free options." },

    { h2: "Is the Gemini API free?" },
    { p: "Yes, there is a free tier. In [Google AI Studio](/tools/google-ai-studio) and the Gemini API, a project without billing can call Gemini 4 Hydrogen, Gemini 3.8 Flash, Gemini 3.5 Flash-Lite and several other models for free, within rate limits shown on your AI Studio rate-limit page. Gemini 4 Carbon, Argon and Neon are paid only." },
    { ul: [
      "**Privacy trade-off:** on the free tier, Google says your prompts and responses are used to improve its products for most models. Don't send customer or confidential data without billing turned on.",
      "**Search grounding:** 5,000 grounded requests a month are free, shared across Gemini 3 and newer models, then $14 per 1,000.",
      "**Paid prices** start at $0.30 / $2.50 per million input / output tokens for 3.5 Flash-Lite and $1.50 / $7.50 for Gemini 4 Hydrogen.",
    ] },

    { h2: "Should you pay for Gemini?" },
    { ul: [
      "**Stay free** if you chat a few times a day, summarize emails or pages, or make the odd image. Hydrogen handles that well.",
      "**Get AI Plus ($4.99)** if you hit the free limits, want video generation, or need more Google storage anyway.",
      "**Get AI Pro ($19.99)** if you work with long documents or code, want Neon, or already pay for 2 TB or more of Google storage.",
      "**Get Ultra** only if you need Carbon or run long agent jobs daily.",
      "**Compare first:** ChatGPT Plus and Claude Pro both cost $20. Our [ChatGPT vs Gemini](/blog/chatgpt-vs-gemini) and [is ChatGPT Plus worth it](/blog/is-chatgpt-plus-worth-it) guides help you decide.",
    ] },

    { h2: "How we checked" },
    { p: "Prices, models and limits come from Google's US Gemini subscriptions page, the Google One AI plans page, the Gemini Apps usage-limits help article, the Gemini API pricing and rate-limit docs and the US student offer page, all read on December 1, 2026. We did not run usage tests to count prompts, because Google doesn't publish fixed numbers and says limits can change." },

    { h2: "FAQ" },
    { h3: "Is Google Gemini completely free?" },
    { p: "The Gemini app is free with a Google account and has no time limit. You pay only for higher limits and stronger models through Google AI Plus, Pro or Ultra." },
    { h3: "Is Gemini Pro free?" },
    { p: "Not normally. Google AI Pro costs $19.99 a month, but eligible US college students can get it free for one year if they redeem by December 31, 2026." },
    { h3: "What model does free Gemini use?" },
    { p: "Free Gemini uses Gemini 4 Hydrogen, chosen automatically. Gemini 4 Neon needs Google AI Pro and Gemini 4 Carbon needs Google AI Ultra." },
    { h3: "How many prompts do you get on free Gemini?" },
    { p: "Google doesn't publish an exact number. Free accounts get standard limits that refresh every 5 hours up to a weekly cap; Plus gets twice that and Pro four times." },
    { h3: "How much is Gemini per month?" },
    { p: "Google AI Plus is $4.99 a month, Google AI Pro $19.99 and Google AI Ultra from $99.99, with a $199.99 tier, in the US. Prices differ by country." },
    { h3: "Is the Gemini API free to use?" },
    { p: "Yes, within rate limits, for models like Gemini 4 Hydrogen and Gemini 3.8 Flash. Free-tier data may be used to improve Google's products, and Carbon, Argon and Neon require billing." },
    { h3: "Does free Gemini have Deep Research?" },
    { p: "Yes. Deep Research is on the free plan, but each report uses more of your limit than a normal chat." },

    { h2: "Bottom line" },
    { p: "Gemini is free, and the free plan is good enough for everyday questions, summaries and images. Pay $4.99 for AI Plus if you keep hitting the limit, or $19.99 for AI Pro if you want Gemini 4 Neon and a 1-million-token context. Students in the US should claim the free year of Pro before December 31, 2026. New to the app? Start with [how to use Gemini](/blog/how-to-use-gemini) and our full [Gemini review](/blog/gemini-review)." },

    { hr: true },
    { p: "Browse more free and paid assistants in the [AI chat category](/categories/chat). Built an AI tool with a generous free plan we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
