# Vectoree Blog

The formatted essays are at https://blog.vectoree.ai. Start the product at https://vectoree.ai. Docs: https://docs.vectoree.ai.

<!-- AUTO:POST_COUNT -->
**61 published posts**, including **25 follow-along tutorials**. Follow new essays with the [RSS feed](https://blog.vectoree.ai/rss.xml). Typo fixes and post proposals: [CONTRIBUTING.md](CONTRIBUTING.md).
<!-- /AUTO:POST_COUNT -->

**Try Inbox Lab in your browser.** [Route a tricky ticket](https://blog.vectoree.ai/posts/ai-support-ticket-router/#try-it), [decide whether to ship a prompt](https://blog.vectoree.ai/posts/llm-prompt-regression-test/#try-it), or [see how retries affect cost](https://blog.vectoree.ai/posts/llm-cost-per-successful-task/#try-it). No signup, install or API call. [Run the same examples in Python](#adopt).

## Quick index

Jump by the tool or job. The full catalog is below.

### Claude Code

- [T3 Code Setup: Use Vectoree Models in Claude Code and Codex](https://blog.vectoree.ai/posts/t3-code-vectoree-claude-code-codex/) — Add isolated Claude Code and Codex instances in T3 Code and point them at Vectoree.
- [Claude Ship: Keep Merge Approval Off the Default Path](https://blog.vectoree.ai/posts/claude-ship-keep-approval-off-the-default-path/) — Keep pull-request approval off the default agent path.
- [Skills over MCP: Pin the Playbook Before the Server Updates It](https://blog.vectoree.ai/posts/skills-over-mcp-pin-the-playbook/) — Review a skill the way you review production code.
- [Your Team's Coding Agent Is Signed In With Someone's Personal Ultra Plan](https://blog.vectoree.ai/posts/your-teams-coding-agent-is-signed-in-with-someones-personal-ultra-plan/) — Keep personal Google AI Ultra plans off work and commercial code.

### Cursor

- [From Zero to a Project Key with the Vectoree CLI](https://blog.vectoree.ai/posts/vectoree-cli-project-key-workflow/) — Log in, link a project, and write one scoped key under `.vectoree/`.
- [Jev makes the call. Vectoree does the rest.](https://blog.vectoree.ai/posts/jev/) — `--write` targets Cursor's `.cursor/mcp.json` by default.
- [Beyond Connecting an MCP Server: Ship a Research App with Tool Hub, Postgres, Auth, and Deploy](https://blog.vectoree.ai/posts/ship-a-research-app-with-tool-hub/) — The same project key works from Cursor, Claude Code, or Codex.

### MCP / Tool Hub

- [Don't Treat an MCP Gateway as a Security Boundary by Default](https://blog.vectoree.ai/posts/dont-treat-an-mcp-gateway-as-a-security-boundary/) — Check the running version, the startup process, and bearer auth on any published port.
- [Beyond Connecting an MCP Server: Ship a Research App with Tool Hub, Postgres, Auth, and Deploy](https://blog.vectoree.ai/posts/ship-a-research-app-with-tool-hub/) — Run one Tool Hub search, store it for the signed-in user, add email login, and deploy.
- [Skills over MCP: Pin the Playbook Before the Server Updates It](https://blog.vectoree.ai/posts/skills-over-mcp-pin-the-playbook/) — Pin the playbook before the server updates it.

### Model Gateway & Routing

- [Call Models Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/) — One OpenAI-compatible endpoint and one project key.
- [Which Model Gets Which Step](https://blog.vectoree.ai/posts/which-model-gets-which-step/) — Triage cheap, escalate hard judgment, use `vectoree/auto` until you measure.
- [Multi-Model Routing Without Key Sprawl](https://blog.vectoree.ai/posts/tiered-routing-one-project-key/) — Flash 1214 for routine steps, GPT-6.3 Astra for the hard patch, on one key.
- [Compare GPT-6.3 Astra and DeepSeek V4.1 Flash 1214 on One Project Key](https://blog.vectoree.ai/posts/compare-gpt-6-3-astra-and-deepseek-v4-1-flash-1214/) — Same refund note, two slugs, then time, tokens, and list price.
- [Call Claude Opus 5.6 and Sonnet 5.6 on One Vectoree Project Key](https://blog.vectoree.ai/posts/call-claude-5-6-on-one-vectoree-project-key/) — One project key, the 5.6 slugs, then a check that the response names the slug you sent.
- [GPT-6 Astra API Pricing and How to Call It](https://blog.vectoree.ai/posts/gpt-6-astra-developers-ai-model/) — GPT-6 Astra is gpt-6-astra at $10 / $50. Check the slug, then send a first chat completion.
- [AI Agents vs AI Assistants: Side-by-Side Code Comparison](https://blog.vectoree.ai/posts/ai-agents-vs-ai-assistants/) — An assistant returns text and stops. An agent asks for a tool, reads the result, and continues.
- [Call Gemini 3.8 Flash on One Vectoree Project Key](https://blog.vectoree.ai/posts/gemini-3-8-flash-ai-coding-agents/) — Check google/gemini-3.8-flash on the public page, then call Gemini 3.8 Flash on one project key.
- [Gemini 3.8 Live: Run a Voice-Agent Turn on One Vectoree Project Key](https://blog.vectoree.ai/posts/gemini-3-8-live-real-time-voice-agents/) — Run one voice-agent turn on Vectoree: transcribe speech, send the text to google/gemini-3.8-flash, then speak the reply.

### Deploy & Ops

- [How to Evaluate an LLM Gateway](https://blog.vectoree.ai/posts/how-to-evaluate-an-llm-gateway/) — Unified API, routing, observability, and cost controls.
- [Ship Your Agent with Vectoree](https://blog.vectoree.ai/posts/ship-your-agent-with-vectoree/) — Models, Auth, Database, Storage, and Deploy after the demo.
- [Build a Support Ticket Router with the Vectoree Model Gateway](https://blog.vectoree.ai/posts/ai-support-ticket-router/) — Inbox Lab: route a ticket, then check the replies in Python.

## Follow-along tutorials

Step-by-step Vectoree walkthroughs. Each row links to the live post.

<!-- AUTO:TUTORIALS_TABLE:START -->
| # | Tutorial | Vectoree capability | After you finish |
| --- | --- | --- | --- |
| 1 | [FastAPI MCP Tutorial: Turn Your API into an MCP Server and Use It with Vectoree Tool Hub](https://blog.vectoree.ai/posts/fastapi-native-mcp-server-vectoree-tool-hub/) | Tool Hub and Model Gateway | A FastAPI MCP server with three Support Desk tools, loaded beside Vectoree Tool Hub, then a closed-loop agent reply on one project key. |
| 2 | [From Zero to a Project Key with the Vectoree CLI](https://blog.vectoree.ai/posts/vectoree-cli-project-key-workflow/) | CLI and project key | A linked project and one scoped key under `.vectoree/` that chat, tools, db, and storage share. |
| 3 | [T3 Code Setup: Use Vectoree Models in Claude Code and Codex](https://blog.vectoree.ai/posts/t3-code-vectoree-claude-code-codex/) | Model Gateway, Tool Hub, and CLI | Isolated Claude Code and Codex instances in T3 Code pointed at Vectoree, with Tool Hub MCP and a linked project backend. |
| 4 | [Call Models Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/) | Model Gateway | An OpenAI SDK pointed at `https://vectoree.ai/api/v1` with one project key and `vectoree/auto`. |
| 5 | [Call GPT-6.2 Astra and Sol Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-gpt-6-2-through-vectoree-gateway/) | Model Gateway | GPT-6.2 Astra and Sol called on one Vectoree endpoint, using the slug search prints or `vectoree/auto`. |
| 6 | [GPT-6 Astra API Pricing and How to Call It](https://blog.vectoree.ai/posts/gpt-6-astra-developers-ai-model/) | Model Gateway | GPT-6 Astra pricing and ids checked, then a first chat completion sent to openai/gpt-6-astra on one project key. |
| 7 | [AI Agents vs AI Assistants: Side-by-Side Code Comparison](https://blog.vectoree.ai/posts/ai-agents-vs-ai-assistants/) | Model Gateway and Tool Hub | A side-by-side assistant body and agent body, then both jobs run against one chat-completions endpoint. |
| 8 | [Call Gemini 3.8 Flash on One Vectoree Project Key](https://blog.vectoree.ai/posts/gemini-3-8-flash-ai-coding-agents/) | Model Gateway | The Gemini 3.8 Flash slug checked on the public page, then google/gemini-3.8-flash sent on one project key. |
| 9 | [Gemini 3.8 Live: Run a Voice-Agent Turn on One Vectoree Project Key](https://blog.vectoree.ai/posts/gemini-3-8-live-real-time-voice-agents/) | Model Gateway | One voice-agent turn on one project key: transcribe speech, send the text to google/gemini-3.8-flash, then speak the reply. |
| 10 | [Jev makes the call. Vectoree does the rest.](https://blog.vectoree.ai/posts/jev/) | Model Gateway, Tool Hub, Postgres, Auth | A typed Jev decision on the project key, then a draft, search, or stored result on that same key. |
| 11 | [Multi-Model Routing Without Key Sprawl](https://blog.vectoree.ai/posts/tiered-routing-one-project-key/) | Model Gateway and routing | Six billed calls on one key: Flash 1214 for routine steps, GPT-6.3 Astra for the hard patch, plus a ledger. |
| 12 | [Compare GPT-6.3 Astra and DeepSeek V4.1 Flash 1214 on One Project Key](https://blog.vectoree.ai/posts/compare-gpt-6-3-astra-and-deepseek-v4-1-flash-1214/) | Model Gateway | The same refund note sent to two slugs, with time, tokens, list-price math, and a Billing check. |
| 13 | [Check Which DeepSeek Slug a Request Uses](https://blog.vectoree.ai/posts/check-which-deepseek-slug-a-request-uses/) | Model Gateway | The DeepSeek 1214 slug read on the request, the response, and Usage. |
| 14 | [Read the Catalog Model a Vectoree Call Charged](https://blog.vectoree.ai/posts/read-the-catalog-model-a-call-charged/) | Model Gateway | A named call and a `vectoree/auto` call, with the catalog model read from the response and Usage. |
| 15 | [Call Claude Opus 5.6 and Sonnet 5.6 on One Vectoree Project Key](https://blog.vectoree.ai/posts/call-claude-5-6-on-one-vectoree-project-key/) | Model Gateway | Claude Opus 5.6 and Sonnet 5.6 called on one project key, with the response slug checked against the request. The 5.5 slugs still answer on that key. |
| 16 | [Issue, Cap, and Switch Off a Vectoree Employee Key](https://blog.vectoree.ai/posts/issue-cap-and-switch-off-an-employee-key/) | Employee keys | An employee key with daily and monthly caps, a model allowlist, rotation, and a switched-off seat. |
| 17 | [Beyond Connecting an MCP Server: Ship a Research App with Tool Hub, Postgres, Auth, and Deploy](https://blog.vectoree.ai/posts/ship-a-research-app-with-tool-hub/) | Tool Hub, Postgres, Auth, Deploy | A research page that stores each search for the signed-in user and deploys to a `vectoree.site` address. |
| 18 | [Check the TLS Group Your Node Handshake Negotiated](https://blog.vectoree.ai/posts/check-the-tls-group-your-node-handshake-negotiated/) | Deploy | The TLS group from a Node handshake, plus a Deploy check that fails a classical curve list. |
| 19 | [Frame 210: Can a Vision Model Read the Label or Just Guess?](https://blog.vectoree.ai/posts/threejs-product-animation-vision-review/) | Model Gateway | A two-image quiz score, plus a Python check of whether a vision model reads or guesses hidden text. |
| 20 | [Build a Support Ticket Router with the Vectoree Model Gateway](https://blog.vectoree.ai/posts/ai-support-ticket-router/) | Model Gateway | A ticket router that validates quotes and separates a deliberate handoff from an API failure. |
| 21 | [How to Test an LLM Prompt Change When Both Versions Score 5/6](https://blog.vectoree.ai/posts/llm-prompt-regression-test/) | Model Gateway | A six-case prompt comparison that shows when two versions both score 5/6 and which one to keep. |
| 22 | [How to Calculate LLM Cost per Successful Task, Including Retries](https://blog.vectoree.ai/posts/llm-cost-per-successful-task/) | Model Gateway and billing | A cost-per-successful-task ledger that includes retries and matches Vectoree Organization Usage. |
| 23 | [AI Animation Pipeline with Claude, Seedream, and Seedance: Script to Finished Clip](https://blog.vectoree.ai/posts/ai-animation-pipeline-claude-seedream-seedance/) | Model Gateway | A storyboard, keyframes, clips, voiceover, and one ffmpeg MP4, with Claude, Seedream, Seedance, and Seed Audio on one project key. |
| 24 | [ChatGPT Images 2.5 API: Generate an Image with GPT Image 2.5 Flare](https://blog.vectoree.ai/posts/chatgpt-images-2-5-ai-image-generation/) | Model Gateway and routing | ChatGPT Images 2.5 brought GPT Image 2.5 Flare and Sunburst. Compare them, then generate an image with the GPT Image 2.5 Flare API and read the usage it returns. |
| 25 | [DeepSeek Flash API Pricing: Peak vs Off-Peak Rates and a First API Call](https://blog.vectoree.ai/posts/deepseek-api-price-cut-ai-agents/) | Model Gateway and routing | DeepSeek Flash API pricing is $0.15 input and $0.60 output per million tokens off-peak, double at peak. See the hours, cache-hit rates, and a first call through Vectoree. |
<!-- AUTO:TUTORIALS_TABLE:END -->

## Start here

Five picks, grouped by the job. The full catalog is below.

### Why agents break after the demo

State drift, a tool that fails without a sound, a rate limit, or a model that leaves on a date.

- [Don't Treat an MCP Gateway as a Security Boundary by Default](https://blog.vectoree.ai/posts/dont-treat-an-mcp-gateway-as-a-security-boundary/) — Read the running version, require a bearer token on any published port, and check the process that starts before the first tool call.
- [Your Default Model Has a Shutdown Date](https://blog.vectoree.ai/posts/your-default-model-has-a-shutdown-date/) — OpenAI shut down GPT-5 and o3 on the API on 11 December 2026. Move those calls to gpt-6.2-sol, gpt-6.1-terra, or gpt-6-luna without rewriting the app.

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

- [GPT-6.3 Astra Costs the Same as GPT-6.2 Astra. Decide Which Steps Earn the Upgrade](https://blog.vectoree.ai/posts/gpt-6-3-astra-costs-the-same-decide-which-steps-earn-the-upgrade/) — GPT-6.3 Astra is listed on Vectoree alongside GPT-6.2 Astra. Compare the same prompts, costs, and stopping behavior before switching a production workflow.
- [Your Team's Coding Agent Is Signed In With Someone's Personal Ultra Plan](https://blog.vectoree.ai/posts/your-teams-coding-agent-is-signed-in-with-someones-personal-ultra-plan/) — Google's 30-day trial lets a personal Google AI Ultra plan run Gemini 4 inside seven coding agents until 9 January 2027. Google's own guide sends work and commercial code to a paid API key.
- [Muse Ember 1.1 Ran the Port Alone. That Does Not Retire the Planner](https://blog.vectoree.ai/posts/muse-ember-1-1-ran-the-port-alone/) — One Muse Ember 1.1 agent ported 16 lexers for $0.24 at list price, against $5.78 when Muse Wonder planned and 41 Ember 1.0 workers ported in parallel. Drop the planner on steps that already have a checker.
- [Interoperable Context Moves Your Files, Not Your Agent](https://blog.vectoree.ai/posts/interoperable-context-moves-your-files-not-your-agent/) — The 7 December 2026 letter pledges shared formats for knowledge bases, skills, and documents. Chat history can stay private. A new coding agent still has to load the files.
- [Don't Treat an MCP Gateway as a Security Boundary by Default](https://blog.vectoree.ai/posts/dont-treat-an-mcp-gateway-as-a-security-boundary/) — NVD published two critical Docker MCP Gateway records on 2 December 2026. Check the running version, the startup process, and whether a published port requires a bearer token.
- [Don't Treat Gemini 4 Live's 0.39-Second Greeting as a Finished Ticket](https://blog.vectoree.ai/posts/gemini-4-live-greeting-is-not-the-ticket/) — Google's 2 December 2026 launch cuts Time to First Audio to 0.39 seconds and raises Tau Voice v2 to 79.6%. Keep the live model on the conversation, and send the tool work elsewhere.
- [Your Default Model Has a Shutdown Date](https://blog.vectoree.ai/posts/your-default-model-has-a-shutdown-date/) — OpenAI shut down GPT-5 and o3 on the API on 11 December 2026. Move those calls to gpt-6.2-sol, gpt-6.1-terra, or gpt-6-luna without rewriting the app.
- [Don't Put GPT-6.2 Cyber on the Default Route Until It Has a Rate Card](https://blog.vectoree.ai/posts/dont-put-gpt-6-2-cyber-on-the-default-route/) — OpenAI announced GPT-6.2 Cyber on 1 December 2026 with no API id and no list price. Keep it off the default agent path until a card and a Daybreak seat exist.
- [Claude Ship: Keep Merge Approval Off the Default Path](https://blog.vectoree.ai/posts/claude-ship-keep-approval-off-the-default-path/) — Claude Ship can review pull requests, fix failing checks, and approve when your policy allows it. Keep that approval off the default path.
- [Skills over MCP: Pin the Playbook Before the Server Updates It](https://blog.vectoree.ai/posts/skills-over-mcp-pin-the-playbook/) — On November 24, MCP servers began shipping skills that update with the server, and Google set a February 1, 2027 date for Workspace agents. Review the playbook like production code.
- [Flagship Models Are a Tax: Sol Is Enough for Most Agent Steps](https://blog.vectoree.ai/posts/flagship-models-are-a-tax/) — GPT-6.2 Astra is four times GPT-6.2 Sol on OpenAI's published card. Price one hypothetical agent ticket, then make the flagship an escalation instead of the default.
- [Inkling 2 Mini: Audit Your Tools Before Calling Your Agent Private](https://blog.vectoree.ai/posts/inkling-2-mini-local-agent-privacy/) — Inkling 2 Mini can code offline on a laptop. Before you call your own agent private, audit remote tools, telemetry, and cloud fallbacks.
- [Don't Hand the Whole Agent to Ergo Just Because the Weights Are Open](https://blog.vectoree.ai/posts/dont-hand-the-whole-agent-to-ergo/) — Ergo-1.0 posts 74.2 on DeepSWE and 21.3 on Terminal-Bench Science. Keep the open-weights model on the steps those scores support, and escalate the rest.
- [The Real Cost of Switching Models in Production](https://blog.vectoree.ai/posts/the-real-cost-of-switching-models/) — Changing the model string in a coding agent looks like a one-line edit. Context, prompts, evals, and on-call load do not move with the slug.
- [Why We Stopped Wiring Providers One by One](https://blog.vectoree.ai/posts/why-we-stopped-wiring-providers-one-by-one/) — Five SDK clients, five env keys, five billing portals — and one agent that still could not switch models mid-run. What broke when we wired each provider by hand, and why a single gateway fixed the real problem.
- [Jev AI Use Cases: 10 Decisions an Agent Can Make](https://blog.vectoree.ai/posts/jev-ai-use-cases-ai-agents/) — See what to ask Jev and how to act on the answer in 10 agent workflows, from shortlisting flights and sorting ads to filtering logs and routing support tickets.

## Evaluate

Selection and integration notes for models and APIs.

- [How to Evaluate an LLM Gateway](https://blog.vectoree.ai/posts/how-to-evaluate-an-llm-gateway/) — A scorecard for an LLM gateway — unified API, routing, observability, and cost controls — set against the provider stack you would keep if you walked away.
- [Which Model Gets Which Step](https://blog.vectoree.ai/posts/which-model-gets-which-step/) — A practical routing card for agent builders: triage on a cheap default, everyday coding on Sonnet or Sol, hard judgment on Opus or Astra, and vectoree/auto when you do not want to pick yet.
- [Vectoree vs InsForge: Agent-Native Backend or AI-Native Backend?](https://blog.vectoree.ai/posts/vectoree-vs-insforge/) — Vectoree and InsForge both target coding agents. Compare the operator, the model credential, and which primitives are actually live: gateway, auth, Postgres, storage, functions, and deploy.
- [Vectoree vs OpenRouter: When a Model Gateway Is Enough](https://blog.vectoree.ai/posts/vectoree-vs-openrouter/) — OpenRouter is a multi-model router with failover, logs, and spend controls. Vectoree is an agent backend whose gateway shares one project key with auth, Postgres, storage, and tools.
- [Vectoree vs Supabase: Postgres Backend or Agent Backend?](https://blog.vectoree.ai/posts/vectoree-vs-supabase/) — Supabase is a strong human-operated Postgres backend. Vectoree puts a model gateway, auth, database, and storage on one project key a coding agent can link and use.
- [Gemini 4 Argon: Long-Horizon Agents and the Move to Carbon](https://blog.vectoree.ai/posts/gemini-4-argon-long-horizon-ai-agents/) — Google now routes Gemini 4 Argon API requests to Gemini 4 Carbon. Review the original Argon use cases and what changed for pricing and model selection.
- [Claude Opus 5.5: What Developers Need to Know About Anthropic's New AI Model](https://blog.vectoree.ai/posts/claude-opus-5-5-what-developers-need-to-know/) — Claude Opus 5.5 brings stronger agentic coding, a 1 million token context window, and lower typical workload costs. Learn what the new model means for AI developers and agents.
- [Claude Sonnet 5.5: Faster Everyday Work at Sonnet 5's Price](https://blog.vectoree.ai/posts/claude-sonnet-5-5-ai-agents/) — Anthropic's Sonnet 5.5 keeps the same published rates as Sonnet 5 ($2 / MTok in, $10 / MTok out), runs faster, and uses fewer tokens on scoped tasks. Use anthropic/claude-sonnet-5.5 on the Vectoree Model Gateway.
- [GPT-6 Sol and Luna: OpenAI's New AI Models Deliver More for Less](https://blog.vectoree.ai/posts/gpt-6-sol-and-luna-more-for-less/) — GPT-6 Sol and Luna bring stronger coding and agentic capabilities at significantly lower API costs. Learn what OpenAI's new models mean for developers, AI agents, and high-volume workloads.
- [GPT-6.1 Sol for AI Agents: Near-Astra Performance at a Lower Cost](https://blog.vectoree.ai/posts/gpt-6-1-sol-ai-agents/) — GPT-6.1 Sol is $2 / MTok in and $10 / MTok out, with near-Astra results on coding, documents, and multi-step work. Run it beside Astra and Luna on one Vectoree project key.
- [When to Use Jev, an LLM, or Plain Code in an AI Agent](https://blog.vectoree.ai/posts/jev-ai-model-future-of-ai-agents/) — Use a coding agent's failed test to compare Jev, a language model, and plain code. Learn how to measure routing errors, latency, and cost per completed task.
- [DeepSeek V4.1 Flash: Speeding Up the Agentic AI Era](https://blog.vectoree.ai/posts/deepseek-v4-1-flash-speeding-up-agentic-ai/) — DeepSeek V4.1 Flash brings faster inference and higher throughput to the next generation of AI agents. Explore what the new model means for developers building agentic AI applications.
- [GLM-5.3-FlashX: A Faster AI Model for Coding Agents](https://blog.vectoree.ai/posts/glm-53-flashx-faster-ai-model-for-coding-agents/) — GLM-5.3-FlashX brings faster inference for AI applications and agentic workflows. Here’s what the new model means for coding agents and how developers can use it with Vectoree’s Model Gateway.
- [Claude Fable 5.1 and Mythos 5.1: What They Mean for AI Agents](https://blog.vectoree.ai/posts/claude-fable-5-1-mythos-5-1-ai-agents/) — Anthropic's Claude Fable 5.1 and Mythos 5.1 bring stronger coding, reasoning, and agentic capabilities, shaping the next generation of AI agents.
- [GLM-5.3-Flash and Hy4: New Models for the Next Generation of AI Agents](https://blog.vectoree.ai/posts/glm-53-flash-and-hy4-new-models-for-the-next-generation-of-ai-agents/) — GLM-5.3-Flash and Tencent Hy4 are two powerful new AI models built for coding, productivity, and AI agent workflows. Explore their key capabilities, including 1M-token context, and learn how Vectoree helps turn AI agents into production-ready applications.

## Solution

What Vectoree provides, and why that is worth using.

- [T3 Code Setup: Use Vectoree Models in Claude Code and Codex](https://blog.vectoree.ai/posts/t3-code-vectoree-claude-code-codex/) — T3 Code setup for Claude Code and Codex on Vectoree models. Add isolated agent instances, point them at the gateway, and share one project backend.
- [Issue, Cap, and Switch Off a Vectoree Employee Key](https://blog.vectoree.ai/posts/issue-cap-and-switch-off-an-employee-key/) — Create an `ek-ve-v1-` employee key, set a monthly and daily cap, limit models, rotate the key, and turn the seat off. The clicks are the ones on the Employee AI docs.
- [Check Which DeepSeek Slug a Request Uses](https://blog.vectoree.ai/posts/check-which-deepseek-slug-a-request-uses/) — On 18 December 2026 the public page listed `deepseek/deepseek-v4.1-flash-1214` at $0.225 input and $0.9 output per million tokens. Read that slug on the request, the response, and Usage.
- [Read the Catalog Model a Vectoree Call Charged](https://blog.vectoree.ai/posts/read-the-catalog-model-a-call-charged/) — Save one named body and one `vectoree/auto` body. Usage names the catalog model. Fugu was not on the plaza page that day.
- [Call Claude Opus 5.6 and Sonnet 5.6 on One Vectoree Project Key](https://blog.vectoree.ai/posts/call-claude-5-6-on-one-vectoree-project-key/) — On 25 December 2026 one project key called the 5.6 slugs. The response model matched the slug. The 5.5 slugs still answered on the same key.
- [GPT-6 Astra API Pricing and How to Call It](https://blog.vectoree.ai/posts/gpt-6-astra-developers-ai-model/) — GPT-6 Astra is gpt-6-astra on OpenAI at $10 input and $50 output per million tokens. GPT-6.2 Astra and GPT-6.3 Astra are separate ids at $8 and $40. Check the slug, then send a first chat completion.
- [DeepSeek Flash API Pricing: Peak vs Off-Peak Rates and a First API Call](https://blog.vectoree.ai/posts/deepseek-api-price-cut-ai-agents/) — DeepSeek Flash API pricing is $0.15 input and $0.60 output per million tokens off-peak, double at peak. See the hours, cache-hit rates, and a first call through Vectoree.
- [ChatGPT Images 2.5 API: Generate an Image with GPT Image 2.5 Flare](https://blog.vectoree.ai/posts/chatgpt-images-2-5-ai-image-generation/) — ChatGPT Images 2.5 brought GPT Image 2.5 Flare and Sunburst. Compare them, then generate an image with the GPT Image 2.5 Flare API and read the usage it returns.
- [AI Agents vs AI Assistants: Side-by-Side Code Comparison](https://blog.vectoree.ai/posts/ai-agents-vs-ai-assistants/) — An AI assistant returns text and stops. An AI agent asks for a tool, reads the result, and continues. Compare the two chat-completions bodies, then run both against one endpoint.
- [Call Gemini 3.8 Flash on One Vectoree Project Key](https://blog.vectoree.ai/posts/gemini-3-8-flash-ai-coding-agents/) — Gemini 3.8 Flash is google/gemini-3.8-flash on Vectoree. Check the public model page, put one project key in the shell, and send a call to https://vectoree.ai/api/v1.
- [Gemini 3.8 Live: Run a Voice-Agent Turn on One Vectoree Project Key](https://blog.vectoree.ai/posts/gemini-3-8-live-real-time-voice-agents/) — Gemini 3.8 Live is Google's Live API model. Run one voice-agent turn on Vectoree: transcribe speech, send the text to google/gemini-3.8-flash, then speak the reply on one project key.
- [Check the TLS Group Your Node Handshake Negotiated](https://blog.vectoree.ai/posts/check-the-tls-group-your-node-handshake-negotiated/) — On Node v24.23.0 and v24.24.0, `getEphemeralKeyInfo()` named `X25519MLKEM768` for the default and `X25519` for `ecdhCurve: "X25519:prime256v1:secp384r1"`. The image Deploy builds reads that server-file setting and fails on the classical name.
- [Frame 210: Can a Vision Model Read the Label or Just Guess?](https://blog.vectoree.ai/posts/threejs-product-animation-vision-review/) — Try the two-image quiz in your browser, then use the Python example to check whether a model reads or guesses obscured text.
- [Call Models Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/) — One OpenAI-compatible endpoint and one project key for multiple models. Point any OpenAI SDK at Vectoree and ship.
- [From Zero to a Project Key with the Vectoree CLI](https://blog.vectoree.ai/posts/vectoree-cli-project-key-workflow/) — Install the Skill, log in, link a project, and get one scoped API key under .vectoree/ — then chat, tools, db, and storage share that key.
- [Beyond Connecting an MCP Server: Ship a Research App with Tool Hub, Postgres, Auth, and Deploy](https://blog.vectoree.ai/posts/ship-a-research-app-with-tool-hub/) — Run one Tool Hub search, store it on a findings row for the signed-in user, add email login, and deploy the page to a vectoree.site address.
- [Multi-Model Routing Without Key Sprawl](https://blog.vectoree.ai/posts/tiered-routing-one-project-key/) — Six HTTP 200 calls on one project key: Flash 1214 for routine steps, GPT-6.3 Astra for the hard patch, with list-price arithmetic from the 18 December 2026 token counts.
- [Compare GPT-6.3 Astra and DeepSeek V4.1 Flash 1214 on One Project Key](https://blog.vectoree.ai/posts/compare-gpt-6-3-astra-and-deepseek-v4-1-flash-1214/) — One refund note, sent twice on 18 December 2026. Only the model slug changed. Both denied it. Compare time, tokens, and the list-price calculation, then confirm the charge in Billing.
- [Call GPT-6.2 Astra and Sol Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-gpt-6-2-through-vectoree-gateway/) — One Vectoree endpoint and one project key for GPT-6.2 Astra and Sol. Use the slug search prints, or stay on vectoree/auto.
- [Jev makes the call. Vectoree does the rest.](https://blog.vectoree.ai/posts/jev/) — Call TypeSafe AI's Jev through the Vectoree Model Gateway — typed, calibrated decisions on your project key — then let the same key draft, search, and store the result.
- [Ring Glide: A One-File three.js Game After Claude Fable 5.2](https://blog.vectoree.ai/posts/ring-glide-one-file-threejs-game/) — Fly a paper plane through acid rings. The prompt, the two passes, the clock, and a cost table that stays not measured.
- [Pocket Tilt: A One-File Browser Maze, and the Build Log](https://blog.vectoree.ai/posts/pocket-tilt-one-file-browser-game/) — Three hand-built mazes, a marble, and an honest clock. Tokens and dollars were not measured.
- [Moon Sling: A One-File Gravity Game and Its Build Log](https://blog.vectoree.ai/posts/moon-sling-one-file-browser-game/) — Five shots, four hoops, one moon. The prompt and the clock are real. The token bill is not measured.
- [Vectoree V1 Is Here: Building the Backend for AI Agents](https://blog.vectoree.ai/posts/vectoree-v1-backend-for-ai-agents/) — Vectoree V1 is a new agent-native backend that helps developers build, connect, and ship AI agents with models, authentication, database, and storage.
- [Ship Your Agent with Vectoree](https://blog.vectoree.ai/posts/ship-your-agent-with-vectoree/) — Vectoree helps AI agents turn working demos into production-ready applications with Models, Auth, Database, Storage, and Deploy. Build with your agent. Ship with Vectoree.

## Adopt

Inbox Lab: run any one script with Python 3.9+ and no arguments for its standalone offline example. No packages or project key required.

- [Build a Support Ticket Router with the Vectoree Model Gateway](https://blog.vectoree.ai/posts/ai-support-ticket-router/) — Validate a quote and distinguish a deliberate handoff from an API failure with [route.py](public/posts/ai-support-ticket-router/route.py).
- [How to Test an LLM Prompt Change When Both Versions Score 5/6](https://blog.vectoree.ai/posts/llm-prompt-regression-test/) — Run six offline cases in [grade.py](public/posts/llm-prompt-regression-test/grade.py), or use it with `route.py` to compare two prompts on one Vectoree model (up to 12 billable requests).
- [How to Calculate LLM Cost per Successful Task, Including Retries](https://blog.vectoree.ai/posts/llm-cost-per-successful-task/) — Reconcile request costs with Vectoree Organization Usage and compare the four specialist tickets with [cost.py](public/posts/llm-cost-per-successful-task/cost.py).

To run all three together, save the scripts in a fresh directory and run:

```bash
python3 route.py --cases > demo-cases.csv
python3 grade.py demo-cases.csv --demo-ledger demo-requests.csv
python3 cost.py demo-requests.csv --pilot
```

Both prompts score 5/6 and cost a fictional $0.004 per correct specialist recommendation. Keep the baseline: the candidate trades a manual review for a wrong handoff. The [sample ledger](public/posts/llm-cost-per-successful-task/demo-requests.csv) reproduces the same calculation without the first two scripts.

Follow new essays with the [RSS feed](https://blog.vectoree.ai/rss.xml). On GitHub, use Watch → Custom → Releases for [VectoreeAI/blog](https://github.com/VectoreeAI/blog/releases).

## Contributing

Typo and fact fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). To publish a post, or to run and deploy the site, see [ops/README.md](ops/README.md).

This repository is [MIT licensed](LICENSE). The Lotus theme notice is in [NOTICE](NOTICE).
