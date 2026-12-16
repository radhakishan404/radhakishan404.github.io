const PUBLISHING_SITE = "https://radhakishan404.is-a.dev";
const siteAsset = (path) => `${PUBLISHING_SITE}${path}`;
const articleAsset = (name) => siteAsset(`/articles/${name}`);
const articleLink = (slug) => `${PUBLISHING_SITE}/articles/${slug}/`;

const ARTICLE_DATA = [
    {
        slug: "claude-desktop-apps",
        title: "Make Real Desktop Apps With Claude: 5 Prompts and the Install Steps",
        excerpt: "Describe an app, install it, and open it from your dock. The focus timer prompt from the reel, five more app prompts, and what to check before you click Allow.",
        category: "AI tools",
        date: "Dec 16, 2026",
        cover: "/articles/claude-desktop-apps/cover.png"
    },
    {
        slug: "secure-your-app",
        title: "10 Free Security Tools to Check Your App Before You Launch",
        excerpt: "Leaked keys, vulnerable packages, unsafe code and live-site checks for apps built with Claude Code or Cursor. Ten free open-source tools, what each does and the command to run.",
        category: "Security",
        date: "Nov 17, 2026",
        cover: "/articles/secure-your-app/cover.png"
    },
    {
        slug: "karpathy-rules",
        title: "Karpathy's 4 Rules for Claude Code in One CLAUDE.md",
        excerpt: "The 233K-star CLAUDE.md built from Andrej Karpathy's notes on how AI gets coding wrong. The four rules in plain English and the one-line install for Claude Code and Cursor.",
        category: "Claude Code",
        date: "Nov 16, 2026",
        cover: "/articles/karpathy-rules/cover.png"
    },
    {
        slug: "felix-prompt",
        title: "The Claude Prompt an Anthropic Engineer Uses Himself",
        excerpt: "Felix Rieseberg shared the prompt he uses to get deeper, expert-level work from Claude. The exact prompt, how to use it and a worked example.",
        category: "Prompts",
        date: "Oct 27, 2026",
        cover: "/articles/felix-prompt/cover.png"
    },
    {
        slug: "rea",
        title: "REA: Reverse Engineer Anything with Claude",
        excerpt: "The 256K-star repo that lets Claude Code and Codex trace how an app feature works, show the evidence, and help you build your own version. Setup, prompt and real case studies.",
        category: "AI agents",
        date: "Oct 15, 2026",
        cover: "/articles/rea/cover.png"
    },
    {
        slug: "claude-reels",
        title: "I don't write my Reels anymore. Claude does.",
        excerpt: "The free Claude setup behind my Reels: Claude watches any viral Reel, finds the pattern across ten, then writes my version and scores the hook. Two open-source skills and the exact prompts.",
        category: "Creator workflow",
        date: "Oct 10, 2026",
        cover: "/articles/claude-reels/cover.png"
    },
    {
        slug: "claude-loops",
        title: "Prompting is dead: how to run loops in Claude Code",
        excerpt: "Boris Cherny doesn't prompt Claude anymore, he runs loops. Three ways to set one up: /goal, Anthropic's Ralph Wiggum plugin, and /loop, with a finish-line template.",
        category: "Prompt engineering",
        date: "Oct 10, 2026",
        cover: "/articles/claude-loops/cover.png"
    },
    {
        slug: "cli-anything",
        title: "CLI-Anything: let Claude use any app on your computer",
        excerpt: "The 50K-star repo that turns Blender, GIMP, OBS, Zoom and 75 more apps into commands Claude Code can run. Install steps, a first task and the limits.",
        category: "AI agents",
        date: "Oct 10, 2026",
        cover: "/articles/cli-anything/cover.png"
    },
    {
        slug: "claude-clean",
        title: "Clean your Claude Code setup: 3 audit prompts",
        excerpt: "Claude Code's creator says to delete your CLAUDE.md, skills and hooks every six months. Back up first, then run three copyable prompts to find what to kill, merge, fix and add.",
        category: "Prompt engineering",
        date: "Oct 9, 2026",
        cover: "/articles/claude-clean/cover.png"
    },
    {
        slug: "identity-film-prompt",
        title: "The prompt behind my 4K identity film",
        excerpt: "The exact prompt I gave Claude to build my keynote-style intro film in Remotion, plus a fill-in template for your own 12 or 35 second identity film in 1:1, 16:9 and 9:16.",
        category: "Prompt engineering",
        date: "Oct 5, 2026",
        cover: "/articles/identity-film-prompt/cover.png"
    },
    {
        slug: "local-ai-tools",
        title: "10 AI tools you can run on your own computer",
        excerpt: "Free local alternatives to ChatGPT, ElevenLabs and Midjourney: Upscayl, Buzz, Handy, Chatterbox, ComfyUI, AnythingLLM, Open WebUI, Jan, LM Studio and Ollama, with install commands and RAM notes.",
        category: "AI tools",
        date: "Sep 28, 2026",
        cover: "/articles/local-ai-tools/cover.png"
    },
    {
        slug: "mcp-servers",
        title: "10 MCP servers for coding agents (Claude Code)",
        excerpt: "Official links and copyable Claude Code setup for filesystem, Serena, Context7, GitHub, Perplexity, Firecrawl, Chrome DevTools, Playwright, and Higgsfield MCP.",
        category: "Developer tools",
        date: "Sep 25, 2026",
        cover: "/articles/mcp-servers/cover.png"
    },
    {
        slug: "opus-canvas-prompts",
        title: "Opus 5.5 reel: links and prompts for every slide",
        excerpt: "Open Clearwater, the sakura valley, Small World, the riso window, and Plane of Focus, or copy the exact prompts for the launch film, black hole, AR glasses, and website explainer.",
        category: "Prompt engineering",
        date: "Sep 24, 2026",
        cover: "/articles/opus-canvas-prompts/cover.png"
    },
    {
        slug: "open-source-developer-tools",
        title: "10 open-source alternatives to paid developer tools",
        excerpt: "Official links and practical notes for evaluating alternatives to Postman, Sentry, Zapier, Vercel, Firebase, Datadog, and GitHub Copilot.",
        category: "Developer tools",
        date: "Sep 23, 2026",
        cover: "/articles/open-source-developer-tools/cover.png"
    },
    {
        slug: "free-ai-agent-courses",
        title: "10 free courses to start building AI agents",
        excerpt: "A practical learning path from AI basics to MCP, LangChain, LangGraph, and a certified Hugging Face agent project—with the official links in one place.",
        category: "Free resources",
        date: "Sep 22, 2026",
        cover: "/articles/free-ai-agent-courses/cover.svg"
    },
    {
        slug: "frontend-agent-skills",
        title: "10 GitHub agent skills every frontend developer should know",
        excerpt: "A practical shortlist for UI, React, Next.js, performance, accessibility, and animation—with repository links, real star counts, and when to use each.",
        category: "Developer tools",
        date: "Sep 11, 2026",
        cover: "/articles/frontend-agent-skills/cover.png"
    },
    {
        slug: "nvidia-nemotron-breakdown",
        title: "NVIDIA Nemotron 3: benchmarks and setup guide",
        excerpt: "How the MoE architecture works, how Nano, Super and Ultra compare, what the benchmarks mean, and how to run it locally or through NVIDIA's free API.",
        category: "AI models",
        date: "Aug 23, 2026",
        cover: articleAsset("nvidia-nemotron-breakdown-cover.svg")
    },
    {
        slug: "browser-use",
        title: "Browser Use: give your coding agent browser control",
        excerpt: "The official repository, exact setup prompt, Chrome connection steps, useful examples, and safety notes in one place.",
        category: "Developer tools",
        date: "Aug 6, 2026",
        cover: articleAsset("browser-use-control-guide.png")
    },
    {
        slug: "free-ai-coding-tools-zero-rupees",
        title: "10 AI coding tools you can start for zero rupees",
        excerpt: "Official links, setup steps, current free limits, and the catches worth knowing before you choose a tool.",
        category: "AI coding guide",
        date: "Jul 23, 2026",
        cover: articleAsset("free-ai-coding-tools-zero-rupees.png")
    },
    {
        slug: "garry-tan-gstack-claude-code-agents",
        title: "Garry Tan's gstack: Claude Code as an AI startup team",
        excerpt: "A practical breakdown of the agents, installation flow, and the smallest useful way to start.",
        category: "Developer tools",
        date: "Jul 7, 2026",
        cover: articleAsset("garry-tan-gstack-claude-code-agents.svg")
    },
    {
        slug: "claude-fable-5-master-guide",
        title: "Claude Fable 5 master guide",
        excerpt: "A beginner-friendly guide to effort, long runs, memory, subagents, boundaries, and reusable prompt templates.",
        category: "Prompt engineering",
        date: "Jul 2, 2026",
        cover: articleAsset("claude-fable-5-master-guide.svg")
    },
    {
        slug: "instagram-new-post-sizes-2026",
        title: "Instagram's new post sizes: what to upload now",
        excerpt: "A practical guide to grid previews, carousels, Reels, Stories, and safe zones for creator content.",
        category: "Creator workflow",
        date: "Jul 2, 2026",
        cover: articleAsset("instagram-post-sizes-2026-01.png")
    },
    {
        slug: "sakana-fugu-breakdown",
        title: "Sakana Fugu: full breakdown",
        excerpt: "A researched look at the multi-agent model, its orchestration approach, access, and practical limitations.",
        category: "AI models",
        date: "Jun 23, 2026",
        cover: articleAsset("sakana-fugu-breakdown.svg")
    },
    {
        slug: "claude-fable-5-breakdown",
        title: "Claude Fable 5: capabilities, access, and limits",
        excerpt: "Benchmarks, coding and vision capabilities, access, pricing, and the constraints that matter in real work.",
        category: "AI models",
        date: "Jun 10, 2026",
        cover: articleAsset("claude-fable-5-breakdown.png")
    },
    {
        slug: "ai-content-prompterrr",
        title: "AI Content Prompterrr",
        excerpt: "A copy-ready prompt system for generating developer and AI Instagram carousels with Claude or ChatGPT.",
        category: "Prompt system",
        date: "Apr 6, 2026",
        cover: siteAsset("/rk-images/walking-black-suit.png")
    },
    {
        slug: "vimax-agentic-video-generation",
        title: "ViMax agentic video generation guide",
        excerpt: "How the open-source system moves from one prompt to scripts, storyboards, camera direction, and consistent video.",
        category: "AI tools",
        date: "Jun 4, 2026",
        cover: articleAsset("vimax-agentic-video-generation.png")
    },
    {
        slug: "rk-codex-hallmark-prompts",
        title: "Hallmark prompt vault for image generation",
        excerpt: "A reusable collection of cinematic poster, product, brand, and creative image prompts.",
        category: "Prompt system",
        date: "Jun 3, 2026",
        cover: articleAsset("rk-codex-hallmark-prompts.png")
    },
    {
        slug: "career-ops-guide",
        title: "Career-Ops open-source job search system",
        excerpt: "A practical guide to evaluating roles, tailoring CVs, scanning job boards, and tracking a job-search pipeline.",
        category: "Open source",
        date: "May 8, 2026",
        cover: articleAsset("career-ops-guide.svg")
    },
    {
        slug: "ai-tools-hub",
        title: "AI tools hub for developers and creators",
        excerpt: "A curated directory of useful free, freemium, open-source, and paid tools across real workflows.",
        category: "Developer resources",
        date: "May 8, 2026",
        cover: articleAsset("ai-tools-hub.svg")
    },
    {
        slug: "100-claude-code-prompts",
        title: "100+ Claude prompts for real development work",
        excerpt: "Copy-ready prompts for debugging, architecture, review, documentation, release work, and daily engineering.",
        category: "Prompt library",
        date: "Apr 2026",
        cover: articleAsset("100-claude-code-prompts.png")
    },
    {
        slug: "100-image-prompts",
        title: "Image prompts for Indian brands and products",
        excerpt: "Copy-ready directions for cinematic posters, menus, product visuals, and social content.",
        category: "Prompt system",
        date: "Apr 23, 2026",
        cover: articleAsset("100-image-prompts.png")
    },
    {
        slug: "caveman-mode-guide",
        title: "Caveman Mode: 75% fewer tokens",
        excerpt: "A no-fluff prompting style that cuts token usage while keeping the output useful.",
        category: "Prompt workflow",
        date: "Apr 14, 2026",
        cover: articleAsset("caveman-mode-guide.png")
    },
    {
        slug: "hermes-agent-guide",
        title: "Hermes Agent complete guide",
        excerpt: "What Hermes Agent is, why it matters, and how to use it for fast, reliable agent workflows.",
        category: "AI agents",
        date: "Apr 13, 2026",
        cover: null
    },
    {
        slug: "bonsai-free-models-guide",
        title: "Free AI models in five minutes with Bonsai",
        excerpt: "Route Claude Code or Codex through Bonsai and start using free frontier AI models.",
        category: "Developer tools",
        date: "Apr 13, 2026",
        cover: articleAsset("bonsai-free-models-guide.png")
    },
    {
        slug: "superpowers-deepdive",
        title: "obra/superpowers deep dive",
        excerpt: "A close look at the open-source agent workflow, its useful conventions, and where it fits into development.",
        category: "Developer tools",
        date: "Apr 2026",
        cover: articleAsset("superpowers-deepdive.png")
    },
    {
        slug: "gemma-complete-guide",
        title: "Google Gemma complete guide",
        excerpt: "A practical introduction to the model family, local usage, common tooling, and deployment choices.",
        category: "AI models",
        date: "Apr 2026",
        cover: articleAsset("gemma-complete-guide.png")
    },
    {
        slug: "free-courses-real-skills-zero-rupees",
        title: "Free courses, real skills, zero rupees",
        excerpt: "A focused learning library for developers and AI learners who want useful skills without wasting time.",
        category: "Free resources",
        date: "Apr 8, 2026",
        cover: articleAsset("free-courses-real-skills-zero-rupees.png")
    },
    {
        slug: "free-domain-guide",
        title: "Free domain guide for developers",
        excerpt: "Domain options for portfolios, side projects, documentation, demos, and personal brands.",
        category: "Free resources",
        date: "Apr 11, 2026",
        cover: articleAsset("free-domain-guide.png")
    },
    {
        slug: "10-coding-projects-you-can-add-to-your-resume",
        title: "10 coding projects you can add to your resume",
        excerpt: "Practical project directions that demonstrate more engineering judgment than another basic to-do app.",
        category: "Career growth",
        date: "Apr 6, 2026",
        cover: articleAsset("10-coding-projects-you-can-add-to-your-resume.png")
    },
    {
        slug: "claude-carousel-generator",
        title: "Claude carousel generator",
        excerpt: "A clean workflow for creating developer Instagram carousel ideas and layouts, from hook to slide sequence.",
        category: "Creator workflow",
        date: "Apr 6, 2026",
        cover: siteAsset("/rk-images/leaning-smile-black-suit.png")
    },
    {
        slug: "open-source-content-formats-for-dev-creators",
        title: "Open-source content formats that get attention",
        excerpt: "A better way to showcase open-source tools without making every post feel like a product advertisement.",
        category: "Creator workflow",
        date: "Apr 6, 2026",
        cover: siteAsset("/rk-images/mirror-selfie-black-suit.png")
    },
    {
        slug: "javascript-interview-series-plan",
        title: "JavaScript interview series plan for tech content",
        excerpt: "A repeatable format for turning JavaScript interview preparation into short-form or carousel content.",
        category: "Interview content",
        date: "Apr 6, 2026",
        cover: siteAsset("/rk-images/black-suit-looking-down.png")
    },
    {
        slug: "from-repo-to-reader",
        title: "From repo to reader",
        excerpt: "A simple workflow for turning repository-backed Markdown into structured, publishable technical writing.",
        category: "Developer workflow",
        date: "Apr 1, 2026",
        cover: articleAsset("from-repo-to-reader.png")
    },
    {
        slug: "odysseus-setup-guide",
        title: "Odysseus complete setup guide",
        excerpt: "Install and understand PewDiePie's open-source AI workspace, from the first command to a working local setup.",
        category: "Developer tools",
        date: "",
        cover: null
    }
];

const TOPIC_BY_CATEGORY = {
    "AI coding guide": "AI and models",
    "AI models": "AI and models",
    "AI tools": "AI and models",
    "AI agents": "AI and models",
    "Developer tools": "Developer tools",
    "Developer resources": "Developer tools",
    "Developer workflow": "Developer tools",
    "Open source": "Developer tools",
    "Prompt engineering": "Prompts and creation",
    "Prompt system": "Prompts and creation",
    "Prompt workflow": "Prompts and creation",
    "Prompt library": "Prompts and creation",
    "Creator workflow": "Prompts and creation",
    "Interview content": "Learning and career",
    "Free resources": "Learning and career",
    "Career growth": "Learning and career"
};

export const ARTICLES = ARTICLE_DATA.map((article) => ({
    ...article,
    href: articleLink(article.slug),
    topic: TOPIC_BY_CATEGORY[article.category] || "Other"
}));

export const ARTICLE_TOPICS = [
    "All",
    "AI and models",
    "Developer tools",
    "Prompts and creation",
    "Learning and career"
];
