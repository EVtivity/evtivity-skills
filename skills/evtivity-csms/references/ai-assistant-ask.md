Generated from https://www.evtivity.com/docs/csms/ai-assistant-ask. Do not edit.

# Ask the AI Assistant

Ask a question, attach files, read the answer, and confirm or reject a change the assistant proposes.

At the end you have an answer from live data, and any change you asked for runs only after you confirm it.

## Before You Start

- You have the `aiAssistant:write` permission.
- The assistant is turned on and has a provider with an API key (see [AI Settings](https://www.evtivity.com/docs/csms/settings-ai#assistant)).
- The assistant panel is open. Click the AI button or press Ctrl+K (Cmd+K on macOS).

## Ask a Question

1. Type a question in the message box.
2. Press Enter or click **Send**.
3. The answer streams in as the model writes it. Click **Stop** to end it early. The partial answer is saved.

The assistant answers in your CSMS language unless you ask for another language. A new chat shows suggested prompts under **Try Asking**, chosen for the page you are on. Click one to send it.

Example questions:

- "How many stations are online right now?"
- "Show me the top 5 stations by energy delivered this month."
- "How does this week's revenue compare to last week?"
- "List all faulted stations with their error details."

### Answers

- **Steps**: each API call the assistant made appears as a collapsible step with its status and duration.
- **Sources**: when the answer draws on the EVtivity documentation, a **Sources** list below the answer links to the documentation pages and sections it cited. The links open in your language when the page has a translation. Answers without such sources show no list.
- **Copy**: click **Copy** to copy an answer. Code blocks have their own copy button.
- Answers render tables, lists, and code. Links open in a new tab and only trusted hosts are clickable. Images in answers are not loaded.
- Each answer shows the number of tokens it used.

![AI assistant answer with its steps](https://www.evtivity.com/screenshots/csms/ai-assistant-answer.png)

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Ctrl+K or Cmd+K | Open or close the panel |
| Enter | Send the message |
| Shift+Enter | Add a line |
| Up | Put your last message back in the message box (when the box is empty) |
| Esc | Stop the answer, or close the panel when nothing is streaming. A click outside the panel also closes it |

## Confirm Changes

The assistant reads data without asking. Any change, such as creating, updating, or deleting a record, stops the answer and shows a **Confirm This Change** card. The card shows what the change does and its **Details**. When a change applies to every station of a site or of a template, the card says so.

The **Details** of a maintenance window hold how many sessions it stops and how many reservations it cancels. When there are more by the time you confirm, nothing is saved.

- Click **Confirm** to run the change. The assistant then continues its answer.
- Click **Reject** to cancel it.

![Confirm this change card](https://www.evtivity.com/screenshots/csms/ai-assistant-confirm.png)

The assistant proposes one change at a time. A proposal expires after 5 minutes and then shows **Expired**. Ask again to get a new one.

Confirming a change needs a signed-in CSMS session. A client that uses an API key can reject a change but cannot confirm it (`AI_CONFIRMATION_REQUIRES_SESSION`).

Some actions are never available to the assistant, even with confirmation:

- settings and stored secrets
- API keys, sign-in and two-factor authentication, users and permissions
- the AI configuration itself
- payments, refunds, invoices, pricing, and free vend
- station credentials, certificates, network profiles, configuration variables, and firmware

Do these in the CSMS directly.

## Attachments

Click **Attach files**, drop files on the panel, or paste them into the message box. The assistant can read:

- Images (JPEG, PNG, WebP, GIF)
- PDF
- CSV, plain text, and log files
- JSON and JSONL (for example, OCPP message traces)

The maximum size and the number of files per message come from the AI limits in Settings (10 MB and 5 files by default). Attachments need storage (see [Settings](https://www.evtivity.com/docs/csms/settings-storage)).

Attachments go through the same checks as support case attachments. The server checks each file's content against its declared type and refuses a mismatch. It re-encodes images and removes their metadata (such as location data) before storing them. If the selected model cannot read a file type, the assistant says so instead of answering.

## Next Steps

- [Explain a Record with AI](https://www.evtivity.com/docs/csms/ai-assistant-explain)
- [Use Your Own AI Provider Key](https://www.evtivity.com/docs/csms/ai-assistant-personal)
- [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage)
