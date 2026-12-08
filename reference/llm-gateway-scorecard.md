# LLM gateway scorecard

A checklist for an LLM gateway, set against the provider stack you would keep if you walked away. Run it on any gateway, and on the SDKs you use now.

Full essay: [How to Evaluate an LLM Gateway](https://blog.vectoree.ai/posts/how-to-evaluate-an-llm-gateway/).

Copyable probes that sit next to this checklist: [examples/README.md](../examples/README.md).

The rows are a unified API, routing, observability, and cost controls. A logo is not a row. Mark pass or fail. A gateway that wins on routing and loses on traces is not ready for on-call. A hand-built stack that already has traces, and only one provider, can be the better system this quarter.

If the pain is a model switch — lost context, a drifted prompt, an eval that stayed green — start with [The Real Cost of Switching Models in Production](https://blog.vectoree.ai/posts/the-real-cost-of-switching-models/).

## When stitching is still the right call

Keep the provider SDKs when all of these are true.

- [ ] One model family, for as far as this product currently goes.
- [ ] No failover requirement.
- [ ] One team that already knows that vendor's errors, limits, and bill.
- [ ] A spike or an internal tool that will not add a second modality.

With one vendor and a stable prompt, the extra hop and the extra console are overhead. The move starts to pay when a second provider, a second modality, or a failover shows up, and changing the model means editing code. See [Why We Stopped Wiring Providers One by One](https://blog.vectoree.ai/posts/why-we-stopped-wiring-providers-one-by-one/).

## Unified API

"OpenAI-compatible" is a sentence until you execute the edges your agent uses. Fail the trial if tool calls, streams, or errors still need a per-vendor branch inside the agent. That result is stitching, with a proxy added.

| Edge | What you send | A pass |
| --- | --- | --- |
| Chat with tools | A tool schema you already run in production | Tool-call JSON your parser already accepts |
| Streaming | A long completion | Chunks your client already handles, including the stop |
| Errors | A bad key, an unknown slug, a rate limit | One error shape, with a code you can branch on |
| Other modalities | Speech, image, or embeddings, if the product needs them | The same credential, a documented path, and a wrong slug rejected |
| Retries | The same call, sent twice | A request id that separates a retry from a double charge |

- [ ] Chat with tools passes on a schema you already run.
- [ ] Streaming passes, including the stop.
- [ ] A bad key, an unknown slug, and a rate limit share one error shape.
- [ ] Modalities the product needs use the same credential, and a wrong slug is rejected.
- [ ] A retry has a request id that separates it from a double charge.

On Vectoree, the shape under test in the essay is one `base_url`, one project key, and a catalog slug. See [Call Models Through the Vectoree Gateway](https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/). Put any other gateway through the same table.

## Routing

Routing is a change to which model runs a step, without a deploy, that you can read back afterward. Try each of these and find it in a log.

- [ ] A slug is pinned per step. An auto route (`vectoree/auto`, or another product's auto route) is only a default for steps you have not measured yet. See [Which Model Gets Which Step](https://blog.vectoree.ai/posts/which-model-gets-which-step/).
- [ ] Failover goes from the pinned slug to a named backup when the call times out or returns a 5xx.
- [ ] Other steps stay put. Triage stays put when review moves.
- [ ] The next request logs the new slug.
- [ ] Slug, fallback, and timeout are written down and visible on the call.

A router you cannot name is a second product. "The system picked the best model," with no slug on the trace, is how an eval and a bill drift apart.

## Observability

Take one real agent run, not a scripted demo, and answer these from a single trace.

- [ ] Which slug ran each step.
- [ ] Input tokens, output tokens, and whether a cache hit applied.
- [ ] Latency to the first token and to the tool call.
- [ ] The error, when a step failed, on the same trace as the steps that succeeded.
- [ ] A request id you can find in your own logs and hand to support.

Score the gateway on a run you did not prepare for the trial. If the slug shows up only after a debug flag, it will be missing during the incident.

## Cost controls

A price table is a document. A control changes what the agent is allowed to do when spend misbehaves. A weekly note to finance is a report. A failed call when the wallet or the cap is empty is a control.

- [ ] The price of a slug is visible before you pin it, including cache and peak differences where that vendor publishes them.
- [ ] Spend is per project or per key, not only an organization total.
- [ ] A budget or hard stop fails the next call when the cap is exhausted.
- [ ] Tokens, model, and a request id are exposed, so you can compute cost per successful task. You do the division.

## Credential

The credential is on the same list.

- [ ] The key is project-scoped.
- [ ] The key stays on the server. A product that makes a browser key easy fails this row.
- [ ] The key is not a `NEXT_PUBLIC_` variable.
- [ ] You can list models and send one prompt without installing a second vendor SDK.

The essay's probe on this catalog is:

```bash
npx @vectoree/cli ai models list
npx @vectoree/cli ai chat "ping"
```

One way to mint a scoped key is [From Zero to a Project Key with the Vectoree CLI](https://blog.vectoree.ai/posts/vectoree-cli-project-key-workflow/). The test is the same anywhere: one scoped key, never a browser variable.

## Exit

Leaving belongs on the scorecard. Prefer calls you already know how to write, the ordinary OpenAI-compatible client, so stopping is a `base_url` change plus a log export. The lock-in to watch for is a tool-call dialect you would have to rewrite, and logs you cannot download.

- [ ] Stopping is a `base_url` change.
- [ ] Logs are exportable.
- [ ] The client is the ordinary OpenAI-compatible client.
- [ ] Tool calls do not require a dialect you would have to rewrite.

## Same tasks, both paths

Use one week and the same 20 tasks, taken from production traces rather than a launch post.

| Criterion | Stitch | Gateway |
| --- | --- | --- |
| One client for every step you actually run |  |  |
| A named slug per step, changed without a deploy |  |  |
| Failover you can point at a backup slug |  |  |
| One trace with slug, tokens, latency, and the error |  |  |
| Spend per project, and a hard stop |  |  |
| The key stays off the client |  |  |
| You can leave: exportable logs, an ordinary client |  |  |

## Two-week proof

Run this on a branch of the agent.

1. Point the branch at the gateway with a server-side project key.
2. Replay 20 real tasks. Record task success, retries, and cost per success on the current stack and on the gateway.
3. Change one step's slug without a deploy. Read the trace and confirm the new slug.
4. Force one failure — an unknown slug, or a timeout if you can simulate one. Confirm a named fallback or a clear error on that same trace.
5. Exhaust a budget in a non-production project. Confirm the next call stops.
6. Read that project's bill and match it to the traces. Spend you cannot match is a fail.

A pass is a reason to move the next step. A fail names the row that mattered.
