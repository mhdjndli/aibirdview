// Sources checked 2026-12-01 (official vendor pages unless noted):
// - https://www.granola.ai/pricing : Basic $0 (30 days history, Slack only, no API); Business $14/user/mo (unlimited history, Notion, Zapier, HubSpot and more, up to 25 advanced connections e.g. Salesforce); Enterprise $35/user/mo (unlimited advanced connections, HIPAA, admin training opt-out, retention policy); "Granola trains on your anonymized data"; per-user one-click opt-out on Basic and Business; Enterprise training off by default; third parties like OpenAI or Anthropic not allowed to train; audio deleted after transcription; SOC 2 Type II; desktop, iOS, Android, Apple Watch apps; integrations list Zapier, Attio, Affinity, HubSpot, Slack, Notion, MCP and API
// - https://www.granola.ai/ : macOS, Windows, iOS, Android; uses computer audio, no bot; works with Zoom, Meet, Teams, huddles, in-person
// - https://www.fathom.ai/pricing : Free (unlimited recordings, transcription, storage; bot or bot-free in beta on Mac; instant summaries; clips; limited-use AI incl. Ask Fathom in a single call); Premium $20 or $16/mo yearly (advanced summaries, AI action items, MCP); Team $19 or $15/user yearly, 2-user min, HIPAA with BAA; Business $34 or $25/user yearly (unlimited CRM users, CRM field sync, Deal View, scorecards); Enterprise $35/user annual only (SSO, SCIM, custom data retention); iOS app; 90-day guarantee
// - https://www.fathom.ai/integrations : Zoom, Meet, Teams, Slack Huddles; Salesforce, HubSpot, Planhat; Slack, Notion, Asana, Zapier, Make; Claude and ChatGPT on every plan; Fathom API and MCP
// - https://www.fathom.ai/privacy (updated Aug 16, 2026) : may use de-identified Meeting Content to train in-house models based on account settings; opt-out in account settings; OpenAI, Anthropic, Google not authorized to train
// - https://btlaw.com/en/insights/alerts/2026/what-the-granola-class-action-means-for-companies-building-and-deploying-conversation-capture-tools : Chamberlain v. Granola, Inc., No. 3:26-cv-07926 (N.D. Cal.), filed July 30, 2026; alleges capture without notice and training on anonymized data unless users opt out; no response on the merits yet
// - https://blog.superhuman.com/superhuman-acquires-fathom/ and https://www.morningstar.com/news/business-wire/20260914813498/superhuman-acquires-fathom-ai-notetaker : Superhuman acquired Fathom, announced Sept 14, 2026 (checked 2026-11-27)
import type { Post } from "../types";

const post: Post = {
  slug: "granola-vs-fathom",
  title: "Granola vs Fathom (2026): Bot-Free Notes or Unlimited Free Recordings?",
  excerpt:
    "Granola and Fathom are the two AI note takers people compare most. Granola is a bot-free notepad that keeps transcripts but deletes audio; Fathom records unlimited calls free. We compare price, features, privacy and AI training, integrations and audio retention, with plans checked December 2026.",
  seoTitle: "Granola vs Fathom (2026): Prices, Privacy, Which Is Better",
  seoDescription:
    "Granola vs Fathom: bot-free notes or unlimited free recordings? Pricing, AI training opt-outs, audio retention and CRM sync compared, checked Dec 2026.",
  metaKeywords:
    "granola vs fathom, fathom vs granola, granola or fathom, granola ai vs fathom, fathom vs granola pricing, granola vs fathom free plan, is granola better than fathom, granola fathom comparison, bot free note taker vs fathom, granola vs fathom privacy, granola vs fathom for sales",
  categories: ["reviews", "deep-dives"],
  body: [
    { p: "**Choose Fathom if you want free, unlimited meeting recordings you can rewatch, CRM sync or notes from meetings you skip. Choose Granola if you take your own notes and don't want a bot in the call.** Fathom has the better free plan; Granola has the better note-taking experience and is cheaper to upgrade ($14 vs $16 to $20 a month for one person). Neither is clearly better overall: they solve different problems." },
    { p: "This comparison uses each company's pricing page, help docs, privacy policy and integration list, checked in December 2026, plus public user reviews. We did not run hands-on tests, and we don't sell a meeting tool." },
    { logos: ["granola", "fathom"] },

    { h2: "Granola vs Fathom at a glance" },
    { table: {
      head: ["", "Granola", "Fathom"],
      rows: [
        ["What it is", "AI notepad that enhances your notes", "AI meeting recorder and summarizer"],
        ["Capture", "Device audio, never a bot", "Bot, or bot-free (beta, Mac)"],
        ["Free plan", "No meeting cap, 30 days of history", "Unlimited recordings, transcripts, storage"],
        ["Paid from", "$14/user/mo (Business)", "$16/mo yearly or $20 monthly (Premium)"],
        ["Keeps audio or video?", "No, audio deleted after transcription", "Yes, recordings kept"],
        ["Meetings you skip", "No", "Yes, the bot can attend"],
        ["Apps", "Mac, Windows, iOS, Android, Apple Watch", "Zoom, Meet, Teams, Slack Huddles, iOS app"],
        ["CRM", "HubSpot, Attio, Affinity (Business); Salesforce (advanced connection)", "Salesforce, HubSpot (field sync on Business)"],
        ["Trains on your data?", "Anonymized data unless you opt out (off by default on Enterprise)", "De-identified data depending on settings; opt-out available"],
        ["HIPAA", "Enterprise ($35)", "Team ($15 yearly) with BAA"],
      ],
    } },

    { h2: "Pricing" },
    { p: "**Granola:** Basic is free with 30 days of meeting history and a Slack integration. Business is $14 per user a month with unlimited history, Notion, HubSpot, Zapier and more, and API access. Enterprise is $35 per user with SSO, workspace-wide controls and HIPAA." },
    { p: "**Fathom:** Free has unlimited recordings, transcription and storage with instant summaries. Premium is $20 a month or $16 billed yearly and adds advanced summaries and AI action items. Team is $19 per user ($15 yearly) with a 2-user minimum and HIPAA. Business is $34 ($25 yearly) with CRM field sync, Deal View and AI scorecards. Enterprise is $35, billed yearly." },
    { table: {
      head: ["You are...", "Granola cost", "Fathom cost"],
      rows: [
        ["One person, free", "$0, but notes older than 30 days disappear from view", "$0, unlimited"],
        ["One person, paid", "$14/mo", "$16/mo yearly or $20 monthly"],
        ["Team of 5, paid", "$70/mo (Business)", "$75/mo yearly on Team, $125/mo yearly on Business"],
        ["Needs HIPAA", "$35/user (Enterprise)", "$15/user yearly (Team)"],
      ],
    } },
    { p: "**Verdict on price:** Fathom wins for free users and anyone handling health data. Granola is cheaper for paying individuals and small teams that don't need CRM field sync." },

    { h2: "Features and note quality" },
    { h3: "How Granola works" },
    { p: "[Granola](/tools/granola) is a notepad. You type rough notes during the call while it transcribes your computer or phone audio in the background. Afterwards it merges your notes with the transcript using a template, so the summary follows what you thought mattered. You can chat with one meeting or across many, and it works with any meeting app plus in-person conversations." },
    { h3: "How Fathom works" },
    { p: "[Fathom](/tools/fathom) records the call. A bot joins Zoom, Meet, Teams or a Slack huddle, or you capture bot-free on a Mac (beta). You get a video recording, transcript and instant summary, and can cut clips, build playlists and search across calls. Ask Fathom answers questions about a call; asking across all your calls is a beta feature on paid plans." },
    { h3: "Which produces better notes?" },
    { p: "If you already take notes, Granola's output tends to match your priorities because it starts from what you wrote. If you would rather not type at all, Fathom produces a full summary with no input. Public reviews praise both; the difference is workflow, not raw transcript accuracy, which we didn't measure." },

    { h2: "Privacy, AI training and audio retention" },
    { p: "This is where the two differ most, and where people get surprised." },
    { ul: [
      "**Audio and video:** Granola deletes audio after transcription, so there is no recording to leak or subpoena, but also none to replay. Fathom keeps recordings with unlimited storage; Enterprise adds custom data retention.",
      "**Does Granola train on free users' data?** Yes, by default. Granola says it trains on your anonymized data on Basic and Business, and each user can opt out with one click in Settings. On Enterprise, training is off by default. Granola doesn't let third parties such as OpenAI or Anthropic train on your data.",
      "**Does Fathom train on your data?** Fathom's privacy policy (updated August 16, 2026) says it may use de-identified meeting data to train its in-house models depending on your account settings, and you can opt out in settings. It doesn't authorize OpenAI, Anthropic or Google to train on it.",
      "**Consent:** a Fathom bot is visible in the participant list. Granola is invisible to other participants, so telling them is your job. A proposed class action filed July 30, 2026 (*Chamberlain v. Granola*, N.D. Cal.) alleges Granola captured a non-user's calls without consent; no ruling had been reported when we checked.",
      "**Compliance:** Granola is SOC 2 Type II on every plan, with HIPAA on Enterprise. Fathom offers HIPAA with a BAA from its Team plan.",
    ] },
    { p: "**Verdict on privacy:** Granola keeps less data (no audio). Fathom is easier on consent because everyone sees the bot. In both, switch off training in settings if your meetings involve client or confidential information." },

    { h2: "Integrations" },
    { ul: [
      "**Granola:** Slack on the free plan. Business adds Notion, HubSpot, Attio, Affinity and Zapier, plus MCP and API access, and a limited number of advanced connections such as Salesforce; Enterprise lifts that limit.",
      "**Fathom:** Salesforce and HubSpot CRMs, Slack, Notion, Asana, Zapier and Make, an API and MCP, and Claude and ChatGPT connections on every plan. Full CRM field sync and unlimited CRM users need Business.",
    ] },
    { p: "**Verdict on integrations:** Fathom for sales teams that live in Salesforce or HubSpot. Granola for founders, investors and recruiters on Attio or Affinity." },

    { h2: "Choose Granola if" },
    { ul: [
      "You type notes during calls and want AI to fill the gaps.",
      "Clients or candidates dislike meeting bots.",
      "You meet in person or on apps Fathom doesn't support.",
      "You'd rather not keep audio or video of your calls.",
      "You'll pay $14 a month for unlimited history.",
    ] },
    { h2: "Choose Fathom if" },
    { ul: [
      "You want a free plan with no meeting or storage cap.",
      "You need to rewatch calls or share clips.",
      "You want notes from meetings you can't attend.",
      "Your team needs CRM field sync, scorecards or HIPAA at a lower price.",
    ] },
    { p: "Neither fits? See our [Granola alternatives](/blog/best-granola-alternatives), [Fathom vs Fireflies](/blog/fathom-vs-fireflies), and the [best free AI note takers](/blog/best-free-ai-note-takers)." },

    { h2: "How to test Granola and Fathom side by side" },
    { ol: [
      "Install both free plans; neither needs a card. In Fathom, choose bot or bot-free capture; Granola needs no setup beyond audio permissions.",
      "In each app's settings, switch off AI training before your first real call if your meetings involve clients.",
      "Run both on the same three meetings: one internal, one external, one you can't attend (only Fathom can cover that one).",
      "Type rough notes in Granola during the call; let Fathom work on its own.",
      "Compare which summary you'd actually send, and how long each took to fix.",
      "Check where the notes need to go (Slack, Notion, HubSpot, Salesforce) and whether that integration is on the plan you'd pay for.",
    ] },
    { p: "A week of real meetings tells you more than any feature table, and both free plans make that test cost nothing." },

    { h2: "FAQ" },
    { h3: "Is Granola better than Fathom?" },
    { p: "Granola is better for people who take their own notes and want no bot in the call. Fathom is better for free unlimited recordings, video playback and CRM sync." },
    { h3: "Is Fathom free forever?" },
    { p: "Yes. Fathom's free plan is listed as free forever, with unlimited recordings, transcription and storage. Some AI features are limited on the free plan." },
    { h3: "Does Granola train on free users' data?" },
    { p: "Yes, unless you opt out. Granola trains on anonymized data on Basic and Business plans; each user can turn it off in Settings, and Enterprise has training off by default." },
    { h3: "Does Granola record audio?" },
    { p: "No recording is kept. Granola transcribes your device audio and deletes the audio afterward, so you keep the transcript and notes only." },
    { h3: "Can Fathom record without a bot?" },
    { p: "Yes, in beta on Mac. Fathom's free plan lets you choose bot-free capture or the bot." },
    { h3: "Which is better for sales teams?" },
    { p: "Fathom. Its Business plan syncs call data into Salesforce and HubSpot fields and adds Deal View and AI scorecards. Granola Business connects to HubSpot, Attio and Affinity but is built around individual notes." },
    { h3: "Who owns Fathom now?" },
    { p: "Superhuman. It announced the acquisition of Fathom on September 14, 2026, and plans to connect it to its mail, calendar and docs apps." },

    { h3: "Can I use Granola and Fathom together?" },
    { p: "Yes, but avoid running both on the same call: you would duplicate notes and double the consent question. Some people use Fathom for recorded team calls and Granola for in-person or sensitive client meetings." },

    { h2: "Verdict" },
    { p: "Granola vs Fathom comes down to one question: do you want a recording or a notepad? Fathom gives you unlimited free recordings, video and CRM sync, and is the safer default for teams. Granola gives you better personal notes with no bot and no stored audio, for $14 a month once 30 days of history isn't enough. Whichever you pick, check the AI training setting and announce the note taker." },

    { hr: true },
    { p: "Compare more meeting tools in the [AI productivity category](/categories/productivity). Built an AI note taker we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
