// Sources checked 2026-12-01 (model cards, official blogs and docs unless noted):
// - https://artificialanalysis.ai/models/open-source : open-weights Intelligence Index v5.0.2 order: Kimi K3.1 Pro 47, Tencent Hy4 35, DeepSeek V4.1 Flash 1017 (Max) 32, GLM-5.3 (Max) 32, ... Mistral Large 4 (High) 26, Qwen3.8 27B (Xhigh) 20
// - https://openrouter.ai/rankings : DeepSeek V4.1 Flash 1017 the most-used model by weekly tokens (107.3T)
// - https://huggingface.co/moonshotai/Kimi-K3.1-Pro and https://technode.com/2026/11/05/moonshot-ai-releases-kimi-k3-1-pro-model-weights/ (news) : weights Nov 2026; 2.8T total / 104B active; 1,048,576-token context; text and image; "Kimi K3.1 Pro License"
// - https://huggingface.co/moonshotai/Kimi-K3/blob/main/LICENSE : K3 license is MIT-style with attribution above 100M MAU or $20M/month revenue and a separate agreement for large model-as-a-service businesses
// - https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash : 552B backbone, 8B active (prefill) / 16B (decode), 1M context, MIT, text and image in
// - https://techcrunch.com/2026/04/24/deepseek-previews-new-ai-model-that-closes-the-gap-with-frontier-models/ (news) : V4-Pro (1.6T / 49B active) and V4-Flash (284B / 13B) on Apr 24, 2026, MIT
// - https://huggingface.co/zai-org/GLM-5.3 and its LICENSE : 753B / 40B active; 1M input, 128K output; text only; custom license (security review for model-as-a-service firms above $10B revenue)
// - https://huggingface.co/zai-org/GLM-5.3-Flash : 320B / 18B active, MIT, image and text
// - https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B and LICENSE : 2.4T / 95B active, 262K native context (to ~1M), Qwen3.8-Max License with attribution and revenue thresholds
// - https://huggingface.co/Qwen/Qwen3.8-27B and https://www.alibabacloud.com/blog/alibaba-unveils-qwen3-8-27b-and-releases-weights-of-qwen3-8-flagship-model_603463 : 27B dense, Apache 2.0, image/video/text in, 262K context; Aug 2026
// - https://thenextweb.com/news/alibaba-launches-qwen4-max-flagship-ai-model-without-open-weights (news) : Qwen4-Max is API-only (Nov 2026)
// - https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B and https://mistral.ai/news/mistral-large-4-oss/ : 1T total / 49B active, 1M context, text and image, Mistral Ecosystem Open-Weight License (modified MIT; model-as-a-service needs a commercial license)
// - https://huggingface.co/mistralai/Mistral-Small-4-119B-2603 : 119B / 6.5B active, 256K context, Apache 2.0
// - https://research.meta.ai/blog/muse-spark-open : Muse Spark Open weights Oct 15, 2026; 816B / 42B active; 1M context; Muse Model License
// - https://huggingface.co/meta-models/Muse-Glimmer-30B : ~30B dense, Apache 2.0, text and image in, fits a 24GB GPU at 4-bit
// - https://huggingface.co/meta-llama : no Llama release after Llama 4 (April 2025)
// - https://huggingface.co/google/gemma-4-31B-it and https://gemma.ai/models/gemma-4/ : Gemma 4 E2B, E4B, 12B, 26B A4B, 31B; Apache 2.0; 128K/256K context; 4-bit weight memory 2.9 / 4.5 / 6.7 / 14.4 / 17.5 GB
// - https://huggingface.co/openai/gpt-oss-120b : gpt-oss-120b (117B / 5.1B active, one 80GB GPU) and gpt-oss-20b (21B / 3.6B active, within 16GB); Apache 2.0
// - https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16 and https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB : 120B / 12B active, 1M context; Bolt 74B packed under 24GB; OpenMDW-1.1
// - https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash and https://huggingface.co/MiniMaxAI/MiniMax-M3/blob/main/LICENSE : ~428B / 23B active, 1M context, text/image/video in; minimax-community license with attribution, authorization above $20M annual revenue
// - https://huggingface.co/allenai/Olmo-3.1-32B-Think : Apache 2.0 with code, data and checkpoints released
// - https://huggingface.co/tencent/Hy4 : ~770B / 49B active, 1M context, Tencent Hy License
// - https://huggingface.co/ibm-granite/granite-4.2-8b : Granite 4.2 (3B, 8B, 30B), Apache 2.0
// - https://huggingface.co/microsoft/Phi-4-reasoning-vision-15B : 15B, MIT
// - https://ollama.com/library and model tag pages : gemma4, qwen3.5 (0.8b to 122b), qwen3.8:27b, gpt-oss:20b (14GB) and :120b (65GB), muse-glimmer:30b, olmo-3.1:32b; DeepSeek V4, Kimi K3 and GLM-5.3 available as cloud tags only
// - https://lmstudio.ai/docs/app/system-requirements : 16GB+ RAM recommended; 8GB Macs limited to smaller models
// Left out (could not verify): exact Gemma 4 and GLM-5.3 weight release dates, Kimi K3.1 Pro license wording, gpt-oss context length, Mistral Medium 3.5 weights on Hugging Face.
import type { Post } from "../types";

const post: Post = {
  slug: "best-open-source-ai-models",
  title: "Best Open Source AI Models in December 2026: 11 Open-Weight LLMs, Licenses and Hardware",
  excerpt:
    "The best open-weight LLMs you can download or use today, from Kimi K3.1 Pro and DeepSeek V4.1 to Gemma 4 and gpt-oss, compared on license, size, context, the hardware they need and where to try them free.",
  seoTitle: "Best Open Source AI Models (2026): 11 Open-Weight LLMs",
  seoDescription:
    "The best open source AI models in December 2026: Kimi K3.1, DeepSeek V4.1, Qwen3.8, Gemma 4 and more, with licenses, sizes, RAM needs and where to try them.",
  metaKeywords:
    "best open source ai models, best open source llm, open weight models, best open source llm 2026, open source ai models, best local llm, open source llm for coding, best open source model to run locally, open source chatgpt alternative, deepseek v4, kimi k3, qwen3.8, gemma 4, gpt-oss, best llm for 16gb ram, open source llm license",
  categories: ["guides", "reviews"],
  body: [
    { p: "**The best open-weight AI model in December 2026 is Moonshot's Kimi K3.1 Pro, which tops Artificial Analysis's open-weights intelligence ranking. DeepSeek V4.1 Flash is the best fully MIT-licensed model and the most used model on OpenRouter. To run a model on your own computer, pick Gemma 4 or Qwen 3.5 on a laptop, gpt-oss-20b on 16GB, and Qwen3.8-27B or Muse Glimmer 30B on 24-32GB.** The biggest open models need server GPUs, so most people try them through a free chat app, OpenRouter or Ollama's cloud." },
    { p: "Picks rest on model cards, licenses and official blogs on Hugging Face and vendor sites, plus Artificial Analysis and OpenRouter rankings, all checked on December 1, 2026. We did not run our own benchmarks. Licenses change between versions, so read the one for the exact model you download." },
    { logos: ["kimi", "deepseek", "qwen", "glm-5-3-flash", "mistral-large-4", "nvidia-nemotron", "ollama", "openrouter"] },

    { h2: "Quick picks" },
    { ul: [
      "**Best open model overall:** Kimi K3.1 Pro from [Kimi](/tools/kimi).",
      "**Best MIT-licensed frontier model:** DeepSeek V4.1 Flash from [DeepSeek](/tools/deepseek).",
      "**Best for agents and coding on a budget:** GLM-5.3 and [GLM-5.3-Flash](/tools/glm-5-3-flash).",
      "**Best mid-size model for one GPU:** Qwen3.8-27B from [Qwen](/tools/qwen), Apache 2.0.",
      "**Best from Europe:** [Mistral Large 4](/tools/mistral-large-4), with Mistral Small 4 under Apache 2.0.",
      "**Best for laptops and phones:** Google's Gemma 4 (E2B to 31B).",
      "**Best for 16GB of RAM:** OpenAI's gpt-oss-20b.",
      "**Best fully open (data and code too):** Ai2's OLMo 3.1.",
    ] },

    { h2: "Open-weight models compared (December 2026)" },
    { p: "\"Total / active\" is the parameter count for mixture-of-experts models: all weights must fit in memory, but only the active part runs for each token." },
    { table: {
      head: ["Model", "Best for", "Size (total / active)", "License", "Context", "Run it"],
      rows: [
        ["Kimi K3.1 Pro", "Top open quality", "2.8T / 104B", "Kimi K3.1 Pro License (custom)", "1M", "kimi.com, HuggingChat, Ollama cloud"],
        ["DeepSeek V4.1 Flash", "Cheap, MIT, long context", "552B / 8-16B", "MIT", "1M", "DeepSeek app, OpenRouter, Ollama cloud"],
        ["GLM-5.3 / 5.3-Flash", "Agents and coding", "753B / 40B; 320B / 18B", "Custom; Flash is MIT", "1M input", "HuggingChat, OpenRouter, Ollama cloud"],
        ["Qwen3.8-27B", "One-GPU workhorse", "27B dense", "Apache 2.0", "262K", "Qwen Chat, Ollama"],
        ["Mistral Large 4", "European frontier model", "1T / 49B", "Modified MIT", "1M", "Mistral API, OpenRouter"],
        ["Mistral Small 4", "Efficient Apache model", "119B / 6.5B", "Apache 2.0", "256K", "Hugging Face"],
        ["Muse Spark Open / Glimmer 30B", "Meta's new open line", "816B / 42B; 30B dense", "Muse license; Glimmer Apache 2.0", "1M; 131K", "OpenRouter; Ollama"],
        ["Gemma 4", "Laptops and phones", "E2B to 31B", "Apache 2.0", "128K-256K", "Ollama, LM Studio"],
        ["gpt-oss-20b / 120b", "16GB machines; one big GPU", "21B / 3.6B; 117B / 5.1B", "Apache 2.0", "Not stated on card", "Ollama, LM Studio, OpenRouter"],
        ["Nemotron 3.5", "NVIDIA hardware", "120B / 12B; 74B Bolt", "OpenMDW-1.1", "1M; 256K", "Hugging Face"],
        ["MiniMax M3.1-Flash", "Video and image input", "428B / 23B", "MiniMax community (attribution)", "1M", "MiniMax Agent, OpenRouter"],
        ["OLMo 3.1 32B", "Research, full transparency", "32B dense", "Apache 2.0", "64K (Ollama)", "Ollama, Hugging Face"],
      ],
    } },

    { h2: "Open source vs open weight: what the license lets you do" },
    { p: "Most of these are **open-weight**, not open source in the strict sense: you can download and run the weights, but the training data and full recipe stay private, and many licenses add conditions. Three groups matter in practice:" },
    { ul: [
      "**Permissive (Apache 2.0, MIT):** use, modify and sell with few strings. DeepSeek V4.1 Flash, GLM-5.3-Flash, Qwen3.8-27B, Mistral Small 4, Gemma 4, gpt-oss, Muse Glimmer 30B, OLMo 3.1 and Granite 4.2.",
      "**Custom with thresholds:** free for most companies, but very large products must show attribution or sign a separate deal. Kimi's K3 license requires \"Kimi K3\" attribution above 100 million monthly users or $20 million monthly revenue; Qwen3.8's flagship and MiniMax M3 have similar terms; GLM-5.3 adds a security review for the very largest model-hosting firms.",
      "**Restricted:** Meta's Muse Model License for Muse Spark Open has limited commercial terms. Read it before building a product on it.",
    ] },
    { p: "**Fully open** means the data and training code are public too. Ai2's OLMo is the leading example." },

    { h2: "The best open-weight AI models" },

    { h3: "1. Kimi K3.1 Pro: best open model overall" },
    { p: "Moonshot AI released Kimi K3.1 Pro's weights in early November 2026, after launching it through its API in October. It is a 2.8-trillion-parameter mixture-of-experts model with 104 billion active parameters, a context window of about 1 million tokens, and text and image input. It scores 47 on Artificial Analysis's open-weights Intelligence Index, well ahead of the next model at 35." },
    { ul: [
      "**Where to try it:** free in the [Kimi](/tools/kimi) app at kimi.com, on HuggingChat, through Moonshot's API, or as a cloud model in [Ollama](/tools/ollama).",
      "**Who it's for:** teams that want close-to-frontier quality they can host themselves or buy from several providers.",
      "**Limits:** far too big for a PC; self-hosting needs a multi-GPU server. It ships under the Kimi K3.1 Pro License, a custom license; check its attribution and revenue terms before commercial use.",
    ] },

    { h3: "2. DeepSeek V4.1 Flash: best MIT-licensed model" },
    { p: "DeepSeek's V4 family arrived on April 24, 2026, with V4-Pro (1.6T total, 49B active) and V4-Flash. The October V4.1 Flash update is a 552B-parameter model that activates only 8 to 16 billion parameters per token, which makes it fast and cheap to serve. It has a 1-million-token context, accepts images, and is MIT licensed. It is the most used model on OpenRouter by weekly tokens." },
    { ul: [
      "**Where to try it:** free in the [DeepSeek](/tools/deepseek) app, on HuggingChat, through [OpenRouter](/tools/openrouter), or as an Ollama cloud model.",
      "**Who it's for:** developers who want a permissive license and low API bills.",
      "**Limits:** no laptop-sized V4 model. DeepSeek's own app stores data in China and trains on inputs, so use another provider or self-host for sensitive work.",
    ] },
    { p: "See [DeepSeek vs ChatGPT](/blog/deepseek-vs-chatgpt) for how it compares with a closed assistant." },

    { h3: "3. GLM-5.3: best for agents and coding" },
    { p: "Z.ai's GLM-5.3 (753B total, 40B active) takes up to 1 million input tokens and 128K output tokens, and ties DeepSeek V4.1 Flash on Artificial Analysis's open ranking. Its smaller sibling, [GLM-5.3-Flash](/tools/glm-5-3-flash) (320B, 18B active), reads images too and stays MIT licensed." },
    { ul: [
      "**Where to try it:** HuggingChat, OpenRouter, Z.ai's API, or Ollama cloud.",
      "**Who it's for:** coding agents and long tool-using workflows.",
      "**Limits:** GLM-5.3 moved from MIT to a custom license that adds a security review for the very largest model-hosting businesses. The main model is text only.",
    ] },

    { h3: "4. Qwen3.8: best range of sizes" },
    { p: "Alibaba's Qwen3.8 family, released in August 2026, runs from a 2.4-trillion-parameter flagship to **Qwen3.8-27B**, a dense model under Apache 2.0 that reads images and video and has a 262K context. At 27B it fits a single 24-32GB GPU or a Mac with 32GB at 4-bit, which makes it the best open model most people can actually host." },
    { ul: [
      "**Where to try it:** free in [Qwen Chat](/tools/qwen), and in Ollama as qwen3.8:27b. The older Qwen 3.5 line covers 0.8B to 122B for smaller machines.",
      "**Who it's for:** anyone who wants a strong local model with a clean license.",
      "**Limits:** the flagship uses the Qwen3.8-Max License with attribution and revenue terms. Alibaba's newest model, Qwen4-Max (November 2026), is closed and API-only; Alibaba says smaller Qwen4 models will be open but gave no date.",
    ] },

    { h3: "5. Mistral Large 4 and Small 4: best from Europe" },
    { p: "Mistral published [Mistral Large 4](/tools/mistral-large-4)'s weights on October 29, 2026: a 1-trillion-parameter model with 49B active, 1M context and image input. Mistral Small 4 (119B total, 6.5B active, 256K context) is the more practical download, and it is Apache 2.0." },
    { ul: [
      "**Where to try it:** Mistral's API and its [Vibe](/tools/le-chat) assistant, OpenRouter, or Hugging Face.",
      "**Who it's for:** European companies that want an EU vendor and self-hostable weights.",
      "**Limits:** Large 4 uses a modified MIT license that requires a commercial license for model-as-a-service businesses.",
    ] },

    { h3: "6. Meta Muse Spark Open and Muse Glimmer 30B: Meta's new open line" },
    { p: "Meta hasn't released a new Llama since Llama 4 in April 2025. Its open models now ship under the Muse name. **Muse Spark Open** (816B total, 42B active, 1M context, natively multimodal) arrived on October 15, 2026. **Muse Glimmer 30B**, from August, is Meta's first model under Apache 2.0, reads text and images, and fits a 24GB GPU or a MacBook at 4-bit." },
    { ul: [
      "**Where to try it:** Muse Spark Open on OpenRouter, Groq and Together; Glimmer in Ollama as muse-glimmer:30b.",
      "**Who it's for:** Glimmer suits local use; Spark Open suits teams that host big models.",
      "**Limits:** Muse Spark Open's Muse Model License has limited commercial terms.",
    ] },

    { h3: "7. Gemma 4: best for laptops and phones" },
    { p: "Google's Gemma 4 comes in five sizes: E2B and E4B for phones and light laptops (text, image and audio, 128K context), plus 12B, a 26B mixture-of-experts with about 4B active, and 31B dense (256K context). All are Apache 2.0. At 4-bit, Google lists 2.9GB of memory for E2B and 17.5GB for 31B." },
    { ul: [
      "**Where to try it:** Ollama (gemma4), [LM Studio](/tools/lm-studio) and Hugging Face.",
      "**Who it's for:** anyone starting with local AI on ordinary hardware.",
      "**Limits:** small sizes are fine for summaries and drafting but well behind frontier models on hard reasoning.",
    ] },

    { h3: "8. gpt-oss: best for 16GB of RAM" },
    { p: "OpenAI's gpt-oss models are still its only open-weight LLMs. gpt-oss-20b (21B total, 3.6B active) runs within 16GB of memory, and gpt-oss-120b (117B, 5.1B active) fits one 80GB GPU. Both are Apache 2.0 reasoning models." },
    { ul: [
      "**Where to try it:** Ollama (gpt-oss:20b is a 14GB download), LM Studio and OpenRouter; gpt-oss-120b is also free on [Duck.ai](/tools/duck-ai).",
      "**Who it's for:** people with a 16GB laptop who want a capable reasoning model.",
      "**Limits:** text only, and no update since 2025 beyond safety spin-offs.",
    ] },

    { h3: "9. NVIDIA Nemotron 3.5: best for NVIDIA hardware" },
    { p: "[NVIDIA Nemotron](/tools/nvidia-nemotron) 3.5 arrived in October 2026. Nemotron-3.5-Super-VL (120B, 12B active, 1M context) reads text, images and video. Nemotron-3.5-Bolt packs a 74B model into under 24GB using 2-bit weights, so it fits a single consumer GPU." },
    { ul: [
      "**Who it's for:** teams building agents on NVIDIA GPUs.",
      "**Limits:** licensed under OpenMDW-1.1; fewer consumer apps support it than Qwen or Gemma.",
    ] },

    { h3: "10. MiniMax M3.1-Flash: best for mixed media input" },
    { p: "MiniMax released M3.1-Flash's weights on October 23, 2026: about 428B total and 23B active, a 1M context, and input in text, images and video." },
    { ul: [
      "**Where to try it:** [MiniMax Agent](/tools/minimax-agent), MiniMax's API, HuggingChat and OpenRouter.",
      "**Limits:** the MiniMax community license requires \"Built with MiniMax M3\"-style attribution for commercial use and written authorization above $20 million in annual revenue.",
    ] },

    { h3: "11. OLMo 3.1: best fully open model" },
    { p: "Ai2's OLMo 3.1 32B (Think and Instruct) is Apache 2.0 and comes with its training data, code and checkpoints. It isn't the strongest model here, but it is the one you can fully inspect and reproduce." },
    { ul: [
      "**Where to try it:** Ollama (olmo-3.1:32b, a 19GB download) and Hugging Face.",
      "**Who it's for:** researchers, educators and regulated teams that need to know what's inside.",
    ] },

    { h3: "Also worth a look" },
    { ul: [
      "**Tencent Hy4:** about 770B total, 49B active, 1M context; second on Artificial Analysis's open ranking, under the Tencent Hy License.",
      "**IBM Granite 4.2:** 3B, 8B and 30B under Apache 2.0, with a 128K native context on the 8B.",
      "**Microsoft Phi-4-reasoning-vision-15B:** a small MIT-licensed reasoning model that reads images.",
    ] },

    { h2: "What hardware do you need?" },
    { p: "At 4-bit quantization, a model needs roughly 0.6GB of memory per billion parameters for its weights, plus room for context. Google's Gemma 4 figures fit that rule. On a Mac, unified memory counts; on a PC, the model should fit in GPU VRAM to run fast." },
    { table: {
      head: ["Your memory", "Good models to run", "Example download"],
      rows: [
        ["8GB", "Gemma 4 E2B or E4B, Qwen 3.5 4B, Llama 3.2 3B", "gemma4:e2b, 4.6-7.5GB"],
        ["16GB", "gpt-oss-20b, Qwen 3.5 9B, Gemma 4 12B", "gpt-oss:20b, 14GB"],
        ["24-32GB", "Qwen3.8-27B, Gemma 4 26B or 31B, Muse Glimmer 30B, OLMo 3.1 32B", "gemma4:31b, 19-20GB"],
        ["64-128GB", "gpt-oss-120b, Qwen 3.5 122B, Mistral Small 4", "gpt-oss:120b, 65GB"],
        ["Server GPUs", "Kimi K3.1 Pro, DeepSeek V4, GLM-5.3, Mistral Large 4", "Use an API or cloud tag instead"],
      ],
    } },
    { p: "LM Studio recommends 16GB of RAM or more; 8GB Macs work with small models and short context. Our [Ollama tutorial](/blog/how-to-run-ai-locally-with-ollama) shows how to download and run any of these in a few commands." },

    { h2: "Where to try open models without a GPU" },
    { ul: [
      "**Official chat apps:** [Kimi](/tools/kimi), [DeepSeek](/tools/deepseek), [Qwen Chat](/tools/qwen) and Mistral's [Vibe](/tools/le-chat) run their own models for free.",
      "**[HuggingChat](/tools/huggingchat):** Hugging Face's chat app for open models, with a router that picks a model for you.",
      "**[OpenRouter](/tools/openrouter):** one API key for nearly every open model across many hosting providers.",
      "**Ollama cloud:** run models like kimi-k3.1-pro or deepseek-v4.1-flash with the same commands as local ones; plans start with pay-as-you-go, and Pro is $20 a month.",
      "**[LM Studio](/tools/lm-studio) and [Jan](/tools/jan):** desktop apps with a model browser if you prefer clicking to the command line.",
    ] },

    { h2: "How to choose" },
    { ul: [
      "**Want the best quality and can use an API?** Kimi K3.1 Pro, then DeepSeek V4.1 Flash or GLM-5.3.",
      "**Need the cleanest license for a product?** Pick an Apache 2.0 or MIT model: DeepSeek V4.1 Flash, Qwen3.8-27B, Mistral Small 4, Gemma 4 or gpt-oss.",
      "**Running on a laptop?** Gemma 4 or Qwen 3.5 on 8GB, gpt-oss-20b on 16GB.",
      "**Have one 24-32GB GPU or a 32GB Mac?** Qwen3.8-27B or Muse Glimmer 30B.",
      "**Coding agent?** GLM-5.3 or DeepSeek V4; see our [best AI coding tools](/blog/best-ai-coding-tools).",
      "**Need to audit training data?** OLMo 3.1.",
    ] },
    { p: "To compare scores yourself, see our [Artificial Analysis alternatives](/blog/artificial-analysis-alternatives) guide to model leaderboards." },

    { h2: "How we picked" },
    { p: "We read the model card and license for each model on Hugging Face, the developers' announcements, Ollama's library pages, and the Artificial Analysis open-weights ranking and OpenRouter usage ranking, all checked on December 1, 2026. We did not benchmark models ourselves. We favored the newest release in each family, weighed published quality scores against license terms and the hardware needed, and left out details we couldn't confirm on an official page." },

    { h2: "FAQ" },
    { h3: "What is the best open source AI model right now?" },
    { p: "Kimi K3.1 Pro is the best open-weight model in December 2026, with the top open-weights score on Artificial Analysis. DeepSeek V4.1 Flash is the best choice if you need an MIT license." },
    { h3: "What is the best open source LLM to run locally?" },
    { p: "Qwen3.8-27B is the best for a 24-32GB GPU or Mac, gpt-oss-20b for 16GB, and Gemma 4 E4B for 8GB laptops. All run in Ollama or LM Studio." },
    { h3: "Is DeepSeek V4 open source?" },
    { p: "Yes, DeepSeek V4 and V4.1 weights are on Hugging Face under the MIT license. They are too large for a home PC, so most people use them through an API or DeepSeek's app." },
    { h3: "Is Qwen4 open source?" },
    { p: "Not yet. Qwen4-Max, released in November 2026, is API-only. Alibaba says smaller Qwen4 models will be open; the latest open Qwen models are Qwen3.8." },
    { h3: "Is Llama still open source?" },
    { p: "Meta hasn't released a new Llama since Llama 4 in April 2025. Its newer open models are Muse Spark Open and Muse Glimmer 30B, the latter under Apache 2.0." },
    { h3: "Can I use open-weight models commercially?" },
    { p: "Usually yes. Apache 2.0 and MIT models can be used freely; custom licenses such as Kimi's, Qwen3.8's flagship and MiniMax's add attribution or revenue thresholds that only affect very large companies." },
    { h3: "How much RAM do I need to run an LLM locally?" },
    { p: "About 8GB for a 2-4B model, 16GB for a 20B model like gpt-oss-20b, and 24-32GB for 27-31B models, at 4-bit quantization. Leave extra memory for long context." },

    { h2: "Bottom line" },
    { p: "Open-weight models are now close enough to closed ones that the choice comes down to license and hardware. Use Kimi K3.1 Pro or DeepSeek V4.1 Flash through an API for the best quality, Qwen3.8-27B or Muse Glimmer 30B if you have one strong GPU, and Gemma 4 or gpt-oss-20b on a laptop." },

    { hr: true },
    { p: "Browse more models and assistants in the [AI chat category](/categories/chat) and developer tools in the [AI code category](/categories/code). Built an open-model tool we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
