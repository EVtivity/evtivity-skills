Generated from https://www.evtivity.com/docs/integrations/mcp-server. Do not edit.

# MCP Server

Connect AI agents to EVtivity over the Model Context Protocol with an API key. Every call runs under the key's permissions and sites. Writes run only when you allow them.

EVtivity includes a Model Context Protocol (MCP) server. An MCP client, such as an AI agent or a desktop assistant, connects to it with an EVtivity API key and uses the same tools as the [AI assistant](https://www.evtivity.com/docs/csms/ai-assistant): it reads stations, sessions, sites, tokens, and automatic insights, and, when you allow writes, it can send OCPP commands.

The client brings its own AI model. EVtivity makes no AI requests for MCP calls, so they use no AI tokens.

Clients only read by default. Writes run only while **Allow Writes** is on (see [Writes](https://www.evtivity.com/docs/integrations/mcp-server-tools#writes)).

The MCP server is off by default.

The tool results an MCP client receives are filtered the same way as the tool results of the AI assistant. The assistant rules of this note apply to them:

> **Note:**
>
> **What the AI Provider Receives**
>
> The AI provider never receives stored credentials, such as passwords, API keys, secrets and station passwords. Card numbers and IBANs are cut to their last 4 characters. Support drafts, automatic insights, background workers and driver support also mask email addresses and phone numbers, and hash or shorten driver token ids. The assistant sends driver contact details as stored, only to users allowed to read them. Text you type and text files you attach are checked for keys and card numbers. Images and PDFs you attach are sent as they are.

## Before You Start

- You need `settings.ai:write` to turn the server on, and `settings.apiKeys:write` to create the API key.
- You have an MCP client that can send an `Authorization` header.

## Set Up

1. In **Settings > AI > MCP**, turn on **Turn on the MCP server**. Turn on **Allow Writes** only if clients should send station commands. Click **Save**.
2. In **Settings > API Keys**, create an API key with these permissions:
   - `aiMcp:read` to use the MCP server and its read tools.
   - `aiMcp:write` to use the write tools while **Allow Writes** is on. Without it, the client sees no write tools.
   - The permission of each command the client should send, and `stations:read` so EVtivity can match the command to the station's OCPP version.
   - The permissions of the data the client should read, such as `stations:read` and `sessions:read`.
3. Configure your MCP client with the endpoint URL and the header `Authorization: Bearer <API key>`. The format of the client configuration depends on the client.

A key never exceeds the permissions and site access of the user who created it. Every tool call runs as that user, so the user's permissions and site access apply to each call. See [API Keys](https://www.evtivity.com/docs/csms/settings-api-keys).

## Endpoint

```
POST https://<your API host>/v1/mcp
```

The server uses the Streamable HTTP transport and is stateless, so any API instance answers any request. It answers `POST` only. `GET` and `DELETE` answer 405.

**Settings > AI > MCP** shows the endpoint URL of your installation.

![MCP server settings](https://www.evtivity.com/screenshots/csms/settings-ai-mcp.png)

### Protocol Versions

- **2026-07-28**: the current MCP version.
- **2025-11-25** and other 2025 clients: served without sessions, with the same tools and results.

### Tested Clients

The official MCP TypeScript client (`@modelcontextprotocol/client` 2.3.1) is tested against the server as a 2026-07-28 client and as a 2025-11-25 client: it lists tools, reads, and runs a write with **Allow Writes** on.

## Authentication

- Only API keys are accepted. A request without a key, with a session cookie, or with a sign-in token answers 401 with a `WWW-Authenticate: Bearer` header.
- A key without `aiMcp:read` answers 403.
- When a request carries an `Origin` header, the origin must be in **Allowed origins**, else it answers 403. Leave the list empty to refuse every request from a browser. Clients that are not browsers usually send no `Origin` header.

## Settings

| Setting | Key | Default |
|---------|-----|---------|
| **Turn on the MCP server** | `ai.mcp.enabled` | Off |
| **Allow Writes** | `ai.mcp.allowWrites` | Off |
| **Calls per API key per minute** | `ai.mcp.rateLimitPerMinute` | 60 |
| **Calls per API key per day** | `ai.mcp.dailyCallsPerKey` | 5,000 |
| **Allowed origins** | `ai.mcp.allowedOrigins` | Empty (up to 50 http or https origins, one per line, without a path) |

When the MCP server is off, `/v1/mcp` answers 404.

## Notes

- Behind a reverse proxy, turn off response buffering for `/v1/mcp` so streamed answers arrive at once. The server sends `X-Accel-Buffering: no`.
- API keys cannot confirm assistant actions or insight actions (`AI_CONFIRMATION_REQUIRES_SESSION`). MCP writes need no confirmation: the key's permissions decide.
- OAuth sign-in for MCP clients is not available. Use API keys.

## In This Section

- [MCP Tools and Limits](https://www.evtivity.com/docs/integrations/mcp-server-tools): The tools an MCP client can use, the call limits, the errors and the audit log.

## Next Steps

- [API Key Settings](https://www.evtivity.com/docs/csms/settings-api-keys) to manage the API keys of your clients
- [AI Assistant](https://www.evtivity.com/docs/csms/ai-assistant) to use the same tools inside the CSMS
