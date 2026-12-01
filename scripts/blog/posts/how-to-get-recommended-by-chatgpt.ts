// Sources checked 2026-12-01 (official documentation only):
// - https://developers.openai.com/api/docs/bots (redirected from platform.openai.com/docs/bots) : OAI-SearchBot "is for search"; sites that block it are left out of ChatGPT search answers but can still appear as navigational links; GPTBot is for training; ChatGPT-User acts for users and robots.txt rules may not apply; OAI-AdsBot validates pages submitted as ads on ChatGPT; each setting is independent; changes take about 24 hours
// - https://help.openai.com/articles/9237897-chatgpt-search : ChatGPT ranks results using multiple factors for relevant, reliable information; placement not guaranteed; to be eligible allow OAI-SearchBot and OpenAI's searchbot IP addresses at your host or CDN
// - https://help.openai.com/en/articles/11128490 : "Product results are not ads"; merchants ranked on factors like availability, price, quality; inputs include structured metadata from providers and third-party content; Shopify stores included via Shopify Catalog; other merchants apply at chatgpt.com/merchants
// - https://developers.openai.com/commerce/guides/get-started and https://developers.openai.com/commerce : businesses start in Business Hub (chatgpt.com/business-hub), product feeds via upload, HTTPS URL or SFTP; claim your business and manage how it appears in ChatGPT
// - https://openai.com/index/powering-product-discovery-in-chatgpt/ (2026-03-24) : initial Instant Checkout was not flexible enough; merchants use their own checkout; focus on product discovery via Agentic Commerce Protocol feeds
// - https://docs.perplexity.ai/guides/bots : PerplexityBot surfaces and links websites in Perplexity search results and is not used to train foundation models; Perplexity-User fetches for user questions and generally ignores robots.txt
// - https://support.claude.com/en/articles/8896518 : ClaudeBot collects training content; Claude-User fetches pages for user questions; Claude-SearchBot indexes to improve search results; blocking each has the stated effect
// - https://developers.google.com/search/docs/appearance/ai-features (updated 2025-12-10) : no additional requirements or special optimizations for AI Overviews or AI Mode; page must be indexed and snippet-eligible; no AI text files, markup or special schema needed; keep Merchant Center and Business Profile up to date; query fan-out
// - https://developers.google.com/crawling/docs/google-extended (updated 2026-11-24) : Google-Extended covers Gemini app and Vertex AI training and grounding, not Search; does not affect inclusion or ranking in Google Search
// - https://support.google.com/webmasters/answer/16908024 : Search generative AI control in Search Console, rolled out to all sites by August 31, 2026, covers AI Overviews, AI Mode and Discover AI features; not a ranking signal elsewhere in Search; does not affect training
// - https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview (2026-02-10) : AI Performance report shows citations in Microsoft Copilot and Bing AI summaries; recommends clear headings, tables, FAQ sections, data-backed claims and IndexNow
// - https://www.indexnow.org/faq : IndexNow supported by Bing, Yandex, Naver, Seznam.cz, Yep and Amazon; not Google; submission doesn't guarantee indexing
// - https://llmstxt.org/ : llms.txt proposed by Jeremy Howard, September 3, 2024; none of the OpenAI, Anthropic, Perplexity or Google crawler docs above say they read it
// - https://www.hubspot.com/aeo-grader : free one-off check across ChatGPT, Perplexity and Gemini; https://peec.ai/pricing : Starter $95/mo; https://otterly.ai/pricing : Lite EUR 29/mo
import type { Post } from "../types";

const post: Post = {
  slug: "how-to-get-recommended-by-chatgpt",
  title: "How to Get Your Product Recommended by ChatGPT, Perplexity, Gemini and Claude (2026)",
  excerpt:
    "How AI assistants decide which products to mention, based on OpenAI, Google, Perplexity, Anthropic and Bing documentation, and the nine things a founder can actually do about it, from crawler access to third-party listings.",
  seoTitle: "How to Get Recommended by ChatGPT (2026): 9 Steps",
  seoDescription:
    "How ChatGPT, Perplexity, Gemini and Claude pick products to mention, and 9 steps to get cited: crawler access, listings, reviews and llms.txt facts.",
  metaKeywords:
    "how to get recommended by chatgpt, how to get mentioned by chatgpt, how to rank in chatgpt, get your brand in chatgpt answers, how does chatgpt recommend products, chatgpt seo, generative engine optimization, geo seo, how to appear in perplexity, how to show up in ai overviews, ai search optimization, llms.txt, oai-searchbot, answer engine optimization, how to get cited by ai",
  categories: ["guides"],
  body: [
    { p: "**To get recommended by ChatGPT and other AI assistants, make sure their search crawlers can read your site, publish plain facts (what you do, who it's for, price) on your own pages, and get the same facts repeated on trusted third-party pages: directories, comparison articles, review sites and forums.** When an assistant searches the web, it picks from pages it can crawl and that answer the question clearly. There's no special file or markup that guarantees a mention. This guide is built on official documentation from OpenAI, Google, Perplexity, Anthropic and Microsoft, checked in December 2026, not SEO folklore." },
    { p: "One honest caveat: nobody outside these companies knows their ranking formulas, and none of them sells organic placement. What follows is what the vendors themselves document, plus the practical steps that follow from it." },

    { h2: "How AI assistants choose which products to mention" },
    { p: "Answers come from two places. The model's training data gives it general knowledge of well-known brands. Live web search gives it current pages, which it reads and often cites. For product questions (\"best AI note taker for sales calls\"), the assistants lean heavily on search, so the same work that makes you findable on the web makes you mentionable in AI answers." },
    { ul: [
      "**[ChatGPT](/tools/chatgpt) search:** OpenAI says it ranks results using multiple factors meant to find relevant, reliable information, and that placement isn't guaranteed. To be eligible, your site must allow OAI-SearchBot. For shopping, OpenAI says product results are not ads and that merchants are ranked on factors like availability, price and quality, using provider metadata and third-party content.",
      "**Google AI Overviews and AI Mode:** Google says there are no additional requirements or special optimizations. A page must be indexed and eligible to show a snippet in Google Search. Both features use \"query fan-out\", running several related searches, so pages that answer sub-questions (pricing, comparisons, use cases) get more chances.",
      "**[Perplexity](/tools/perplexity):** PerplexityBot surfaces and links websites in Perplexity's results. Perplexity says it isn't used to train foundation models.",
      "**[Claude](/tools/claude):** Anthropic runs Claude-SearchBot to index content for search results and Claude-User to fetch pages when a user asks.",
      "**Microsoft Copilot:** Bing Webmaster Tools now shows how often your pages are cited in Copilot and Bing AI summaries. Microsoft's advice: clear headings, tables, FAQ sections and claims backed by data.",
    ] },
    { p: "The pattern across all five: be crawlable, be indexed, answer clearly, and be described consistently by other sites." },

    { h2: "What you need" },
    { ul: [
      "Access to your robots.txt and your CDN or host's bot settings.",
      "Google Search Console and Bing Webmaster Tools set up for your domain (both free).",
      "A one-paragraph facts sheet: product name, one-line description, category, who it's for, pricing, founding year.",
      "A list of 20-30 questions buyers ask an AI assistant in your category.",
    ] },

    { h2: "9 steps to get recommended by ChatGPT and other AI assistants" },
    { ol: [
      "**Allow the AI search crawlers.** In robots.txt, don't block OAI-SearchBot (ChatGPT search), PerplexityBot (Perplexity), Claude-SearchBot (Claude), Googlebot and Bingbot. OpenAI says sites that block OAI-SearchBot are left out of ChatGPT search answers. Also check your CDN: OpenAI asks sites to allow its published searchbot IP addresses, and some hosts block AI bots by default. Changes to OpenAI's bots take about 24 hours to apply.",
      "**Decide on training separately.** Training crawlers are separate from search crawlers. You can block GPTBot (OpenAI training) or ClaudeBot (Anthropic training) and still appear in ChatGPT and Claude search. Google-Extended controls Gemini app and Vertex AI use, and Google says it does not affect inclusion or ranking in Google Search. To opt out of AI Overviews and AI Mode specifically, Google added a Search generative AI control in Search Console, rolled out to all sites by August 31, 2026; leave it on if you want to be cited.",
      "**State the facts on your own site in plain text.** A clear homepage headline, a public pricing page with exact plans and limits, an about page with the company name and founders, and a use-case page per job. Put key facts in HTML text, not only in images or behind a login. Assistants quote what they can read.",
      "**Publish pages that match buyer questions.** \"Best X for Y\", \"[Competitor] alternatives\" and \"[You] vs [Competitor]\" are the questions people now ask assistants. Write honest comparison pages with tables and FAQs; Bing explicitly recommends clear headings, tables and FAQ sections.",
      "**Get listed on third-party sites.** OpenAI says ChatGPT shopping draws on third-party content, and assistants routinely cite directories, review sites and listicles. Submit to the AI directories your buyers use (our [directory list](/blog/best-ai-tool-directories) has prices and review times), including a [free AI BirdView listing](/submit). Claim G2 or similar profiles if you sell to businesses.",
      "**Keep your entity info consistent.** Use the same product name, one-liner, category and pricing everywhere: your site, directories, LinkedIn, Crunchbase, GitHub, app stores. Contradictions (an old price on one site, a former name on another) give assistants a reason to hedge or skip you.",
      "**Earn reviews and real mentions.** Ask satisfied users for reviews on G2, Product Hunt or app stores, and appear where your users discuss tools: podcasts, newsletters, community threads. Never post fake reviews; it breaks platform rules and can break consumer-protection law.",
      "**Sell physical or digital products? Use the official feeds.** OpenAI lets businesses claim a business profile and submit product feeds through its Business Hub; Shopify stores are included through Shopify Catalog. For Google, keep Merchant Center and your Business Profile up to date, which Google lists as a best practice for AI features. (OpenAI scaled back its Instant Checkout in March 2026; merchants now send buyers to their own checkout.)",
      "**Measure, then repeat monthly.** Search Console counts AI Overviews and AI Mode traffic inside the Web search report, and Bing's AI Performance report shows Copilot citations. Run your 20-30 buyer questions through ChatGPT, Perplexity, Gemini and Claude each month, or use a tracker; see our [AI search visibility tools](/blog/best-ai-search-visibility-tools) guide.",
    ] },

    { h2: "Example robots.txt for AI search" },
    { p: "This allows search and user-requested fetches by OpenAI, Perplexity and Anthropic while opting out of training. Adapt it; blocking training is a business choice, not a requirement." },
    { ul: [
      "**User-agent: OAI-SearchBot** / Allow: /",
      "**User-agent: ChatGPT-User** / Allow: /",
      "**User-agent: PerplexityBot** / Allow: /",
      "**User-agent: Claude-SearchBot** / Allow: /",
      "**User-agent: Claude-User** / Allow: /",
      "**User-agent: GPTBot** / Disallow: / (OpenAI training)",
      "**User-agent: ClaudeBot** / Disallow: / (Anthropic training)",
      "**User-agent: Google-Extended** / Disallow: / (Gemini app and Vertex AI; does not affect Google Search)",
    ] },
    { p: "Note that robots.txt isn't a complete control for user-triggered fetches: OpenAI says robots.txt rules may not apply to ChatGPT-User, and Perplexity says Perplexity-User generally ignores robots.txt because a person asked for the page." },

    { h2: "What about llms.txt?" },
    { p: "llms.txt is a proposal, published by Jeremy Howard on September 3, 2024, for a Markdown file that summarizes a site for AI agents. It's cheap to add and can help coding agents read developer docs. But as of December 2026, none of the crawler documentation from OpenAI, Google, Perplexity or Anthropic says they use it to choose what to cite, and Google's AI features guide says you don't need to create new machine-readable files or AI text files. Treat its effect on recommendations as unproven, and don't let it replace the steps above." },

    { h2: "Common mistakes" },
    { ul: [
      "**Blocking every AI bot at the CDN** to stop training, which also removes you from ChatGPT, Perplexity and Claude search.",
      "**Buying \"guaranteed ChatGPT placement\".** No AI assistant sells organic placement. ChatGPT now runs ads, but OpenAI says its product results are not ads.",
      "**Keyword-stuffed or AI-spun pages.** Assistants cite pages that answer clearly; filler gives them nothing to quote.",
      "**Hiding pricing.** \"Contact sales\" means the assistant either guesses or leaves you out of \"cheapest\" and \"free\" answers.",
      "**Expecting results in a week.** Crawling, indexing and third-party mentions take months to compound.",
      "**Relying on one test prompt.** Answers vary by wording, location and memory. Track a set of questions over time.",
    ] },

    { h2: "Tools to check your AI visibility" },
    { table: {
      head: ["Tool", "What it shows", "Cost (Dec 2026)"],
      rows: [
        ["Google Search Console", "AI Overviews and AI Mode clicks inside Web search data; generative AI control", "Free"],
        ["Bing Webmaster Tools", "Copilot and Bing AI citations (AI Performance, preview)", "Free"],
        ["HubSpot AEO Grader", "One-off score across ChatGPT, Perplexity and Gemini", "Free"],
        ["[Otterly.ai](/tools/otterly-ai)", "Ongoing tracking of prompts and citations", "From €29/mo"],
        ["[Peec AI](/tools/peec-ai)", "Tracking across multiple AI engines, competitors and sources", "From $95/mo"],
      ],
    } },

    { h2: "FAQ" },
    { h3: "How does ChatGPT decide which products to recommend?" },
    { p: "From its training data plus live web search. OpenAI says ChatGPT search ranks results on multiple factors for relevant, reliable information, and for shopping it ranks merchants on factors like availability, price and quality using provider metadata and third-party content." },
    { h3: "Can I pay to be recommended by ChatGPT?" },
    { p: "Not in organic answers. OpenAI says product results are not ads. ChatGPT does run ads (OpenAI has a separate crawler, OAI-AdsBot, that checks pages submitted as ads), but those are paid placements, and no one can sell you an organic recommendation." },
    { h3: "Does llms.txt help you get cited by ChatGPT?" },
    { p: "There's no evidence it does. No major AI search provider's documentation says it reads llms.txt for citations, and Google says you don't need AI text files for its AI features." },
    { h3: "Should I block GPTBot?" },
    { p: "That's your call, and it won't hurt ChatGPT search visibility. OpenAI says each crawler setting is independent, so you can block GPTBot (training) and still allow OAI-SearchBot (search)." },
    { h3: "How do I show up in Google AI Overviews?" },
    { p: "Be indexed and eligible for a snippet in normal Google Search; Google says there are no extra requirements. Answer specific questions clearly, and don't switch off the Search generative AI control in Search Console." },
    { h3: "How do I get mentioned by Perplexity?" },
    { p: "Allow PerplexityBot, which Perplexity uses to surface and link sites in its answers, and publish clear, citable pages. Third-party listings and reviews help because Perplexity cites many sources per answer; our [Perplexity review](/blog/perplexity-review) shows how it presents them." },
    { h3: "How long does it take to appear in AI answers?" },
    { p: "Crawler changes apply in about a day for OpenAI, but showing up in answers depends on indexing and third-party mentions, which usually takes weeks to months." },

    { h2: "Bottom line" },
    { p: "Getting recommended by AI assistants is ordinary, honest visibility work: let the search crawlers in, state your facts clearly, publish pages that answer buyer questions, and get the same facts repeated on directories, review sites and comparison pages. Skip the shortcuts; none of the vendors document one." },

    { hr: true },
    { p: "For tools that help with this, see our [best AI SEO tools](/blog/best-ai-seo-tools) and the [AI marketing category](/categories/marketing). Built an AI tool? [Submit it for a free listing](/submit): one more consistent, crawlable page about your product." },
  ],
};

export default post;
