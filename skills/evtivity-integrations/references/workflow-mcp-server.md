# MCP server for AI agents

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/mcp-server.md`.

Connects an MCP client (an AI agent with its own model) to EVtivity. Off by default.

1. Confirm with the user, then turn on **Turn on the MCP server** in Settings > AI > MCP server.
2. Create an API key with `aiMcp:read` plus the read permissions the agent needs. Add `aiMcp:write`, `stations:read` and each command's permission only when the agent may send OCPP commands, and turn on **Allow Writes** in Settings > AI > MCP.
3. Point the client at the endpoint the MCP server section shows, with `Authorization: Bearer <key>`. Pick toolsets with `?toolsets=` (`references/mcp-server-tools.md`: tools, limits, errors).

Rules that trip agents:

- Writes are off by default: no write tools, and a call answers `writes_disabled`. With **Allow Writes** on, a write runs at once as the key's user, with that user's permissions and site access. There is no approval step.
- A browser `Origin` must be in **Allowed origins**, else 403. An API key never confirms an AI chat or insight action (`AI_CONFIRMATION_REQUIRES_SESSION`).
- Over the per-key limits: 429 with `AI_MCP_RATE_LIMITED` and `Retry-After`.
