// Sources checked 2026-12-01 (official vendor pages unless noted):
// - https://www.fathom.ai/pricing : Free "free forever": unlimited recordings and transcription, bot or bot-free (beta, Mac), instant AI summaries, clips, search, limited-use AI features incl. Ask Fathom in a single call; Premium $20/mo or $16/mo yearly; Team $19 or $15/user yearly (2-user min, HIPAA BAA); Business $34 or $25
// - https://www.fathom.ai/privacy (updated Aug 16, 2026) : may use de-identified meeting data to train in-house models "based on how you configure your account settings"; opt-out in account settings; OpenAI, Anthropic, Google not allowed to train on it
// - https://www.granola.ai/pricing : Basic $0, 30 days of meeting history, no meeting cap listed, Slack-only integration, no API; Business $14/user/mo; trains on anonymized data, per-user one-click opt-out on Basic and Business, off by default on Enterprise; audio deleted after transcription; SOC 2 Type II
// - https://www.granola.ai/ : macOS, Windows, iOS, Android; uses computer audio, no bot
// - https://circleback.ai/pricing : Free: unlimited meetings, 30-day meeting and recording history, AI notes and action items, bot or bot-free desktop app, limited automations; Pro $15, Business $25, Enterprise $35 per user/mo (annual)
// - https://circleback.ai/ : "Circleback doesn't use customer data to train models"; macOS and Windows desktop, mobile app, in-person recording; SOC 2 and HIPAA badges
// - https://tldv.io/pricing/ : Pro EUR 29/seat monthly or EUR 18 yearly; Business EUR 39 or EUR 29
// - https://tldv.io/blog/free-ai-note-taking/ (vendor blog, checked Nov 10, 2026) : free has unlimited video recordings and transcription on Zoom, Meet, Teams; transcripts and recordings kept 3 months; full AI notes on 10 meetings lifetime; 10 lifetime Ask queries; 5 uploads; bot-free desktop app; integrations paid
// - https://otter.ai/pricing : Basic free 300 min/mo, 30 min per conversation, 3 lifetime imports, 25 most recent conversations, 20 AI Chat queries/mo; Pro $16.99/mo or $8.33/mo yearly
// - https://otter.ai/privacy-policy (effective June 16, 2026) : trains proprietary AI on de-identified audio recordings and transcriptions
// - https://guide.fireflies.ai/articles/6176608577-learn-about-fireflies-free-plan-features : 400 min storage per seat, 20 one-time AI credits per seat, 2-hour recording cap, summaries use credits, unlimited transcription with Auto Join, Chrome extension bot-free
// - https://guide.fireflies.ai/articles/3734844560-learn-about-the-fi : Pro $18 monthly or $10 yearly
// - https://guide.fireflies.ai/articles/7434774675-responsible-and-secure-meeting-notetaking-with-fireflies : does not use meeting data to train AI models; vendors contractually barred
// - https://tactiq.io/pricing : Free 10 transcripts and 5 AI credits per month, bot-free Chrome extension for Meet, Zoom, Teams; Pro CA$10.75/user/mo billed annually (page shows CAD); uses OpenAI enterprise API
// - https://www.meetjamie.ai/pricing : Free 10 AI notes/month, 30-minute limit; Plus EUR 21; hosted in EU; "No model training on your data" on all plans
// - https://www.read.ai/pricing : Free 5 meeting transcripts and reports per month, 1-hour max, no uploads or playback; Pro $15 yearly or $19.75 monthly
// - https://www.read.ai/ : "no training on your data by default"; Windows, Mac, iOS, Android, Chrome extension
// - https://zoom.us/pricing/aic : free Zoom: meeting summaries for 3 hosted meetings/mo, 3 AI note-taking (My Notes) uses/mo; ZoomMate $20/mo or $16.67/mo yearly with unlimited AI note-taking
// - https://www.bluedothq.com/pricing : Free 5 meetings total (lifetime); Basic $14 or $18
// - https://raw.githubusercontent.com/Zackriya-Solutions/meetily/main/README.md : Meetily Community Edition MIT, free, Windows and macOS apps, on-device Whisper or Parakeet transcription, Ollama summaries; PRO $10/user/mo yearly
// - Google Meet and Teams built-in requirements: see sources in best-ai-note-taking-apps.ts (checked 2026-11-27)
// - https://btlaw.com/en/insights/alerts/2026/what-the-granola-class-action-means-for-companies-building-and-deploying-conversation-capture-tools : In re Otter.AI Privacy Litigation (N.D. Cal.) consolidated, motion to dismiss pending, no merits ruling
// - https://www.rcfp.org/introduction-to-reporters-recording-guide/ : about a dozen US states incl. California require all-party consent
// - https://blog.superhuman.com/superhuman-acquires-fathom/ : Superhuman acquired Fathom (announced Sept 14, 2026; checked 2026-11-27)
import type { Post } from "../types";

const post: Post = {
  slug: "best-free-ai-note-takers",
  title: "Best Free AI Note Takers for Meetings (2026): 10 Free Plans Ranked by What You Really Get",
  excerpt:
    "Every free AI meeting note taker, ranked by what the free plan actually gives you: meetings and minutes per month, how long notes are kept, whether AI summaries are capped, bot or bot-free capture, and whether your calls train the vendor's AI. Fathom, Circleback, Granola, tl;dv, Otter, Fireflies, Tactiq, Jamie, Read AI and the Zoom built-in, checked December 2026.",
  seoTitle: "Free AI Note Takers for Meetings: 10 Plans Ranked (2026)",
  seoDescription:
    "The best free AI meeting note takers ranked by real limits: meetings, minutes, history, bot-free capture and AI training. Free plans checked December 2026.",
  metaKeywords:
    "free ai note taker, free ai meeting note taker, ai note taker free, ai meeting note taker free, best free ai note taker, free ai notetaker, free ai note taker for meetings, free ai meeting notes, free ai note taker no bot, free ai note taker unlimited, is fathom free, is otter ai free, is granola free, free ai note taker for zoom, free ai note taker for google meet, free ai note taker for teams",
  categories: ["guides", "reviews"],
  body: [
    { p: "**The best free AI note taker in 2026 is [Fathom](/tools/fathom): its free plan records, transcribes and summarizes unlimited Zoom, Google Meet and Teams calls with no time limit.** [Circleback](/tools/circleback) is the runner-up (unlimited meetings, but 30 days of history), and [Granola](/tools/granola) is the best free option if you don't want a bot in the call. Every other free plan caps something that matters: minutes, meetings, AI notes or history." },
    { p: "How we ranked them: we read each vendor's pricing page, help center and privacy policy in December 2026 and listed the real ceiling on each free plan. We did not run hands-on tests. We don't sell a note taker, and none of these links are affiliate links." },
    { logos: ["fathom", "circleback", "granola", "tldv", "otter-ai", "fireflies-ai", "tactiq", "jamie", "read-ai"] },

    { h2: "Quick picks" },
    { ul: [
      "**Best free AI note taker overall:** [Fathom](/tools/fathom). Unlimited recordings, transcripts and summaries.",
      "**Best free plan for unlimited meetings with automations:** [Circleback](/tools/circleback). No meeting cap, 30 days of history.",
      "**Best free AI note taker without a bot:** [Granola](/tools/granola). Captures your device audio; no meeting cap, 30 days of history.",
      "**Best free video recordings:** [tl;dv](/tools/tldv). Unlimited recordings, but AI notes on only 10 meetings in total.",
      "**Best for short calls and lectures:** [Otter.ai](/tools/otter-ai). 300 minutes a month with a live transcript.",
      "**Best free Chrome extension:** [Tactiq](/tools/tactiq). 10 bot-free transcripts a month.",
      "**Best free plan for privacy:** [Jamie](/tools/jamie). EU hosting and no model training, but 10 notes a month.",
      "**Best if you want it fully local and free:** Meetily, an open-source app that runs on your own computer.",
    ] },

    { h2: "Free AI note takers compared" },
    { p: "\"Yearly\" means the monthly price when billed annually. Prices are per user." },
    { table: {
      head: ["Tool", "Best for", "Free plan", "Paid from", "Standout"],
      rows: [
        ["[Fathom](/tools/fathom)", "Most people", "Unlimited recordings and summaries", "$16/mo yearly", "No recording cap"],
        ["[Circleback](/tools/circleback)", "Unlimited meetings", "Unlimited meetings, 30-day history", "$15/mo yearly", "Bot or bot-free, no training"],
        ["[Granola](/tools/granola)", "No bot in the call", "No meeting cap, 30-day history", "$14/mo", "Enhances your own notes"],
        ["[tl;dv](/tools/tldv)", "Video recordings", "Unlimited recordings, 10 AI notes total", "€18/mo yearly", "Free video and clips"],
        ["[Otter.ai](/tools/otter-ai)", "Live transcripts", "300 min/mo, 30 min per call", "$8.33/mo yearly", "Real-time transcript"],
        ["[Fireflies.ai](/tools/fireflies-ai)", "Searchable transcripts", "400 min storage, 20 AI credits", "$10/mo yearly", "No training on your data"],
        ["[Tactiq](/tools/tactiq)", "Chrome users", "10 transcripts/mo, 5 AI credits", "CA$10.75/mo yearly", "Bot-free browser extension"],
        ["[Jamie](/tools/jamie)", "EU privacy", "10 AI notes/mo, 30-min limit", "From €21/mo", "EU hosting, no training"],
        ["[Read AI](/tools/read-ai)", "Occasional meetings", "5 meetings/mo, 1 hour each", "$15/mo yearly", "Meeting coach"],
        ["Zoom built-in", "Zoom-only users", "3 summaries/mo", "$16.67/mo yearly (ZoomMate)", "Nothing to install"],
      ],
    } },

    { h2: "What each free plan really gives you" },
    { p: "Five things decide whether a free plan is usable week to week: how many meetings or minutes you get, how long notes are kept, whether AI summaries are capped, whether a bot joins the call, and whether your recordings help train the vendor's AI." },
    { table: {
      head: ["Free plan", "Meetings or minutes", "History", "AI summaries", "Capture", "Trains on your data?"],
      rows: [
        ["Fathom", "Unlimited", "Unlimited storage", "Yes; some AI \"limited use\"", "Bot, or bot-free beta (Mac)", "De-identified data, unless you opt out"],
        ["Circleback", "Unlimited", "30 days", "Yes", "Bot or bot-free desktop", "No"],
        ["Granola", "No stated cap", "30 days", "Yes", "Bot-free only", "Anonymized data, unless you opt out"],
        ["tl;dv", "Unlimited recordings", "3 months", "10 meetings, lifetime", "Bot or bot-free desktop", "Not stated"],
        ["Otter.ai", "300 min/mo, 30 min per call", "25 most recent", "Yes; 20 AI chat queries/mo", "Bot or desktop app", "De-identified data"],
        ["Fireflies.ai", "400 min of storage", "Until storage fills", "Uses 20 one-time credits", "Bot or Chrome extension", "No"],
        ["Tactiq", "10 transcripts/mo", "Not stated", "5 AI credits/mo", "Bot-free extension", "Not stated"],
        ["Jamie", "10 notes/mo, 30 min each", "Not stated", "Yes", "Bot-free", "No"],
        ["Read AI", "5 meetings/mo, 1 hour each", "Not stated", "Yes", "Bot or desktop app", "Not by default"],
        ["Zoom", "3 summaries/mo", "In your Zoom account", "Yes", "Built in", "Not covered here"],
      ],
    } },
    { p: "**The pattern:** Fathom and Circleback cap almost nothing on meetings, Granola and Circleback cap history at 30 days, and everyone else caps meetings, minutes or AI notes. If you have more than about five meetings a week and no budget, only Fathom, Circleback and Granola will last the month." },

    { h2: "The best free AI note takers, ranked" },

    { h3: "1. Fathom: best free AI note taker overall" },
    { p: "[Fathom](/tools/fathom) records, transcribes and summarizes Zoom, Google Meet, Teams and Slack huddle calls. Its free plan is \"free forever\" with unlimited recordings, transcription and storage, instant AI summaries, clips and search across calls. You can let its bot join or use bot-free capture, which Fathom still labels a beta on Mac." },
    { ul: [
      "**What you get free:** no cap on meetings, length or storage. Ask Fathom works inside a single call.",
      "**Limits:** some AI features are \"limited use\" on the free plan, and advanced summaries and AI action items need Premium. Fathom's privacy policy (updated August 16, 2026) says it may use de-identified meeting data to train its in-house models depending on your settings, with an opt-out in account settings.",
      "**Upgrade:** Premium is $20 a month, or $16 billed yearly. Team plans start at 2 users. Superhuman acquired Fathom in September 2026.",
    ] },
    { p: "See [Fathom vs Fireflies](/blog/fathom-vs-fireflies) and [Granola vs Fathom](/blog/granola-vs-fathom) for head-to-heads." },

    { h3: "2. Circleback: best free plan for unlimited meetings" },
    { p: "[Circleback](/tools/circleback) writes notes and action items from online meetings, through a bot or a bot-free desktop app for Mac and Windows, and records in-person meetings on mobile. Its FAQ says every plan, including Free, has unlimited meetings." },
    { ul: [
      "**What you get free:** unlimited meetings and AI notes, with 30 days of meeting and recording history.",
      "**Limits:** the 30-day window means you must export anything you want to keep, and automations with integrations such as Notion, HubSpot and Salesforce need Pro.",
      "**Privacy:** Circleback says it doesn't use customer data to train models, and shows SOC 2 and HIPAA badges.",
      "**Upgrade:** Pro is $15 per user a month billed yearly.",
    ] },

    { h3: "3. Granola: best free AI note taker without a bot" },
    { p: "[Granola](/tools/granola) listens through your computer or phone, so nothing joins the call. You type rough notes, and it rewrites them with the transcript. It runs on Mac, Windows, iPhone and Android and works with any meeting app, including in-person meetings." },
    { ul: [
      "**What you get free:** no meeting cap is listed; the limit is 30 days of history. Integrations are Slack only.",
      "**Limits:** you get a transcript, not a recording, because Granola deletes audio after transcription. It only captures meetings you attend. Granola trains on anonymized data unless you switch it off: each user can opt out in Settings with one click.",
      "**Upgrade:** Business is $14 per user a month with unlimited history and Notion, HubSpot and Zapier.",
    ] },
    { p: "Our [Granola review](/blog/granola-review) covers the free plan in depth, and [Granola alternatives](/blog/best-granola-alternatives) lists other bot-free options." },

    { h3: "4. tl;dv: best free video recordings" },
    { p: "[tl;dv](/tools/tldv) records Zoom, Meet and Teams with video and transcribes in 100+ languages. A desktop app records bot-free." },
    { ul: [
      "**What you get free:** unlimited recordings and transcripts, kept for 3 months, per tl;dv's own November 2026 breakdown.",
      "**Limits:** full AI notes on 10 meetings and 10 Ask queries, both lifetime rather than monthly. Integrations need a paid plan.",
      "**Upgrade:** Pro is €18 per seat a month billed yearly, or €29 monthly.",
    ] },

    { h3: "5. Otter.ai: best free plan for short calls and lectures" },
    { p: "[Otter.ai](/tools/otter-ai) shows a live transcript as people talk, through its meeting agent, desktop app, Chrome extension or phone." },
    { ul: [
      "**What you get free:** 300 minutes a month, 20 AI chat queries a month.",
      "**Limits:** 30 minutes per conversation, only your 25 most recent conversations, and 3 file imports in total. Otter's privacy policy says it trains its AI on de-identified recordings and transcripts, and it faces a consolidated class action over recording without consent.",
      "**Upgrade:** Pro is $16.99 a month or $8.33 billed yearly.",
    ] },

    { h3: "6. Fireflies.ai: best free searchable transcripts" },
    { p: "[Fireflies.ai](/tools/fireflies-ai) sends a notetaker bot to Zoom, Meet, Teams and Webex, or records bot-free through its Chrome extension and mobile app." },
    { ul: [
      "**What you get free:** transcription (unlimited once Auto Join is on) with 400 minutes of storage per seat.",
      "**Limits:** summaries and other AI features spend 20 one-time AI credits, recordings stop at 2 hours, and you delete old meetings when storage fills.",
      "**Privacy:** Fireflies says it doesn't use meeting data to train AI models and bars its AI vendors from doing so.",
      "**Upgrade:** Pro is $18 a month or $10 billed yearly.",
    ] },
    { p: "Compare it in [Read AI vs Fireflies](/blog/read-ai-vs-fireflies) and [Otter vs Fireflies](/blog/otter-vs-fireflies)." },

    { h3: "7. Tactiq: best free Chrome extension" },
    { p: "[Tactiq](/tools/tactiq) is a bot-free Chrome extension that transcribes Google Meet, Zoom and Teams in real time." },
    { ul: [
      "**What you get free:** 10 transcripts and 5 AI credits a month for 1 user.",
      "**Limits:** 5 AI credits go fast if you want summaries of every call. Tactiq says it uses OpenAI's enterprise API, which OpenAI doesn't train on.",
      "**Upgrade:** Pro is CA$10.75 a month billed yearly (the pricing page shows Canadian dollars).",
    ] },

    { h3: "8. Jamie: best free plan for privacy" },
    { p: "[Jamie](/tools/jamie) takes bot-free notes for online and in-person meetings, with data hosted in the EU." },
    { ul: [
      "**What you get free:** 10 AI notes a month.",
      "**Limits:** meetings are capped at 30 minutes on the free plan.",
      "**Privacy:** Jamie lists \"no model training on your data\" and EU hosting on every plan.",
      "**Upgrade:** Plus is listed at €21 a month.",
    ] },

    { h3: "9. Read AI: best for occasional meetings" },
    { p: "[Read AI](/tools/read-ai) writes meeting reports for Zoom, Meet and Teams and adds a speaker coach. It joins as a bot or records audio from its desktop app." },
    { ul: [
      "**What you get free:** 5 meeting transcripts and reports a month.",
      "**Limits:** 1 hour per meeting, no uploads or playback, and only basic integrations. Turn off auto-join if you don't want it in every calendar meeting.",
      "**Privacy:** Read AI says there is no training on your data by default.",
      "**Upgrade:** Pro is $15 a month billed yearly or $19.75 monthly.",
    ] },

    { h3: "10. Zoom, Google Meet and Teams built-ins" },
    { p: "Free Zoom accounts get AI meeting summaries for 3 hosted meetings a month and 3 uses of AI note-taking. Google Meet's \"Take notes for me\" and Teams intelligent recap are not free: they need a qualifying paid Workspace or Google AI plan, or Teams Premium or Microsoft 365 Copilot. If your employer already pays for those, use them first. Our [AI note takers guide](/blog/best-ai-note-taking-apps) covers what each plan includes." },

    { h3: "Also free: Bluedot and Meetily" },
    { ul: [
      "**[Bluedot](/tools/bluedot):** 5 meetings in total on the free plan, so treat it as a trial.",
      "**[Meetily](https://github.com/Zackriya-Solutions/meetily):** an open-source (MIT) app for Windows and macOS that transcribes on your own computer and can summarize with a local model through Ollama. Free with no caps, but you set it up yourself. See [how to run AI locally with Ollama](/blog/how-to-run-ai-locally-with-ollama).",
    ] },

    { h2: "How to choose a free AI note taker" },
    { ul: [
      "**More than 5 meetings a week? Choose Fathom or Circleback.** Every other free plan runs out.",
      "**Don't want a bot in client calls? Choose Granola, Jamie or Tactiq,** and tell people you are taking notes.",
      "**Need meetings you skip? Pick a bot** (Fathom, Circleback, Otter, Fireflies). Bot-free apps only capture calls you attend.",
      "**Need notes older than a month? Avoid Granola and Circleback free,** or export weekly.",
      "**Need to rewatch the call? Choose Fathom or tl;dv.** Granola keeps no audio.",
      "**Don't want calls used for training? Choose Circleback, Fireflies or Jamie,** or opt out in Fathom and Granola.",
      "**Calls longer than 30 minutes? Skip Otter and Jamie free.**",
    ] },

    { h2: "How we picked" },
    { p: "We compared every free plan on the vendor's own pricing page, help center and privacy policy, checked in December 2026, plus public user reviews. We did not run hands-on tests. We ranked by how many real meetings a free user can cover in a month, then by history, AI caps and privacy terms. Where a vendor doesn't publish a limit, the table says \"Not stated.\"" },

    { h2: "FAQ" },
    { h3: "What is the best free AI note taker?" },
    { p: "Fathom is the best free AI note taker because its free plan has unlimited recordings, transcripts and summaries with no time limit. Circleback is the runner-up, and Granola is best if you don't want a bot." },
    { h3: "Is there a completely free AI meeting note taker with no limits?" },
    { p: "Fathom comes closest: unlimited recordings and storage, with only some advanced AI features limited. Meetily is free and open source with no caps, but runs on your own computer and needs setup." },
    { h3: "Which free AI note taker doesn't join as a bot?" },
    { p: "Granola, Jamie and Tactiq never send a bot. Circleback, tl;dv and Read AI offer bot-free desktop apps, Fathom's bot-free mode is in beta on Mac, and Fireflies records bot-free through its Chrome extension." },
    { h3: "Is Otter AI free?" },
    { p: "Yes, Otter's Basic plan is free with 300 minutes a month, but each conversation is capped at 30 minutes and only your 25 most recent conversations are kept." },
    { h3: "Is Granola free?" },
    { p: "Yes. Granola's Basic plan is free with no stated meeting cap, but it keeps only 30 days of meeting history and connects only to Slack." },
    { h3: "Do free AI note takers use my meetings to train AI?" },
    { p: "Some do. Otter trains on de-identified recordings, and Fathom and Granola use de-identified or anonymized data unless you opt out. Circleback, Fireflies and Jamie say they don't train on your data, and Read AI says it doesn't by default." },
    { h3: "Is a free AI note taker legal to use in meetings?" },
    { p: "Usually, with consent. About a dozen US states, including California, require everyone on a call to agree to recording, and the EU and UK require a lawful basis under GDPR. Announce the note taker at the start of each meeting." },

    { h2: "Bottom line" },
    { p: "Start with Fathom if you want one free tool that never runs out. Pick Circleback if you want unlimited meetings and don't need notes older than a month, and Granola if a bot in the call is a dealbreaker. Use tl;dv for free video, and Otter or Tactiq for a handful of short calls. Whichever you choose, check its training setting and tell people it is listening." },

    { hr: true },
    { p: "Browse more meeting tools in the [AI productivity category](/categories/productivity). Built an AI note taker we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
