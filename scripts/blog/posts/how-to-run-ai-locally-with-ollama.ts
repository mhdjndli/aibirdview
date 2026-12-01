// Sources checked 2026-12-01 (official docs unless noted):
// - https://ollama.com/download/linux : Linux install "curl -fsSL https://ollama.com/install.sh | sh"
// - https://ollama.com/download/mac and https://docs.ollama.com/macos : Ollama.dmg, drag to Applications; macOS Sonoma (14) or newer; Apple silicon uses CPU and GPU, Intel Macs CPU only
// - https://docs.ollama.com/windows : OllamaSetup.exe, no admin rights needed; PowerShell "irm https://ollama.com/install.ps1 | iex"; Windows 10 22H2 or newer
// - https://docs.ollama.com/gpu : NVIDIA compute capability 5.0+ (driver 550+), AMD via ROCm v7, Vulkan on by default when installed, Apple Metal
// - https://ollama.com/blog/new-app : desktop app with chat window for macOS and Windows (July 30, 2025), file and image drop, context length setting
// - https://docs.ollama.com/cli : run, pull, rm, ls, ps, stop, serve, create -f Modelfile, signin, signout, launch; "ollama launch" sets up OpenCode, Claude Code, Codex, VS Code, Droid
// - https://docs.ollama.com/quickstart : example "ollama run gemma4:e2b", /bye to exit
// - https://docs.ollama.com/faq : listens on 127.0.0.1:11434; OLLAMA_HOST to expose; model folders per OS; OLLAMA_MODELS; models stay loaded 5 minutes; local prompts not seen by Ollama; OLLAMA_NO_CLOUD=1 disables cloud
// - https://docs.ollama.com/api/introduction : native API at /api, OpenAI-compatible at /v1, Anthropic-compatible; cloud at https://ollama.com/api with an API key
// - https://docs.ollama.com/api/chat : /api/chat example with gemma4 and "why is the sky blue"
// - https://docs.ollama.com/api/openai-compatibility : /v1/chat/completions curl example with gpt-oss:20b
// - https://docs.ollama.com/context-length.md : default context 4k under 24GiB VRAM, 32k at 24-48GiB, 256k at 48GiB+; OLLAMA_CONTEXT_LENGTH; 64000+ recommended for agents and coding; check with ollama ps
// - https://ollama.com/library and tag pages : gemma4 e2b 4.6-7.5GB, e4b 6.6-9.5GB, 12b 7.7-8GB, 26b 16-19GB, 31b 19-20GB; qwen3.5 4b 3.3-4GB, 9b 6.6GB, 27b 17-20GB; gpt-oss:20b 14GB "as little as 16GB of memory", gpt-oss:120b 65GB; llama3.2:3b 2GB; deepseek-r1:14b 9GB
// - https://docs.ollama.com/cloud and https://ollama.com/pricing : cloud models need an account (ollama signin, then e.g. gemma4:cloud); Pay as you go $0 per token; Pro $20/mo or $200/yr with $60 of usage credits; Max $100/mo with $300; Team $500/mo; "Prompt or response data is never logged or trained on"; local use always unlimited
// - https://docs.openwebui.com/getting-started/quick-start/ : Docker command with port 3000:8080 and host.docker.internal; pip install open-webui (Python 3.11 or 3.12) then open-webui serve on port 8080; first account becomes admin
// - https://docs.openwebui.com/license/ : branding-protection clause since v0.6.6
// - https://lmstudio.ai/blog/free-for-work and https://lmstudio.ai/pricing : free for home and work; paid Bionic+ $20/mo, Pro $100/mo for hosted models; MLX on Apple silicon; lms CLI and local server
// - https://github.com/janhq/jan : Jan is Apache 2.0, OpenAI-compatible server on localhost:1337, MCP support
// - https://msty.ai/pricing : Msty Studio free; Aurum $149/user/yr or $349 lifetime
// Left out (could not verify): Ollama's current version number and year, per-token cloud rates, Linux desktop app, Msty free commercial-use terms.
import type { Post } from "../types";

const post: Post = {
  slug: "how-to-run-ai-locally-with-ollama",
  title: "How to Run AI Locally with Ollama: A Step-by-Step Tutorial for Mac, Windows and Linux (2026)",
  excerpt:
    "A plain-English Ollama tutorial: install it on Mac, Windows or Linux, pick a model that fits your RAM, chat in the terminal or app, call the local API, add Open WebUI, and know when Ollama's cloud models or LM Studio make more sense.",
  seoTitle: "How to Run an LLM Locally with Ollama (2026): 8 Easy Steps",
  seoDescription:
    "How to run an LLM locally with Ollama: install on Mac, Windows or Linux, pick a model for your RAM, use the API and Open WebUI. Commands checked December 2026.",
  metaKeywords:
    "how to run llm locally, ollama tutorial, what is ollama, how to use ollama, run ai locally, run llm locally, ollama install, ollama windows, ollama mac, ollama models, ollama api, ollama open webui, local llm, best model for ollama, ollama vs lm studio, ollama cloud pricing",
  categories: ["guides"],
  body: [
    { p: "**To run an LLM locally, install Ollama from ollama.com, open a terminal and type \"ollama run gemma4:e2b\". Ollama downloads the model and starts a chat on your own computer, with no account, no fees and nothing sent to the cloud.** A laptop with 8GB of RAM can run small models; 16GB runs gpt-oss-20b; 32GB runs 27-31B models that handle coding help and long documents." },
    { p: "**What is Ollama?** [Ollama](/tools/ollama) is a free app that downloads open-weight AI models and runs them on your Mac, Windows or Linux machine. It has a command line, a desktop chat app, and a local API that other apps can call. Every command here comes from Ollama's and Open WebUI's official docs, checked on December 1, 2026; we did not benchmark speeds." },
    { logos: ["ollama", "open-webui", "lm-studio", "jan", "msty"] },

    { h2: "What you need" },
    { ul: [
      "**A Mac** on macOS Sonoma (14) or newer. Apple silicon (M-series) uses the GPU; Intel Macs run on the CPU only, which is slow.",
      "**Or a Windows PC** on Windows 10 22H2 or newer. An NVIDIA GPU (driver 550 or newer) or a recent AMD Radeon card speeds things up a lot.",
      "**Or Linux** with an NVIDIA, AMD or Vulkan-capable GPU, or just a CPU.",
      "**Memory:** 8GB minimum, 16GB recommended, 32GB for mid-size models. On a PC, GPU VRAM matters most; on a Mac, total unified memory does.",
      "**Disk space:** 2-20GB per model.",
    ] },

    { h2: "Step-by-step: run your first local model" },
    { h3: "Step 1: Install Ollama" },
    { ul: [
      "**Mac:** download Ollama.dmg from ollama.com/download/mac and drag it into Applications. Open it once so it starts in the background.",
      "**Windows:** download and run OllamaSetup.exe from ollama.com/download. It doesn't need admin rights. PowerShell fans can run: irm https://ollama.com/install.ps1 | iex",
      "**Linux:** run this one line: curl -fsSL https://ollama.com/install.sh | sh",
    ] },
    { p: "On Mac and Windows you also get the Ollama desktop app, a chat window where you pick a model from a menu, drop in PDFs or images, and change settings without the terminal." },

    { h3: "Step 2: Run your first model" },
    { p: "Open Terminal (Mac), PowerShell (Windows) or a shell (Linux) and type:" },
    { quote: "ollama run gemma4:e2b" },
    { p: "Ollama downloads Google's Gemma 4 E2B (a few GB) and opens a chat prompt. Type a question and press Enter. Type /bye to exit. The model stays loaded for 5 minutes after your last message, then frees the memory." },

    { h3: "Step 3: Pick a model that fits your RAM" },
    { p: "The model's download size is a good guide to the memory it needs; leave a few GB spare for the operating system and context. These are current tags in Ollama's library:" },
    { table: {
      head: ["Your RAM or VRAM", "Try this", "Download", "Good for"],
      rows: [
        ["8GB", "gemma4:e2b, qwen3.5:4b, llama3.2:3b", "2-7.5GB", "Summaries, rewriting, simple Q&A"],
        ["16GB", "gpt-oss:20b, qwen3.5:9b, gemma4:12b", "6.6-14GB", "Reasoning, writing, light coding"],
        ["24-32GB", "qwen3.5:27b, gemma4:26b, gemma4:31b", "16-20GB", "Coding help, long documents, images"],
        ["64GB+", "gpt-oss:120b", "65GB", "Near-frontier answers at home"],
      ],
    } },
    { p: "OpenAI says gpt-oss-20b runs in as little as 16GB of memory. If replies crawl at a word per second, the model is spilling out of GPU memory: drop to a smaller size. Our [best open source AI models](/blog/best-open-source-ai-models) guide explains which models are strongest and how their licenses differ." },

    { h3: "Step 4: Learn the five commands you'll use" },
    { ul: [
      "**ollama pull qwen3.5:9b** downloads a model without starting a chat.",
      "**ollama ls** lists the models you've downloaded.",
      "**ollama ps** shows what's loaded right now, how much memory it uses, and its context length.",
      "**ollama stop gemma4:e2b** unloads a model to free memory.",
      "**ollama rm gemma4:e2b** deletes a model from disk.",
    ] },
    { p: "Models are stored in ~/.ollama/models on Mac, C:\\Users\\<you>\\.ollama\\models on Windows and /usr/share/ollama/.ollama/models on Linux. Set the OLLAMA_MODELS environment variable to move them to another drive." },

    { h3: "Step 5: Raise the context length for long documents" },
    { p: "Context length is how much text the model can consider at once. Ollama sets it by your GPU memory: 4K tokens under 24GB of VRAM, 32K at 24-48GB, and 256K above that. 4K is only a few pages, so for long files or coding, raise it." },
    { ul: [
      "**In the app:** drag the context length slider in Settings.",
      "**In the terminal:** start the server with OLLAMA_CONTEXT_LENGTH=64000 ollama serve. Ollama recommends at least 64,000 tokens for agents and coding tools.",
      "**Check it:** run ollama ps and read the CONTEXT column.",
    ] },
    { p: "More context uses more memory, so a model that fit at 4K may slow down at 64K." },

    { h3: "Step 6: Call the local API" },
    { p: "Ollama runs a server at http://localhost:11434 that any app or script on your computer can use. Its native chat endpoint is /api/chat:" },
    { quote: "curl http://localhost:11434/api/chat -d '{\"model\": \"gemma4\", \"messages\": [{\"role\": \"user\", \"content\": \"why is the sky blue\"}]}'" },
    { p: "It also speaks the OpenAI format at http://localhost:11434/v1, so most tools built for OpenAI work by changing the base URL. Ollama's docs give this example:" },
    { quote: "curl -X POST http://localhost:11434/v1/chat/completions -H \"Content-Type: application/json\" -d '{\"model\": \"gpt-oss:20b\", \"messages\": [{\"role\": \"user\", \"content\": \"Say this is a test\"}]}'" },
    { p: "There's an Anthropic-compatible endpoint too, which lets Claude Code use local models. The new **ollama launch** command sets up coding tools such as OpenCode, Claude Code, Codex and VS Code against an Ollama model in one step. See [how to use Claude Code](/blog/how-to-use-claude-code) for the tool itself." },

    { h3: "Step 7: Add a ChatGPT-style interface with Open WebUI" },
    { p: "The Ollama app covers basic chat. For multiple users, document chat, saved prompts and a browser interface, add [Open WebUI](/tools/open-webui). With Docker installed and Ollama running, the docs' command is:" },
    { quote: "docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data -e WEBUI_SECRET_KEY=your-secret-key --name open-webui --restart always ghcr.io/open-webui/open-webui:main" },
    { ol: [
      "Replace your-secret-key with a random string (openssl rand -hex 32 makes one).",
      "Open http://localhost:3000 in your browser.",
      "Create an account. The first account becomes the admin.",
      "Open WebUI finds Ollama automatically; pick a model at the top of the chat.",
    ] },
    { p: "No Docker? Run python -m pip install open-webui and then open-webui serve, using Python 3.11 or 3.12, and open http://localhost:8080. Note that since version 0.6.6 Open WebUI's license restricts removing its branding for deployments above 50 users unless you buy an enterprise license." },

    { h3: "Step 8 (optional): Use Ollama's cloud models for bigger jobs" },
    { p: "Some open models, such as Kimi K3.1 Pro and DeepSeek V4.1 Flash, are far too big for a PC. Ollama can run them on its servers with the same commands. Run ollama signin, then a cloud tag such as ollama run gemma4:cloud. Nothing downloads." },
    { table: {
      head: ["Ollama plan", "Price", "Includes"],
      rows: [
        ["Local use", "Free", "Unlimited, on your own hardware"],
        ["Pay as you go", "$0 a month", "Pay per token, 3 concurrent requests"],
        ["Pro", "$20/mo or $200/yr", "$60 of cloud usage a month, larger models"],
        ["Max", "$100/mo", "$300 of usage a month, 10 concurrent requests"],
        ["Team", "$500/mo (early access)", "$1,000 of shared usage a month"],
      ],
    } },
    { p: "Ollama says cloud prompts and responses are never logged or trained on, and it runs a zero data retention policy. Still, cloud means your text leaves your machine. To block cloud models entirely, set OLLAMA_NO_CLOUD=1." },

    { h2: "Common mistakes" },
    { ul: [
      "**Picking a model bigger than your memory.** It will run, but painfully slowly. Start small and size up.",
      "**Leaving context at 4K and wondering why it forgets.** Long PDFs and code need 32K-64K.",
      "**Exposing Ollama to your network by accident.** It listens only on 127.0.0.1 by default. Setting OLLAMA_HOST=0.0.0.0 lets other devices on your network reach it with no password, so only do that on a trusted network.",
      "**Expecting ChatGPT quality from a 3B model.** Small models are for drafting, summaries and private notes, not hard reasoning.",
      "**Using a cloud tag and thinking it's local.** Anything ending in :cloud runs on Ollama's servers.",
      "**Forgetting the license.** Most models are Apache 2.0 or MIT, but some have custom terms for commercial use.",
    ] },

    { h2: "Ollama vs LM Studio, Jan and Msty" },
    { table: {
      head: ["Tool", "Best for", "Price", "Standout"],
      rows: [
        ["[Ollama](/tools/ollama)", "Developers and scripts", "Free locally; cloud from pay-as-you-go, Pro $20/mo", "Simple CLI, OpenAI- and Anthropic-compatible API"],
        ["[LM Studio](/tools/lm-studio)", "Point-and-click on Mac", "Free for home and work; hosted models from $20/mo", "MLX engine for Apple silicon, model browser"],
        ["[Jan](/tools/jan)", "Open-source desktop chat", "Free, Apache 2.0", "Local models plus cloud APIs, MCP support"],
        ["[Msty](/tools/msty)", "Power users comparing models", "Free; Aurum $149/yr or $349 lifetime", "Split chats and knowledge stacks"],
      ],
    } },
    { p: "Choose **Ollama** if you want a background service other apps can call. Choose **LM Studio** if you'd rather browse and download models in a polished app, especially on a Mac. Choose **Jan** for a fully open-source ChatGPT-style app, and **Msty** to compare local and online models side by side." },

    { h2: "FAQ" },
    { h3: "What is Ollama used for?" },
    { p: "Ollama is used to download and run open AI models such as Gemma 4, Qwen 3.5 and gpt-oss on your own computer. It gives you a chat in the terminal or app and a local API that apps and coding tools can use." },
    { h3: "Is Ollama free?" },
    { p: "Yes. Running models on your own hardware is free and unlimited. Only the optional cloud models cost money, from pay-as-you-go to Pro at $20 a month." },
    { h3: "Is Ollama private?" },
    { p: "Local models are private: Ollama says it doesn't see your prompts or data when you run locally. Cloud models send text to Ollama's servers, which it says are not logged or used for training." },
    { h3: "What is the best model to run in Ollama?" },
    { p: "gpt-oss:20b is the best all-rounder for 16GB of RAM, gemma4:e4b or qwen3.5:4b for 8GB, and qwen3.5:27b or gemma4:31b for 32GB. Pick the largest model that fits comfortably in your memory." },
    { h3: "Can Ollama run without a GPU?" },
    { p: "Yes, it runs on the CPU, but slowly. Small models (1-4B) are usable on a CPU; anything larger really wants a GPU or Apple silicon." },
    { h3: "Does Ollama work on Windows?" },
    { p: "Yes. Install OllamaSetup.exe on Windows 10 22H2 or newer. It supports NVIDIA and AMD GPUs and includes the desktop chat app." },
    { h3: "Is Ollama better than LM Studio?" },
    { p: "Neither is better overall. Ollama is better for developers, scripts and coding tools; LM Studio is easier for browsing models and adds Apple's MLX engine on Macs." },

    { h2: "Bottom line" },
    { p: "Running AI locally takes about ten minutes: install Ollama, run a model that fits your RAM, raise the context length for real work, and add Open WebUI if you want a full chat interface. Keep everything local for private data, and reach for Ollama's cloud tags only when you need a model your computer can't hold." },

    { hr: true },
    { p: "Browse more local and open-model apps in the [AI chat category](/categories/chat) and developer tools in the [AI code category](/categories/code). Built a local AI tool we missed? [Submit it for a listing](/submit)." },
  ],
};

export default post;
