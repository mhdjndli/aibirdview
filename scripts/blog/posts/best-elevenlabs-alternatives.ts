// Sources checked 2026-12-01 (official vendor pages unless noted):
// - https://elevenlabs.io/pricing : Eleven v4 newest model; Free 10k credits/mo, no commercial license; Starter $6/mo ($5/mo yearly), 30k credits, instant voice cloning, commercial license; Creator $22/mo with professional voice cloning; Pro $99, Scale $299, Business $990
// - https://elevenlabs.io/pricing/api : Flash/Turbo $0.04 per 1K chars; v3 and Multilingual v2 $0.08 per 1K chars
// - https://techcrunch.com/2026/09/28/elevenlabs-new-v4-speech-model-supports-more-expression-control-and-90-languages/ (news) : Eleven v4 and v4 Turbo launched Sep 28, 2026, 90+ languages
// - https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits : s2.1-pro and s2-pro $15 per 1M UTF-8 bytes; S1 retires Dec 31, 2026
// - https://fish.audio/plan/ and https://fish.audio/terms : free 8,000 credits/mo, 500 chars per generation; FAQ says free is personal, non-commercial; Plus shown at $11/mo with 250k credits and 1 professional voice
// - https://huggingface.co/fishaudio/s2-pro : S2 Pro open weights under Fish Audio Research License (non-commercial), 80+ languages
// - https://docs.cartesia.ai/build-with-cartesia/tts-models : Sonic 3.6, 44 languages
// - https://cartesia.ai/pricing : free 20K credits/mo (1 credit = 1 character); Pro $5/mo, 100K credits, commercial use, instant voice cloning; Startup $49/mo with professional cloning; overage $65/1M on Pro
// - https://murf.ai/api and https://murf.ai/api/docs/text-to-speech-models/falcon-2.md : Falcon 2.1, 35+ languages, 150+ voices, 1 cent per 1,000 characters, under 100 ms to first audio (Studio plan prices not readable)
// - https://speechify.com/pricing/ : reader Premium $29/mo or $139/yr
// - https://speechify.com/pricing-studio/ : Studio free 600 credits, no commercial rights; Studio Starter $100/yr with commercial use
// - https://speechify.ai/pricing : Simba 3.5, 48 languages, $15/1M on Starter to $10/1M on Scale; Simba 3.0/3.2 $10 to $6; free 500K chars/mo (Simba 3.0/3.2); voice cloning on paid plans from Starter
// - https://techcrunch.com/2025/07/13/meta-acquires-voice-startup-play-ai/ (news) : Meta acquired PlayAI (PlayHT) in July 2025; play.ht no longer resolves (checked Dec 1, 2026)
// - https://www.resemble.ai/resources/why-a-former-voice-ai-company-went-all-in-on-deepfake-detection : Aug 13, 2026, Resemble no longer sells voice AI to new customers; existing customers supported; Chatterbox stays open
// - https://www.resemble.ai/pricing/ : pricing lists only Detect, Intelligence and Watermark APIs
// - https://github.com/resemble-ai/chatterbox : MIT license; retired research, no longer maintained as of August 2026; Turbo, Nano, Multilingual V3 (23+ languages); zero-shot cloning; Perth watermark
// - https://platform.minimax.io/docs/guides/pricing-paygo.md : speech-2.8-hd $100/1M chars, speech-2.8-turbo $60/1M; voice cloning $1.50 per voice; voice design $3
// - https://github.com/QwenLM/Qwen3-TTS and https://www.alibabacloud.com/blog/qwen3-tts-family-is-now-open-sourced-voice-design-clone-and-generation_602826 : Apache 2.0, open-sourced Jan 22, 2026; 10 languages; 3-second voice cloning; voice design
// - https://www.alibabacloud.com/help/en/model-studio/model-pricing : qwen3-tts-flash $0.10 per 10K chars, 10K free chars for 90 days
// - https://huggingface.co/hexgrad/Kokoro-82M : Kokoro-82M v1.0, Apache 2.0, 54 voices, 8 languages, no cloning
// - https://developers.openai.com/api/docs/guides/text-to-speech and https://developers.openai.com/api/docs/pricing : tts-1, tts-1-hd and gpt-4o-mini-tts deprecated, shut down Jan 6, 2027, move to gpt-realtime-2.1-mini; 13 voices; gpt-4o-mini-tts $0.60/1M text + $12/1M audio tokens; tts-1 $15/1M chars; tts-1-hd $30/1M
// - https://developers.openai.com/api/docs/guides/custom-voices : voice design open to API customers; voices from recordings for eligible customers via sales, with consent recording
// - https://aistudio.google.com/docs/pricing : Gemini TTS models have a free tier in the Gemini API
// - https://cloud.google.com/text-to-speech/pricing : Chirp 3 HD 1M chars/mo free, then $30/1M; instant custom voice $60/1M
// - https://azure.microsoft.com/en-us/pricing/details/speech/ : free F0 tier 0.5M neural characters/mo
import type { Post } from "../types";

const post: Post = {
  slug: "best-elevenlabs-alternatives",
  title: "Best ElevenLabs Alternatives in 2026: Free, Cheaper and Open-Source Voice AI",
  excerpt:
    "The best ElevenLabs alternatives compared on free credits, commercial rights, voice cloning, languages and API price: Fish Audio, Cartesia, Speechify, Murf, MiniMax, Qwen3-TTS, Kokoro, Chatterbox, OpenAI and Google, plus what happened to PlayHT and Resemble AI.",
  seoTitle: "Best ElevenLabs Alternatives (2026): 11 Free and Cheap Picks",
  seoDescription:
    "ElevenLabs alternatives compared on free credits, commercial use, cloning and API price: Fish Audio, Cartesia, Qwen3-TTS and more, checked December 2026.",
  metaKeywords:
    "elevenlabs alternatives, elevenlabs alternative, free elevenlabs alternative, elevenlabs alternative free, cheaper than elevenlabs, open source elevenlabs alternative, elevenlabs vs fish audio, elevenlabs vs cartesia, elevenlabs vs murf, sites like elevenlabs, best text to speech api, free ai voice generator, free voice cloning, playht alternative, elevenlabs api alternative",
  categories: ["guides", "reviews"],
  body: [
    { p: "**The best ElevenLabs alternative for most creators is [Fish Audio](/tools/fish-audio), which charges $15 per million characters on its API versus ElevenLabs' $40 to $80, and [Cartesia](/tools/cartesia) is the cheapest paid plan with commercial rights and voice cloning at $5 a month.** For free, open-source voices you can use commercially, run [Qwen3-TTS](/tools/qwen3-tts) (Apache 2.0, with voice cloning) or Kokoro. For long-form narration and reading, look at [Speechify](/tools/speechify) and [Murf AI](/tools/murf-ai)." },
    { p: "Every price, free-credit amount and license below comes from official pricing pages, API docs, model cards and changelogs, checked on December 1, 2026, plus public user reviews. We did not run listening tests, so we don't rank voice quality; we rank on what you get for the money and the rights that come with it." },
    { logos: ["elevenlabs", "fish-audio", "cartesia", "speechify", "murf-ai", "qwen3-tts"] },

    { h2: "Why people look for ElevenLabs alternatives" },
    { p: "[ElevenLabs](/tools/elevenlabs) is still the benchmark. Eleven v4, released September 28, 2026, covers 90+ languages. The reasons people shop around are mostly about money and rights:" },
    { ul: [
      "**The free plan is non-commercial.** You get 10,000 credits a month, but no commercial license until Starter ($6 a month, or $5 billed yearly, for 30,000 credits).",
      "**Professional cloning costs more.** Instant cloning comes with Starter; a professional voice clone needs Creator at $22 a month.",
      "**The API is pricey at scale.** Flash and Turbo cost $40 per million characters and v3 and Multilingual v2 cost $80, the same on every tier, per the [ElevenLabs API pricing](https://elevenlabs.io/pricing/api).",
      "**Some teams want to self-host** for privacy or cost, which takes open-weight models.",
    ] },
    { p: "Two names you'll see on older lists are gone: Meta acquired PlayAI, maker of PlayHT, in July 2025, and play.ht no longer loads. [Resemble AI](/tools/resemble-ai) stopped selling voice AI to new customers in August 2026 to focus on deepfake detection, though its open Chatterbox models remain available." },

    { h2: "Quick picks" },
    { ul: [
      "**Best overall alternative:** [Fish Audio](/tools/fish-audio), expressive voices and a $15 per million character API.",
      "**Cheapest commercial plan with cloning:** [Cartesia](/tools/cartesia), $5 a month.",
      "**Best for real-time voice agents:** [Cartesia](/tools/cartesia) Sonic 3.6 or [Murf AI](/tools/murf-ai) Falcon 2.1.",
      "**Cheapest API:** Murf Falcon 2.1 and Qwen3-TTS Flash, about $10 per million characters.",
      "**Biggest free API allowance:** [Speechify](/tools/speechify) API, 500,000 characters a month.",
      "**Best free open-source with cloning:** [Qwen3-TTS](/tools/qwen3-tts), Apache 2.0.",
      "**Best tiny open-source model:** Kokoro-82M, Apache 2.0.",
      "**Best for many custom voices via API:** MiniMax Speech 2.8, $1.50 per cloned voice.",
      "**Best if you already use OpenAI or Google:** their built-in TTS APIs.",
    ] },

    { h2: "ElevenLabs alternatives compared" },
    { p: "API prices are per million characters at the cheapest listed public rate. \"Free tier\" is monthly unless noted." },
    { table: {
      head: ["Tool", "Best for", "Free tier", "Commercial on free?", "Voice cloning", "Languages", "API per 1M chars"],
      rows: [
        ["[ElevenLabs](/tools/elevenlabs) (baseline)", "Quality and features", "10,000 credits", "No", "Instant from $6/mo; pro from $22", "90+", "$40 (Flash) to $80"],
        ["[Fish Audio](/tools/fish-audio)", "Expressive voices, cheap API", "8,000 credits", "No (personal use)", "Yes", "80+", "$15 (per 1M bytes)"],
        ["[Cartesia](/tools/cartesia)", "Low-latency agents", "20,000 credits", "Not stated", "Instant from $5/mo", "44", "$38-$65 overage, by plan"],
        ["[Speechify](/tools/speechify)", "Reading, voiceover, free API", "API: 500K chars", "Studio free: no", "API paid plans", "48 (Simba 3.5)", "$6 to $15"],
        ["[Murf AI](/tools/murf-ai)", "Voiceover studio, cheap API", "Check site", "Check site", "Check plan", "35+ (Falcon)", "About $10"],
        ["MiniMax Speech 2.8", "Large-scale API", "No", "n/a", "$1.50 per voice", "Many (see docs)", "$60 (Turbo) to $100"],
        ["[Qwen3-TTS](/tools/qwen3-tts)", "Free self-hosting with cloning", "Open weights", "Yes (Apache 2.0)", "Yes, from 3 seconds", "10", "$10 (Alibaba Cloud)"],
        ["Kokoro-82M", "Tiny, fast, free", "Open weights", "Yes (Apache 2.0)", "No", "8", "Self-host"],
        ["Chatterbox", "Free cloning (archived)", "Open weights", "Yes (MIT)", "Yes, zero-shot", "23+", "Self-host"],
        ["OpenAI TTS", "Apps already on OpenAI", "No", "n/a", "Via sales only", "Follows Whisper", "$15 (tts-1)"],
        ["Google TTS", "Google Cloud users", "Chirp 3 HD: 1M chars", "Check terms", "$60/1M (instant custom)", "Many (see docs)", "$30 (Chirp 3 HD)"],
      ],
    } },

    { h2: "Paid alternatives with free tiers" },

    { h3: "1. Fish Audio: best overall ElevenLabs alternative" },
    { p: "[Fish Audio](/tools/fish-audio) offers expressive text-to-speech with emotion tags, a large community voice library and voice cloning. Its current API models are S2.1 Pro and S2 Pro; the older S1 retires on December 31, 2026 and calls will be moved to S2.1 Pro." },
    { ul: [
      "**Pricing (Dec 2026):** free with 8,000 credits a month and 500 characters per generation. Plus is shown at $11 a month with 250,000 credits and one professional voice, and annual billing saves at least 25%. The API costs $15 per million UTF-8 bytes, which is about $15 per million characters for English.",
      "**Who it's for:** YouTubers, audiobook makers and developers who want ElevenLabs-style expressiveness at a fraction of the API cost.",
      "**Limits:** treat the free plan as personal use only; Fish's FAQ says so, though the plan card is less clear. The open S2 Pro weights are under a research license that bars commercial use without a separate deal.",
    ] },

    { h3: "2. Cartesia: cheapest commercial plan, built for voice agents" },
    { p: "[Cartesia](/tools/cartesia) makes Sonic, a low-latency model aimed at real-time voice agents. Sonic 3.6 supports 44 languages." },
    { ul: [
      "**Pricing (Dec 2026):** free with 20,000 credits a month (1 credit is 1 character). Pro is $5 a month for 100,000 credits with commercial use and instant cloning. Professional cloning starts at Startup, $49 a month. Overage runs $65 per million credits on Pro, down to $38 on Scale.",
      "**Who it's for:** developers building phone or app voice agents, and creators who want commercial rights for $5.",
      "**Limits:** fewer languages than ElevenLabs, and Cartesia doesn't say whether the free tier allows commercial use.",
    ] },

    { h3: "3. Speechify: best free API allowance" },
    { p: "[Speechify](/tools/speechify) is known for its reading app, but it also sells Speechify Studio for voiceovers and a developer API built on its Simba models." },
    { ul: [
      "**Pricing (Dec 2026):** the API includes 500,000 free characters a month on Simba 3.0/3.2 (333,000 on Simba 3.5). Paid API rates run from $15 down to $10 per million characters on Simba 3.5, and $10 to $6 on older models, with cloning from the Starter API plan. Studio is free with 600 credits (no commercial rights) or $100 a year for Starter with commercial use. The reader app's Premium is $139 a year.",
      "**Who it's for:** people who mainly listen to documents, and developers who want a big free API allowance.",
      "**Limits:** Studio lists prices only as annual plans, and its voiceover tools cover about 20 languages.",
    ] },
    { p: "Our [Speechify review](/blog/speechify-review) covers the reader app in depth." },

    { h3: "4. Murf AI: voiceover studio with a cheap real-time API" },
    { p: "[Murf AI](/tools/murf-ai) is a voiceover studio for training videos, ads and presentations, and its Falcon 2.1 API targets real-time agents with under 100 milliseconds to first audio, 150+ voices and 35+ languages." },
    { ul: [
      "**Pricing (Dec 2026):** Murf's API docs price Falcon 2.1 at 1 cent per 1,000 characters, about $10 per million. Its studio pricing page didn't load for us, so check [murf.ai/pricing](https://murf.ai/pricing) for current plans and which tier includes cloning.",
      "**Who it's for:** L&D teams and marketers who want a timeline editor, and developers who want a cheap agent voice.",
      "**Limits:** Murf's marketing quotes a per-minute price while its docs quote per character, so confirm the unit on your invoice.",
    ] },
    { p: "Compare Murf with ElevenLabs in [ElevenLabs vs Resemble AI vs Murf AI](/blog/elevenlabs-vs-resemble-ai-vs-murf-ai); note that Resemble has since stopped selling voice to new customers." },

    { h3: "5. MiniMax Speech: best for large-scale API work" },
    { p: "MiniMax, the company behind the Hailuo video app, sells Speech 2.8 in HD and Turbo versions through its [developer platform](https://platform.minimax.io/docs/guides/pricing-paygo.md)." },
    { ul: [
      "**Pricing (Dec 2026):** Speech 2.8 Turbo costs $60 and HD $100 per million characters. Voice cloning is $1.50 per voice and voice design $3.",
      "**Who it's for:** apps and studios that need many custom voices without per-seat plans.",
      "**Limits:** the HD model costs more than ElevenLabs' Flash, and consumer plan prices on MiniMax Audio weren't available when we checked.",
    ] },

    { h2: "Free and open-source alternatives" },
    { p: "Open models are free to download and run, but you need a GPU or a hosting provider, and you're responsible for consent when cloning voices. See our [best open-source AI models](/blog/best-open-source-ai-models) guide for the wider picture." },

    { h3: "6. Qwen3-TTS: best free open-source with cloning" },
    { p: "Alibaba's [Qwen3-TTS](/tools/qwen3-tts) was open-sourced on January 22, 2026 under Apache 2.0, which allows commercial use. It includes 1.7B and 0.6B models for voice design, custom voices and cloning from about 3 seconds of audio, in 10 languages: Chinese, English, Japanese, Korean, German, French, Russian, Portuguese, Spanish and Italian." },
    { ul: [
      "**Pricing (Dec 2026):** free to self-host. Alibaba Cloud's hosted qwen3-tts-flash costs $0.10 per 10,000 characters ($10 per million), with 10,000 free characters for 90 days.",
      "**Who it's for:** developers who want ElevenLabs-style cloning without per-character fees.",
      "**Limits:** 10 languages versus ElevenLabs' 90+, and self-hosting takes setup.",
    ] },

    { h3: "7. Kokoro-82M: best tiny free model" },
    { p: "[Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) is an 82-million-parameter model under Apache 2.0 with 54 preset voices across 8 languages, including American and British English, Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese and Mandarin. It's small enough to run on modest hardware." },
    { ul: [
      "**Who it's for:** hobbyists and apps that need decent narration for free, on device.",
      "**Limits:** no voice cloning, and v1.0 from January 2025 is still the latest release.",
    ] },

    { h3: "8. Chatterbox: free cloning, now archived" },
    { p: "[Chatterbox](https://github.com/resemble-ai/chatterbox), from Resemble AI, is MIT-licensed and clones a voice from a short reference clip. Multilingual V3 covers 23+ languages, and Turbo and Nano versions are lighter. Every output carries an invisible Perth watermark." },
    { ul: [
      "**Who it's for:** developers who want a permissive license and zero-shot cloning.",
      "**Limits:** Resemble retired Chatterbox as research in August 2026 and no longer maintains it, so expect no fixes.",
    ] },

    { h2: "Big-platform APIs" },

    { h3: "9. OpenAI TTS" },
    { p: "OpenAI's speech API offers 13 built-in voices. `tts-1` costs $15 per million characters and `tts-1-hd` $30, while `gpt-4o-mini-tts` is billed by tokens ($0.60 per million text tokens plus $12 per million audio tokens)." },
    { ul: [
      "**Watch out:** OpenAI has deprecated all three and will shut them down on January 6, 2027, pointing developers to `gpt-realtime-2.1-mini` on the Realtime API. Don't start a new project on them.",
      "**Cloning:** any API customer can design voices from a prompt, but voices from recordings are for eligible customers through sales, with a consent recording from the speaker.",
    ] },

    { h3: "10. Google Gemini TTS and Cloud Text-to-Speech" },
    { p: "Gemini's TTS models have a free tier in the Gemini API through [Google AI Studio](/tools/google-ai-studio). On Google Cloud, Chirp 3 HD voices include 1 million free characters a month, then cost $30 per million; instant custom voices cost $60 per million with no free tier." },

    { h3: "11. Microsoft Azure Speech" },
    { p: "Azure's free F0 tier includes 500,000 neural text-to-speech characters a month, per [Azure's pricing page](https://azure.microsoft.com/en-us/pricing/details/speech/). It suits teams already on Azure that want speech inside the same cloud account and bill." },

    { h2: "How to choose an ElevenLabs alternative" },
    { ul: [
      "**Need commercial rights for under $10?** Cartesia Pro ($5) or ElevenLabs Starter ($6, $5 yearly). Most free tiers, including ElevenLabs', Fish Audio's and Speechify Studio's, are non-commercial.",
      "**Paying ElevenLabs API bills?** Price your monthly characters on Fish Audio ($15 per million), Murf Falcon or Qwen3-TTS Flash (about $10).",
      "**Building a real-time voice agent?** Cartesia or Murf Falcon, then test latency from your region.",
      "**Want $0 and can run code?** Qwen3-TTS for cloning, Kokoro for lightweight narration.",
      "**Need many languages?** ElevenLabs v4 (90+) and Fish Audio (80+) lead.",
      "**Cloning someone's voice?** Get written consent first. Many services, including OpenAI, require it.",
    ] },
    { p: "Still deciding whether to stay? Read our [ElevenLabs review](/blog/elevenlabs-review), or compare more options in [best AI text to speech tools](/blog/best-ai-text-to-speech-tools) and [best AI voice cloning tools](/blog/best-ai-voice-cloning-tools)." },

    { h2: "How we picked" },
    { p: "We compared each alternative on the five things ElevenLabs users ask about most: free credits, commercial rights, voice cloning, languages and API price. All numbers come from official pricing pages, API docs, model cards and changelogs checked on December 1, 2026, plus public user reviews. We did not run listening tests, and where a vendor's page didn't load or contradicts itself, we say so rather than guess. We dropped PlayHT because it no longer operates." },

    { h2: "FAQ" },
    { h3: "Is there a free alternative to ElevenLabs?" },
    { p: "Yes. Qwen3-TTS, Kokoro and Chatterbox are free open-source models you can use commercially. Hosted free tiers include Cartesia (20,000 characters a month), Fish Audio (8,000 credits) and Speechify's API (500,000 characters), though several are non-commercial." },
    { h3: "What is cheaper than ElevenLabs?" },
    { p: "Fish Audio's API costs $15 per million characters, and Murf Falcon 2.1 and Qwen3-TTS Flash about $10, against ElevenLabs' $40 to $80. For plans, Cartesia Pro is $5 a month." },
    { h3: "Is PlayHT still available?" },
    { p: "No. Meta acquired PlayAI, the company behind PlayHT, in July 2025, and play.ht no longer loads. Fish Audio and Cartesia are the closest replacements." },
    { h3: "Can I use ElevenLabs free voices commercially?" },
    { p: "No. ElevenLabs' free plan has no commercial license; you need Starter ($6 a month) or higher." },
    { h3: "What is the best open-source ElevenLabs alternative?" },
    { p: "Qwen3-TTS is the best open-source alternative because it's Apache 2.0 licensed and clones voices from about 3 seconds of audio. Kokoro is lighter but can't clone." },
    { h3: "Which ElevenLabs alternative has the most languages?" },
    { p: "Fish Audio supports 80+ languages, close to ElevenLabs v4's 90+. Cartesia covers 44 and Speechify's Simba 3.5 covers 48." },
    { h3: "Is voice cloning legal?" },
    { p: "Cloning your own voice is generally fine; cloning someone else's without consent can break platform rules and, in many places, laws on likeness and fraud. Get written consent and follow each service's policy." },

    { h2: "Bottom line" },
    { p: "ElevenLabs still sets the bar for range and polish, but you don't need it for every job. Fish Audio is the best all-round alternative and a far cheaper API, Cartesia is the cheapest commercial plan with cloning, Speechify has the biggest free API allowance, and Qwen3-TTS is the best free model if you can host it. Skip PlayHT, which is gone, and don't start new projects on OpenAI's deprecated TTS models." },

    { hr: true },
    { p: "Browse every voice and speech tool in the [AI audio category](/categories/audio). Built a voice AI tool we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
