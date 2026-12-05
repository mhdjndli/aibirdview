// Sources checked 2026-12-01:
// - https://help.producthunt.com/en/collections/19793093-launch-guide : launching is free; launches go live at 12:01 AM Pacific; schedule from tomorrow up to 30 days ahead; team hand-picks featured launches; never ask for upvotes; hunt your own product; relaunch request needed if the last launch was under two months ago
// - https://news.ycombinator.com/showhn.html : Show HN must be something people can try that you made; no landing pages, signup pages, newsletters or fundraisers; make it easy to try without signup; don't ask friends to upvote
// - https://aibirdview.com/submit and repo src/lib/approve-submission.ts, src/lib/stripe.ts, src/lib/featured.ts : free review within 30 days (changed 2026-12-04); $9 same-day review; featured from $19/week
// - https://theresanaiforthat.com/launch/ : $49 listing, $437 Maximum Exposure, 1-2 day average review; top package's ad bonus requires launching on TAAFT before any other platform
// - https://www.toolify.ai/submit : $99, listed within 48 hours
// - https://developers.openai.com/api/docs/bots : OAI-SearchBot is for search; sites that block it are left out of ChatGPT search answers; GPTBot is for training; settings are independent
// - https://help.openai.com/articles/9237897-chatgpt-search : to be eligible for ChatGPT search, allow OAI-SearchBot and OpenAI's searchbot IPs
// - https://developers.google.com/search/docs/appearance/ai-features (updated 2025-12-10) : no special optimization or AI text files needed for AI Overviews or AI Mode; page must be indexed and snippet-eligible
// - https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview : AI Performance report in Bing Webmaster Tools shows citations in Microsoft Copilot (public preview, Feb 10, 2026)
// - https://www.indexnow.org/faq : IndexNow supported by Bing, Yandex, Naver, Seznam.cz, Yep, Amazon; not Google
// - https://otterly.ai/pricing : Lite EUR 29/mo; https://peec.ai/pricing : Starter $95/mo; https://www.hubspot.com/aeo-grader : free one-off AI visibility check
import type { Post } from "../types";

const post: Post = {
  slug: "how-to-launch-an-ai-tool",
  title: "How to Launch an AI Tool in 2026: A 30-Day Checklist for AI Startups",
  excerpt:
    "A practical 30-day launch plan for AI founders: positioning, landing and pricing pages, a demo video, analytics, SEO and AI search visibility, directories, communities and Product Hunt, in the order that works.",
  seoTitle: "How to Launch an AI Tool: 30-Day Checklist (2026)",
  seoDescription:
    "A 30-day launch checklist for AI tools: positioning, pricing page, demo video, directories, Product Hunt, Show HN, SEO and AI search. Rules checked Dec 2026.",
  metaKeywords:
    "how to launch an ai tool, ai tool launch checklist, how to launch an ai startup, ai product launch, launch ai saas, how to market an ai tool, how to get users for ai tool, product hunt launch checklist, where to launch ai tool, ai startup marketing, how to promote ai tool, launch plan for ai app, show hn launch, ai tool go to market",
  categories: ["guides"],
  body: [
    { p: "**To launch an AI tool, spend the first two weeks making it easy to understand and try (one-line positioning, a landing page, a public pricing page, a 60-second demo), then spend the next two getting it listed everywhere buyers look (directories, communities, Product Hunt) with analytics and search visibility in place before launch day.** Launch day is the end of the plan, not the start. The rules below come from Product Hunt, Hacker News, Google, OpenAI and Bing documentation, checked in December 2026." },
    { p: "This is a checklist, not a growth hack. It assumes a working product, a small or zero budget and one or two founders. Nothing here requires a paid tool; where a step has a cost, we give the real price." },

    { h2: "What you need before day 1" },
    { ul: [
      "**A product people can use today.** Most directories, Product Hunt's featured section and Show HN all expect a live product, not a waitlist.",
      "**Your own domain on HTTPS** and a company email address.",
      "**One clear target user.** \"Marketers\" is too broad; \"solo e-commerce sellers writing product pages\" is specific enough to write copy for.",
      "**A free plan or trial.** Reviewers, directory editors and early users need to try it in under two minutes.",
      "**About 2 hours a day for 30 days.**",
    ] },

    { h2: "The 30-day launch checklist" },

    { h3: "Week 1 (days 1-7): positioning, landing page and pricing" },
    { ol: [
      "**Day 1: write the one-liner.** Fill in: \"[Product] helps [specific user] [do a job] without [current pain].\" Test it on five people in your target group. If they can't repeat it back, rewrite it. Every directory listing, social bio and launch post will reuse this line.",
      "**Day 2: pick your category and three competitors.** Buyers search by job (\"AI note taker\") and by competitor (\"Otter alternative\"). Write down the category phrase and the three products people would compare you with; you'll need both for directories and SEO pages.",
      "**Days 3-4: build the landing page.** Above the fold: the one-liner as the headline, one sentence on how it works, a product screenshot or looping clip, and one call to action (\"Try free\"). Below: three use cases, a short how-it-works, proof (early user quotes, numbers), FAQ and pricing link. Skip vague AI imagery; show the actual product.",
      "**Day 5: publish a real pricing page.** List every plan, the price, the free plan's exact limits and what counts as usage (credits, minutes, seats). Directories check it against your submission, buyers expect it, and AI assistants quote it.",
      "**Day 6: add trust pages.** Privacy policy, terms, a contact address, and a plain page on how you handle user data and whether it trains models. B2B buyers ask this first.",
      "**Day 7: set up analytics.** Install web analytics, define three events (signup, first successful output, upgrade), and add Google Search Console and Bing Webmaster Tools. Both webmaster tools are free; Bing's now has an AI Performance report (public preview since February 2026) that shows when Microsoft Copilot cites your pages.",
    ] },

    { h3: "Week 2 (days 8-14): demo, SEO pages and AI search basics" },
    { ol: [
      "**Day 8: record a 60-90 second demo.** Show one real task from start to finish, with no intro slides. Record the screen, then trim dead time. Upload it to YouTube (it gets its own search traffic) and embed it on the landing page. A [screen recorder like Loom](/tools/loom) or an editor like [Descript](/tools/descript) is enough.",
      "**Day 9: make a 3-5 image screenshot set.** Same size, same browser chrome, each with a one-line caption. Product Hunt, directories and social posts all need these.",
      "**Days 10-11: write your first SEO pages.** Start with pages that match how buyers search: one use-case page per target job, one \"[competitor] alternative\" page per competitor you named, and a comparison page. Be honest in comparisons; a page that admits where a competitor is better gets trusted and cited.",
      "**Day 12: check crawler access.** Make sure robots.txt doesn't block Googlebot, Bingbot or the AI search crawlers. OpenAI says sites that block OAI-SearchBot are left out of ChatGPT search answers, and you can block its training crawler (GPTBot) separately. Our guide on [how to get recommended by ChatGPT](/blog/how-to-get-recommended-by-chatgpt) lists every bot name.",
      "**Day 13: submit your sitemap** in Search Console and Bing Webmaster Tools. Google says there's no special file or markup needed for AI Overviews or AI Mode; a page only has to be indexed and eligible for a snippet.",
      "**Day 14: write your facts sheet.** One internal doc with your product name, one-liner, category, pricing, founders, launch date and three key features. You'll paste from it for two weeks, and keeping every listing identical helps search engines and AI assistants trust the facts.",
    ] },

    { h3: "Week 3 (days 15-21): directories and communities" },
    { ol: [
      "**Day 15: submit to free directories.** Start with [AI BirdView](/submit) (free review within 30 days, or same day for $9), Future Tools, AIToolsDirectory, SaaSHub and AlternativeTo, plus a free G2 profile if you sell to businesses. Our list of [where to submit your AI tool](/blog/best-ai-tool-directories) has every price, review time and link status.",
      "**Day 16: decide on paid listings.** If you have about $150, There's An AI For That ($49, 1-2 day review) and Toolify ($99, within 48 hours) have the largest AI audiences. If you plan to buy TAAFT's $437 package, note that its ad bonus requires launching there before any other platform.",
      "**Day 17: schedule Product Hunt.** Product Hunt is free, launches go live at 12:01 AM Pacific Time, and you can schedule up to 30 days ahead. Pick a date about 10 days out. Hunt it yourself; you don't need a well-known hunter. Prepare the tagline, gallery (your screenshots plus the demo), and a first comment that explains why you built it.",
      "**Days 18-19: be useful in communities.** Answer questions in the forums, Slack and Discord groups and subreddits where your users already ask for help. Read each community's self-promotion rules first. Mention your tool only where it actually answers the question.",
      "**Day 20: line up 20-30 people who will try it on launch day.** Early users, beta testers, friends who fit the target user. Ask them to try the product and leave honest feedback, never to upvote; Product Hunt and Hacker News both forbid vote requests.",
      "**Day 21: prepare Show HN (if technical).** Show HN requires something people can try that you made, ideally without signing up. Landing pages and signup pages aren't allowed. A no-signup demo mode is worth building for this alone.",
    ] },

    { h3: "Week 4 (days 22-30): launch and follow-up"},
    { ol: [
      "**Days 22-25: fix the first-run experience.** Watch five new users try the product (screen share or session recordings). Remove every step between signup and the first good output.",
      "**Day 26: write the launch posts.** One for Product Hunt, one for LinkedIn or X, one email to your list, and one Show HN post if it fits. Same facts, different length. Lead with the problem and the demo, not the funding or the model you use.",
      "**Day 27: Product Hunt launch day.** Be online from 12:01 AM Pacific. Reply to every comment within the hour. Share the launch link with your own audience and ask for feedback. Featuring is decided by Product Hunt's team, so if you're not featured, keep going; you still have a permanent page.",
      "**Day 28: post Show HN** (a different day from Product Hunt so you can answer both properly). Stay in the thread.",
      "**Day 29: measure.** Which source sent signups that reached the first successful output? Directory referrals, Product Hunt and community posts behave very differently. Double down on the one that converts.",
      "**Day 30: set up ongoing visibility.** Ask happy users for a review on G2 or Product Hunt, publish one SEO page a week, and run a free check of how AI assistants describe you (HubSpot's AEO Grader is free). If AI search matters to your category, see our [AI search visibility tools](/blog/best-ai-search-visibility-tools) guide.",
    ] },

    { h2: "Common launch mistakes" },
    { ul: [
      "**Launching to a waitlist.** Directories and Show HN reject it, and Product Hunt visitors bounce.",
      "**Hiding the price.** \"Contact us\" on a self-serve AI tool reads as expensive or unfinished.",
      "**Asking for upvotes.** Both Product Hunt and Hacker News forbid it. Ask for feedback instead.",
      "**Describing the model, not the job.** \"Powered by the latest LLM\" says nothing. Say what the user gets.",
      "**Different facts on every listing.** Old pricing on one directory and a new name on another confuses buyers and AI assistants alike.",
      "**Blocking AI crawlers by accident.** A blanket bot-blocking rule at your CDN can remove you from ChatGPT search and Perplexity. Check what your host blocks by default.",
      "**Treating launch day as the finish line.** Most signups come from search, directories and word of mouth in the months after.",
    ] },

    { h2: "Launch channels and tools compared" },
    { table: {
      head: ["Channel or tool", "Use it for", "Cost (Dec 2026)", "When"],
      rows: [
        ["[AI BirdView](/submit)", "Free AI directory listing", "Free, or $9 same-day", "Day 15"],
        ["There's An AI For That", "Large AI-buyer audience", "$49 or $437", "Day 16"],
        ["Toolify", "Fast paid listing", "$99", "Day 16"],
        ["Product Hunt", "Launch day", "Free", "Schedule day 17, launch day 27"],
        ["Show HN", "Technical audience", "Free", "Day 28"],
        ["Google Search Console, Bing Webmaster Tools", "Indexing and search data", "Free", "Day 7"],
        ["HubSpot AEO Grader", "One-off AI visibility check", "Free", "Day 30"],
        ["[Otterly.ai](/tools/otterly-ai)", "Track AI answers over time", "From €29/mo", "After launch"],
        ["[Peec AI](/tools/peec-ai)", "Track AI answers, more engines", "From $95/mo", "After launch"],
      ],
    } },

    { h2: "FAQ" },
    { h3: "How do I launch an AI tool with no audience?" },
    { p: "Borrow other people's audiences. Free directories, Product Hunt, Show HN and helpful answers in communities where your users already ask questions put you in front of buyers without a following, and SEO pages keep doing it after launch." },
    { h3: "How long should an AI product launch take?" },
    { p: "About 30 days of preparation for a small team, with launch day near the end. The first two weeks make the product easy to understand and try; the last two get it listed and in front of people." },
    { h3: "Is Product Hunt still worth it for AI tools?" },
    { p: "Yes, as one channel. It's free, you get a permanent page that ranks for your product name, and featured launches get real traffic, but featuring is an editorial decision, so don't build your whole launch around it." },
    { h3: "What time should I launch on Product Hunt?" },
    { p: "Launches go live at 12:01 AM Pacific Time, and every product on the day gets the same 24 hours. Be online at the start to answer comments." },
    { h3: "Which AI directories should I submit to first?" },
    { p: "The free ones with real buyers: AI BirdView, Future Tools, AIToolsDirectory, SaaSHub, AlternativeTo and G2 for B2B. Then There's An AI For That and Toolify if you have a small budget. See our [AI directories list](/blog/best-ai-tool-directories) for every price." },
    { h3: "How do I get my AI tool mentioned by ChatGPT?" },
    { p: "Let OAI-SearchBot crawl your site, publish clear pricing and comparison pages, and get listed and reviewed on third-party sites. AI assistants lean on what other sites say about you. Our [guide to getting recommended by ChatGPT](/blog/how-to-get-recommended-by-chatgpt) covers it step by step." },

    { h2: "Bottom line" },
    { p: "A good AI launch is mostly preparation: a sharp one-liner, a page that shows the product, a public price, a short demo, and consistent listings across directories before Product Hunt day. Do the free steps first, spend money only where the audience is proven, and keep shipping SEO pages after the launch spike fades." },

    { hr: true },
    { p: "Browse launch and growth tools in the [AI marketing category](/categories/marketing). Launching an AI tool? [Submit it to AI BirdView](/submit): free review within 30 days, or listed the same day for $9." },
  ],
};

export default post;
