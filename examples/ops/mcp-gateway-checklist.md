# MCP gateway ops checklist

From [Don't Treat an MCP Gateway as a Security Boundary by Default](https://blog.vectoree.ai/posts/dont-treat-an-mcp-gateway-as-a-security-boundary/).

A gateway label does not mean the tool path is authenticated. Hosted catalog tools (search, extract, listed data lookups) use a project key on `https://vectoree.ai/mcp`. Anything else is a separate review.

## Docker MCP Gateway, if you run it

NVD published CVE-2026-76092 and CVE-2026-76099 on 2 December 2026. Both are patched in 0.43.1 (GitHub, 25 June 2026). Read the version on the process that is listening.

- [ ] The running build is 0.43.1 or newer. A June tag does not tell you which image started last quarter.
- [ ] A published HTTP port requires a bearer token. Set `MCP_GATEWAY_AUTH_TOKEN`. Clients send `Authorization: Bearer`.
- [ ] `--allow-unauthenticated` is off on any listener other hosts can reach.
- [ ] The port is not published to untrusted networks. Bind loopback or a trusted network, or put an authenticating reverse proxy in front.
- [ ] `/health` may stay unauthenticated. The tool endpoints may not.
- [ ] `--dynamic-tools` stays off unless you mean it. CVE-2026-76099 also needs Docker API access. The advisory says dynamic tools are off by default.
- [ ] With dynamic tools on, host-path binds stay read-only and under an allowed root. Docker socket binds and credential directories stay blocked (0.43.1 notes).

## What starts before the first tool call

A tool-approval prompt arrives after the server process has started. Apiiro's 26 November 2026 write-up is the source for that clock. It is not a Vectoree measurement.

- [ ] You can name the process a new server starts, before you read the tool list it advertises.
- [ ] Search rank is not the reason you attached the repository.
- [ ] A local stdio server on a machine you trust is a different case from a container port on the network. You still decide whether you trust the code the agent is about to start.

## OAuth, if you run the authorization server

Salt Labs, 1 December 2026: a registered MCP client is not a trusted client.

- [ ] Known clients are pre-registered, and dynamic client registration is off.
- [ ] If unknown clients must be accepted: Client ID Metadata Documents plus a trust policy.
- [ ] Each redirect URI is an exact match, parsed as a URL, at registration and again on the authorization request.
- [ ] Consent is tied to that client, that redirect URI, and those scopes.
- [ ] Tokens are least-privilege and short-lived.
- [ ] Connected applications you do not recognize are revoked.

## Hosted catalog vs a server you found

- [ ] Search, extract, and listed data tools go to `POST https://vectoree.ai/mcp` with `Authorization: Bearer` and a project key (`sk-ve-v1-…`) scoped `tools:*` or `*`.
- [ ] The key stays off the browser and out of any `NEXT_PUBLIC_` name. Publishable keys (`pk_…`), instance master keys, and app-user JWTs are rejected.
- [ ] GitHub, Slack, wallets, and a server you wrote stay a separate trust decision. Tool Hub does not claim to proxy or patch Docker MCP Gateway.
