Generated from https://www.evtivity.com/docs/integrations/mcp-server-tools. Do not edit.

# MCP Tools and Limits

The tools an MCP client can use, the call limits, the errors and the audit log.

## Tools

The server offers a curated set of the assistant's tools. Users and permissions, access logs, the audit log, payments, invoices, settings, API keys, and station security are never offered.

### Toolsets

Tools are grouped by API category. By default, the server lists these toolsets:

`ai-insights`, `sessions`, `sites`, `stations`, `tokens`

Pick other toolsets with the `toolsets` query parameter:

```
POST https://<your API host>/v1/mcp?toolsets=stations,sessions,ocpp-2-1-commands
```

Station commands are in no default toolset: name `ocpp-2-1-commands` or `ocpp-1-6-commands` to list them. A toolset name is the API category in lowercase with hyphens, such as `ocpp-2-1-commands`, `ocpp-1-6-commands`, `load-management`, or `reports`. An unknown name answers 400 with the list of available toolsets.

The tool list is the same for every key. A tool the key has no permission for returns the API's 403 as an error result.

### Reads

A read tool runs the API request as the key's user. Secrets are removed and sensitive values are masked before the result goes to the client. Each result has a text part and a `structuredContent` part with `httpStatus` and `data`.

### Writes

The write tools are the OCPP command tools, such as reset, unlock, or stop a transaction. Station password and security profile commands are never offered.

Writes are off by default. While **Allow Writes** is off, the client sees no write tools, and a call to one answers `writes_disabled`. A key without `aiMcp:write` sees no write tools either, and a call to one answers `forbidden`.

While **Allow Writes** is on, a write call runs at once, with no approval step:

1. EVtivity checks the arguments and the station. When the tool is for the other OCPP version than the station uses, EVtivity maps it to the station's version. A station outside the user's sites is refused as not found.
2. The command runs as the key's user, with that user's permissions and site access, like an API call with the key. A key without the command's permission gets the API's 403 as an error result.
3. The result returns to the client. A write keeps running when the client disconnects, so its result and audit entries are complete.

Turn on **Allow Writes** only for clients you trust to change stations, and give their keys only the permissions and sites they need.

## Limits

| Setting | Default | Range |
|---------|---------|-------|
| **Calls per API key per minute** (`ai.mcp.rateLimitPerMinute`) | 60 | 1 to 10,000 |
| **Calls per API key per day** (`ai.mcp.dailyCallsPerKey`) | 5,000 | 1 to 10,000,000 |

Every request counts once. A request carries one JSON-RPC message: a batch (an array body) is refused with 400 and a JSON-RPC error `-32600` whose `data.code` is `VALIDATION_ERROR`, and nothing in it runs. Over a limit, the server answers 429 with a `Retry-After` header and a JSON-RPC error whose `data.code` is `AI_MCP_RATE_LIMITED`. The day is a UTC day.

## Errors

Errors of a tool call appear as an error result with a text and `structuredContent.code`. The code is an [API error code](https://www.evtivity.com/api-reference/error-codes) or a refusal reason such as `writes_disabled`, `forbidden`, `invalid_arguments`, `station_not_found`, or `unavailable`.

## Audit

EVtivity logs every tool call with the key, the user, the client name and version, the tool, the redacted arguments, the status, and the duration. Audit entries written by MCP reads and writes are marked as made through MCP, with the API key as the actor. Call logs are deleted after the conversation retention period of **Settings > Data Retention** (30 days by default), and never sooner than 3 days.
