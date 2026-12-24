Generated from https://www.evtivity.com/docs/csms/ai-assistant. Do not edit.

# AI Assistant

Ask questions about your charging network, review proposed changes, and draft support replies with the built-in AI assistant.

## Overview

The AI assistant answers questions about your charging network in plain language. It reads live data through the CSMS API with your own permissions and site access, so it sees only what you can see. It can also propose changes, but it never runs one until you confirm it.

The assistant is one of the AI features of the CSMS:

- [Automatic insights](https://www.evtivity.com/docs/csms/ai-insights): root-cause notes about offline or faulted stations, failed sessions, refused authorizations, and reservation problems, and background worker suggestions with an action you confirm.
- [Background AI workers](https://www.evtivity.com/docs/csms/ai-workers): optional scheduled jobs that summarize the network and find stuck sessions and tariff anomalies.
- [AI usage and budgets](https://www.evtivity.com/docs/csms/ai-usage): token usage and budgets.
- [MCP server](https://www.evtivity.com/docs/integrations/mcp-server): connects AI agents to EVtivity with an API key.

The assistant works with these AI providers: Anthropic, OpenAI, Google Gemini, and DeepSeek. An administrator adds the provider keys in **Settings > AI > Providers and Keys**. The assistant itself is set up in **Settings > AI > Assistant** (see [Settings](https://www.evtivity.com/docs/csms/settings-ai)).

The conversation text, the data the assistant reads, and attached files are sent to the selected AI provider. This data leaves your deployment. Check the provider's data retention terms before you turn the assistant on.

> **Note:**
>
> **What the AI Provider Receives**
>
> The AI provider never receives stored credentials, such as passwords, API keys, secrets and station passwords. Card numbers and IBANs are cut to their last 4 characters. Support drafts, automatic insights, background workers and driver support also mask email addresses and phone numbers, and hash or shorten driver token ids. The assistant sends driver contact details as stored, only to users allowed to read them. Text you type and text files you attach are checked for keys and card numbers. Images and PDFs you attach are sent as they are.

## In This Section

- [Ask the AI Assistant](https://www.evtivity.com/docs/csms/ai-assistant-ask): Ask a question, attach files, read the answer, and confirm or reject a change the assistant proposes.
- [Explain a Record with AI](https://www.evtivity.com/docs/csms/ai-assistant-explain): Open the assistant about one station, session, refused authorization or reservation.
- [Draft a Support Reply with AI](https://www.evtivity.com/docs/csms/ai-support-draft): Let the AI draft a reply or an internal note for a support case, then review and send it yourself.
- [Use Your Own AI Provider Key](https://www.evtivity.com/docs/csms/ai-assistant-personal): Set your own provider, API key and model for the assistant on your profile.

## Permissions

| Permission | Allows |
|------------|--------|
| `aiAssistant:read` | Open the assistant and read your past conversations |
| `aiAssistant:write` | Start chats, send messages, attach files, rename and delete conversations, and confirm or reject proposed changes |

By default, administrators have both permissions, operators have both, and viewers have `aiAssistant:read`. A user with read access only sees past conversations and a note that starting a chat needs the write permission. Edit permissions per user on the [Users](https://www.evtivity.com/docs/csms/users) page.

The assistant runs every request as you. Each API call checks your permissions and your site access again, so the assistant cannot reach data or actions you lack.

## Open the Assistant

Click the AI button (sparkles icon) in the bottom-right corner of any CSMS page, or press Ctrl+K (Cmd+K on macOS). The button appears only when the assistant is turned on and has a provider with an API key, either in Settings or in your personal configuration.

On a wide screen the panel opens on the right side of the page. On a phone it fills the screen.

## Conversation History

Your conversations are saved and private to you. Open **Conversation history** in the panel to:

- Search conversations by title.
- Open a conversation to continue it.
- Rename a conversation.
- Delete a conversation and its attachments. This cannot be undone.

Click **New chat** to start over. Conversations are deleted automatically once they have had no activity for the retention period set in **Settings > Data Retention** (30 days by default). See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention).

## Limits

An administrator sets these in **Settings > AI > Usage and Limits**. They apply to every user and provider.

- **Requests per user per minute**: default 10.
- **Tokens per user per day**: default 2,000,000. 0 means no daily limit. The day runs from midnight to midnight UTC.
- **Tool calls per answer**: default 20. The assistant stops calling the API for that answer when it reaches the limit.

How long conversations are kept (default 30 days) is set in **Settings > Data Retention**.

Company and site monthly token budgets also apply. See [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage).

When you reach a limit, the assistant shows an error. Try again later.

The panel footer shows your tokens today against your daily budget.

When the AI provider account of the company is out of credit or quota, the assistant shows the `AI_PROVIDER_QUOTA_EXCEEDED` error. The error stays until an administrator adds credit or raises the quota at the provider. Administrators see a banner and get a notification. See [AI Alerts](https://www.evtivity.com/docs/csms/settings-ai#ai-alerts).

## Next Steps

- [Ask the AI Assistant](https://www.evtivity.com/docs/csms/ai-assistant-ask)
- [Explain a Record with AI](https://www.evtivity.com/docs/csms/ai-assistant-explain)
- [AI Settings](https://www.evtivity.com/docs/csms/settings-ai)
