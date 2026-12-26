---
name: evtivity-integrations
description: "Link EVtivity to other systems: webhooks and event streams, the MCP server for AI agents, SIM providers (1NCE, Hologram), station signal. Use to link an AI agent, receive events in another system or set up a SIM provider. Not for Stripe, Adyen and payments (evtivity-billing), bus depot systems (evtivity-energy) or the REST API (evtivity-api)."
license: MIT
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.1"
  evtivity-commit: "4a9c51b3cbf90e187bdc4656dc3d460d890168a1"
  evtivity-docs-section: integrations
---

# EVtivity integrations

Not for: Stripe, Adyen, payment terminals (use evtivity-billing), bus depot systems (use evtivity-energy), roaming with OCPI partners (use evtivity-csms), your own scripts on the REST API (use evtivity-api), environment variables in general (use evtivity-configuration).

The website docs are the source of truth. Read the reference for a step before you act on it.

## Safety rules

- Ask the user before you turn on the MCP server or MCP Allow Writes, create a webhook to an external URL, or save or change a provider's keys.
- Never print, log, commit or echo API keys, webhook secrets or provider credentials. Ask the user to enter them in the dashboard.

## API basics

```bash
export EVTIVITY_API=http://localhost:7102      # Docker Compose default
export EVTIVITY_TOKEN=<API key>                  # see evtivity-api, keep it out of logs
auth=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')
```

Path `{id}` values are internal ids from list responses (`sta_...`, `sit_...`), not the OCPP identity. Errors return `{ error, code }`: branch on `code`.

## Open the file for the task

| Task | File |
|---|---|
| Webhooks and event streams for other systems | `references/workflow-webhooks.md` |
| Connect an AI agent (MCP server) | `references/workflow-mcp-server.md` |
| SIM providers | `references/workflow-sim-providers.md` |

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
