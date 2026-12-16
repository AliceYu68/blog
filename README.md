# Vectoree Blog

The formatted essays are at https://blog.vectoree.ai. Start the product at https://vectoree.ai. Docs: https://docs.vectoree.ai.

Start with the job in front of you. The full catalog is below.

## Start here

Five picks, grouped by the job. The full catalog is below.

### Why agents break after the demo

State drift, a tool that fails without a sound, a rate limit, or a model that leaves on a date.

- [Don't Treat an MCP Gateway as a Security Boundary by Default](https://blog.vectoree.ai/posts/dont-treat-an-mcp-gateway-as-a-security-boundary/) — Read the running version, require a bearer token on any published port, and check the process that starts before the first tool call.
- [Your Default Model Has a Shutdown Date](https://blog.vectoree.ai/posts/your-default-model-has-a-shutdown-date/) — Image models, GPT-5, and o3 leave the API on published dates. Same class of break: [the real cost of switching models](https://blog.vectoree.ai/posts/the-real-cost-of-switching-models/) (context, prompts, and evals stay put) and [Claude Ship](https://blog.vectoree.ai/posts/claude-ship-keep-approval-off-the-default-path/) (merge approval stays off the default path).

### Route models by task complexity

Cheap where the job is clear. Stronger where a miss is the product.

- [Flagship Models Are a Tax: Sol Is Enough for Most Agent Steps](https://blog.vectoree.ai/posts/flagship-models-are-a-tax/) — On OpenAI's published card, GPT-6.2 Astra is four times GPT-6.2 Sol. Escalate to the flagship.
- [Which Model Gets Which Step](https://blog.vectoree.ai/posts/which-model-gets-which-step/) — Triage on a cheap default, everyday work on Sonnet or Sol, hard judgment on Opus or Astra, and `vectoree/auto` until you measure.

### One backend for models, auth, database, and deploy

One project key for the gateway and the rest of the project.

- [Call Models Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/) — Point an OpenAI SDK at `https://vectoree.ai/api/v1` with one project key and `vectoree/auto`. Mint that key with [the CLI](https://blog.vectoree.ai/posts/vectoree-cli-project-key-workflow/) (`whoami`, then `ai chat "ping"`). Score the contract before you trust it: [How to Evaluate an LLM Gateway](https://blog.vectoree.ai/posts/how-to-evaluate-an-llm-gateway/). [Vectoree vs OpenRouter](https://blog.vectoree.ai/posts/vectoree-vs-openrouter/) is when a router is enough.

## Copyable assets

Snippets in [examples/](examples/README.md). Placeholders only. Each file names the essay it follows.

- [Python](examples/gateway/openai_client.py) and [TypeScript](examples/gateway/openai_client.ts) clients — `base_url` `https://vectoree.ai/api/v1`, placeholder `sk-ve-v1-…`, model `vectoree/auto`.
- [Routing card](examples/routing/model-routing-card.yaml) — triage, everyday, hard, and auto.
- [MCP gateway checklist](examples/ops/mcp-gateway-checklist.md) — version pin, no public port without a bearer, startup process check.
- [CLI smoke](examples/cli/smoke.sh) — prints `whoami` and `ai chat "ping"`. `--run` executes them. No key in the file.
- [LLM gateway scorecard](reference/llm-gateway-scorecard.md) — the checklist from the evaluation essay.

## Challenge

Challenges and the situations agents are asked to handle.

- [Fugu Max v2 Re-routes Mid-Response. Who Decides Your Agent's Next Model?](https://blog.vectoree.ai/posts/fugu-max-v2-reroutes-mid-response-who-decides-your-agents-next-model/) — Fugu Max v2 schedules each step and can re-route mid-response, and the worker model stays hidden. Name the slug, limit it with the allowlist, and read the model on the bill.
- [GPT-6.3 Astra Costs the Same as GPT-6.2 Astra. Decide Which Steps Earn the Upgrade Before It Reaches Your Route](https://blog.vectoree.ai/posts/gpt-6-3-astra-costs-the-same-decide-which-steps-earn-the-upgrade/) — OpenAI kept the API token prices and dropped Pro and Ultrafast. On 15 December 2026 the public Vectoree plaza has no gpt-6.3 row. Record the route you already pay for.
- [Your Team's Coding Agent Is Signed In With Someone's Personal Ultra Plan](https://blog.vectoree.ai/posts/your-teams-coding-agent-is-signed-in-with-someones-personal-ultra-plan/) — Google's 30-day trial lets a personal Google AI Ultra plan run Gemini 4 inside seven coding agents until 9 January 2027. Google's own guide sends work and commercial code to a paid API key.
- [Muse Ember 1.1 Ran the Port Alone. That Does Not Retire the Planner](https://blog.vectoree.ai/posts/muse-ember-1-1-ran-the-port-alone/) — One Muse Ember 1.1 agent ported 16 lexers for $0.24 at list price, against $5.78 when Muse Wonder planned and 41 Ember 1.0 workers ported in parallel. Drop the planner on steps that already have a checker.
- [Interoperable Context Moves Your Files, Not Your Agent](https://blog.vectoree.ai/posts/interoperable-context-moves-your-files-not-your-agent/) — The 7 December 2026 letter pledges shared formats for knowledge bases, skills, and documents. Chat history can stay private. A new coding agent still has to load the files.
- [Don't Treat an MCP Gateway as a Security Boundary by Default](https://blog.vectoree.ai/posts/dont-treat-an-mcp-gateway-as-a-security-boundary/) — NVD published two critical Docker MCP Gateway records on 2 December 2026. Check the running version, the startup process, and whether a published port requires a bearer token.
- [Don't Treat Gemini 4 Live's 0.39-Second Greeting as a Finished Ticket](https://blog.vectoree.ai/posts/gemini-4-live-greeting-is-not-the-ticket/) — Google's 2 December 2026 launch cuts Time to First Audio to 0.39 seconds and raises Tau Voice v2 to 79.6%. Keep the live model on the conversation, and send the tool work elsewhere.
- [Your Default Model Has a Shutdown Date](https://blog.vectoree.ai/posts/your-default-model-has-a-shutdown-date/) — On 1 December 2026, several OpenAI image models leave the API. GPT-5 and o3 follow on the 11th. GPT-5.6 Sol and Terra leave Chat, Work, and Codex on the 23rd. The API copies of 5.6 have no listed date.
- [Don't Put GPT-6.2 Cyber on the Default Route Until It Has a Rate Card](https://blog.vectoree.ai/posts/dont-put-gpt-6-2-cyber-on-the-default-route/) — OpenAI announced GPT-6.2 Cyber on 1 December 2026 with no API id and no list price. Keep it off the default agent path until a card and a Daybreak seat exist.
- [Claude Ship: Keep Merge Approval Off the Default Path](https://blog.vectoree.ai/posts/claude-ship-keep-approval-off-the-default-path/) — Claude Ship can review pull requests, fix failing checks, and approve when your policy allows it. Keep that approval off the default path.
- [Skills over MCP: Pin the Playbook Before the Server Updates It](https://blog.vectoree.ai/posts/skills-over-mcp-pin-the-playbook/) — On November 24, MCP servers began shipping skills that update with the server, and Google set a February 1, 2027 date for Workspace agents. Review the playbook like production code.
- [Flagship Models Are a Tax: Sol Is Enough for Most Agent Steps](https://blog.vectoree.ai/posts/flagship-models-are-a-tax/) — GPT-6.2 Astra is four times GPT-6.2 Sol on OpenAI's published card. Price one hypothetical agent ticket, then make the flagship an escalation instead of the default.
- [Inkling 2 Mini: Audit Your Tools Before Calling Your Agent Private](https://blog.vectoree.ai/posts/inkling-2-mini-local-agent-privacy/) — Inkling 2 Mini can code offline on a laptop. Before you call your own agent private, audit remote tools, telemetry, and cloud fallbacks.
- [Don't Hand the Whole Agent to Ergo Just Because the Weights Are Open](https://blog.vectoree.ai/posts/dont-hand-the-whole-agent-to-ergo/) — Ergo-1.0 posts 74.2 on DeepSWE and 21.3 on Terminal-Bench Science. Keep the open-weights model on the steps those scores support, and escalate the rest.
- [The Real Cost of Switching Models in Production](https://blog.vectoree.ai/posts/the-real-cost-of-switching-models/) — Changing the model string in a coding agent looks like a one-line edit. Context, prompts, evals, and on-call load do not move with the slug.
- [Why We Stopped Wiring Providers One by One](https://blog.vectoree.ai/posts/why-we-stopped-wiring-providers-one-by-one/) — Five SDK clients, five env keys, five billing portals — and one agent that still could not switch models mid-run. What broke when we wired each provider by hand, and why a single gateway fixed the real problem.
- [Jev AI Use Cases: 10 Ways Fast Decision Models Are Changing AI Agents](https://blog.vectoree.ai/posts/jev-ai-use-cases-ai-agents/) — Explore 10 practical Jev AI use cases, from 7-second flight searches and real-time browser agents to ad analysis, context filtering, and multi-model AI agents.
- [AI Agents vs AI Assistants: What's the Difference?](https://blog.vectoree.ai/posts/ai-agents-vs-ai-assistants/) — AI agents and AI assistants are often used interchangeably, but they are built for different jobs. Learn the key differences between AI agents and AI assistants, how agentic AI works, and why infrastructure matters.

## Evaluate

Selection and integration notes for models and APIs.

- [How to Evaluate an LLM Gateway](https://blog.vectoree.ai/posts/how-to-evaluate-an-llm-gateway/) — A scorecard for an LLM gateway — unified API, routing, observability, and cost controls — set against the provider stack you would keep if you walked away.
- [Which Model Gets Which Step](https://blog.vectoree.ai/posts/which-model-gets-which-step/) — A practical routing card for agent builders: triage on a cheap default, everyday coding on Sonnet or Sol, hard judgment on Opus or Astra, and vectoree/auto when you do not want to pick yet.
- [Vectoree vs InsForge: Agent-Native Backend or AI-Native Backend?](https://blog.vectoree.ai/posts/vectoree-vs-insforge/) — Vectoree and InsForge both target coding agents. Compare the operator, the model credential, and which primitives are actually live: gateway, auth, Postgres, storage, functions, and deploy.
- [Vectoree vs OpenRouter: When a Model Gateway Is Enough](https://blog.vectoree.ai/posts/vectoree-vs-openrouter/) — OpenRouter is a multi-model router with failover, logs, and spend controls. Vectoree is an agent backend whose gateway shares one project key with auth, Postgres, storage, and tools.
- [Vectoree vs Supabase: Postgres Backend or Agent Backend?](https://blog.vectoree.ai/posts/vectoree-vs-supabase/) — Supabase is a strong human-operated Postgres backend. Vectoree puts a model gateway, auth, database, and storage on one project key a coding agent can link and use.
- [Gemini 4 Argon: The New Frontier for Long-Horizon AI Agents](https://blog.vectoree.ai/posts/gemini-4-argon-long-horizon-ai-agents/) — Explore Gemini 4 Argon, Google's frontier model for long-horizon AI agents with 1 million token output capacity and advanced coding capabilities. Learn how developers can build next-generation AI applications with multi-model infrastructure from vectoree.ai.
- [Claude Opus 5.5: What Developers Need to Know About Anthropic's New AI Model](https://blog.vectoree.ai/posts/claude-opus-5-5-what-developers-need-to-know/) — Claude Opus 5.5 brings stronger agentic coding, a 1 million token context window, and lower typical workload costs. Learn what the new model means for AI developers and agents.
- [Claude Sonnet 5.5: Faster Everyday Work at Sonnet 5's Price](https://blog.vectoree.ai/posts/claude-sonnet-5-5-ai-agents/) — Anthropic's Sonnet 5.5 keeps the same published rates as Sonnet 5 ($2 / MTok in, $10 / MTok out), runs faster, and uses fewer tokens on scoped tasks. Call it through the Vectoree Model Gateway once the catalog lists the slug.
- [GPT-6 Sol and Luna: OpenAI's New AI Models Deliver More for Less](https://blog.vectoree.ai/posts/gpt-6-sol-and-luna-more-for-less/) — GPT-6 Sol and Luna bring stronger coding and agentic capabilities at significantly lower API costs. Learn what OpenAI's new models mean for developers, AI agents, and high-volume workloads.
- [GPT-6.1 Sol for AI Agents: Near-Astra Performance at a Lower](https://blog.vectoree.ai/posts/gpt-6-1-sol-ai-agents/) — GPT-6.1 Sol is $2 / MTok in and $10 / MTok out, with near-Astra results on coding, documents, and multi-step work. Run it beside Astra and Luna on one Vectoree project key.
- [Jev AI Model: Building the Future of Multi-Model AI Agents](https://blog.vectoree.ai/posts/jev-ai-model-future-of-ai-agents/) — Explore Jev, a structured decision-making AI model, and how it enables more modular multi-model AI agents with Vectoree Model Gateway.
- [DeepSeek API Price Cut: Up to 60% Lower Costs for AI Agents](https://blog.vectoree.ai/posts/deepseek-api-price-cut-ai-agents/) — DeepSeek announces a major API price reduction of up to 60%, bringing lower off-peak inference costs for developers building AI agents and applications.
- [DeepSeek V4.1 Flash: Speeding Up the Agentic AI Era](https://blog.vectoree.ai/posts/deepseek-v4-1-flash-speeding-up-agentic-ai/) — DeepSeek V4.1 Flash brings faster inference and higher throughput to the next generation of AI agents. Explore what the new model means for developers building agentic AI applications.
- [Gemini 3.8 Live: Building Real-Time Voice Agents with 97+ Languages](https://blog.vectoree.ai/posts/gemini-3-8-live-real-time-voice-agents/) — Explore Gemini 3.8 Live, Google's real-time speech-to-speech model for building voice agents across 97+ languages.
- [GLM-5.3-FlashX: A Faster AI Model for Coding Agents](https://blog.vectoree.ai/posts/glm-53-flashx-faster-ai-model-for-coding-agents/) — GLM-5.3-FlashX brings faster inference for AI applications and agentic workflows. Here’s what the new model means for coding agents and how developers can use it with Vectoree’s Model Gateway.
- [ChatGPT Images 2.5: A New Step Forward for AI Image Generation](https://blog.vectoree.ai/posts/chatgpt-images-2-5-ai-image-generation/) — ChatGPT Images 2.5 brings faster image generation, better visual fidelity, and more precise editing. See what the new model means for AI developers and agents.
- [Claude Fable 5.1 and Mythos 5.1: What They Mean for AI Agents](https://blog.vectoree.ai/posts/claude-fable-5-1-mythos-5-1-ai-agents/) — Anthropic's Claude Fable 5.1 and Mythos 5.1 bring stronger coding, reasoning, and agentic capabilities, shaping the next generation of AI agents.
- [Gemini 3.8 Flash: Google’s New Push Into AI Coding and Autonomous Agents](https://blog.vectoree.ai/posts/gemini-3-8-flash-ai-coding-agents/) — Google’s Gemini 3.8 Flash brings stronger coding, reasoning, and agentic capabilities at the same introductory price as Gemini 3.7 Flash. Here’s what it means for AI developers and agent builders.
- [GLM-5.3-Flash and Hy4: New Models for the Next Generation of AI Agents](https://blog.vectoree.ai/posts/glm-53-flash-and-hy4-new-models-for-the-next-generation-of-ai-agents/) — GLM-5.3-Flash and Tencent Hy4 are two powerful new AI models built for coding, productivity, and AI agent workflows. Explore their key capabilities, including 1M-token context, and learn how Vectoree helps turn AI agents into production-ready applications.
- [GPT-6 Astra: What Developers Need to Know About the New AI Model](https://blog.vectoree.ai/posts/gpt-6-astra-developers-ai-model/) — Explore GPT-6 Astra, OpenAI's latest AI model, and what its advances in coding, computer use, reasoning, and AI agents mean for developers.

## Solution

What Vectoree provides, and why that is worth using.

- [9 秒的 3D 片头，为什么要重看第 210 帧？](https://blog.vectoree.ai/posts/threejs-product-animation-vision-review/) — A two-frame visual review test in Chinese. Try it in the browser, then use the Python example to check whether a model reads or guesses obscured text.
- [Call Models Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/) — One OpenAI-compatible endpoint and one project key for multiple models. Point any OpenAI SDK at Vectoree and ship.
- [From Zero to a Project Key with the Vectoree CLI](https://blog.vectoree.ai/posts/vectoree-cli-project-key-workflow/) — Install the Skill, log in, link a project, and get one scoped API key under .vectoree/ — then chat, tools, db, and storage share that key.
- [Call GPT-6.2 Astra and Sol Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-gpt-6-2-through-vectoree-gateway/) — One Vectoree endpoint and one project key for GPT-6.2 Astra and Sol. Use the slug search prints, or stay on vectoree/auto.
- [Jev makes the call. Vectoree does the rest.](https://blog.vectoree.ai/posts/jev/) — Call TypeSafe AI's Jev through the Vectoree Model Gateway — typed, calibrated decisions on your project key — then let the same key draft, search, and store the result.
- [Ring Glide: A One-File three.js Game After Claude Fable 5.2](https://blog.vectoree.ai/posts/ring-glide-one-file-threejs-game/) — Fly a paper plane through acid rings. The prompt, the two passes, the clock, and a cost table that stays not measured.
- [Pocket Tilt: A One-File Browser Maze, and the Build Log](https://blog.vectoree.ai/posts/pocket-tilt-one-file-browser-game/) — Three hand-built mazes, a marble, and an honest clock. Tokens and dollars were not measured.
- [Moon Sling: A One-File Gravity Game, and What It Cost](https://blog.vectoree.ai/posts/moon-sling-one-file-browser-game/) — Five shots, four hoops, one moon. The prompt and the clock are real. The token bill is not measured.
- [Vectoree V1 Is Here: Building the Backend for AI Agents](https://blog.vectoree.ai/posts/vectoree-v1-backend-for-ai-agents/) — Vectoree V1 is a new agent-native backend that helps developers build, connect, and ship AI agents with models, authentication, database, and storage.
- [Ship Your Agent with Vectoree](https://blog.vectoree.ai/posts/ship-your-agent-with-vectoree/) — Vectoree helps AI agents turn working demos into production-ready applications with Models, Auth, Database, Storage, and Deploy. Build with your agent. Ship with Vectoree.

Follow new essays with the [RSS feed](https://blog.vectoree.ai/rss.xml). On GitHub, use Watch → Custom → Releases for [VectoreeAI/blog](https://github.com/VectoreeAI/blog/releases).

## Contributing

Typo and fact fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). To publish a post, or to run and deploy the site, see [ops/README.md](ops/README.md).

This repository is [MIT licensed](LICENSE). The Lotus theme notice is in [NOTICE](NOTICE).
