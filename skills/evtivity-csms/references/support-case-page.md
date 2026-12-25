Generated from https://www.evtivity.com/docs/csms/support-case-page. Do not edit.

# Support Case Page and Statuses

Messages, attachments, linked sessions and controls of a support case, with every status, category and priority.

The page of a support case holds its messages, files, linked sessions and controls. The tables below list every status, category and priority.

## Case Detail

Click any case in the list to open the detail page.

![Support case detail](https://www.evtivity.com/screenshots/csms/support-case-detail.png)

### Message Thread

The message thread shows all messages in chronological order. Operators can send two types of messages:

- **Public messages** - Visible to both the operator and the driver. The message box says "The driver sees this text."
- **Internal notes** - Visible to operators only. Marked with a distinct visual style.

System messages are automatically generated when the case status, priority, or assignment changes.

### Attachments

Attach files to any message. Click the paperclip icon when composing a message, select files, and send. The message goes out only with all its files. When one file is refused, nothing is sent, and the page names the file and the reason.

When you change an internal note into a message to the driver, the files you chose for the note are removed. They never go to the driver by mistake. Attachments need storage (see [Settings](https://www.evtivity.com/docs/csms/settings-storage)).

Allowed file types:

- Images (JPEG, PNG, WebP, GIF)
- PDF
- CSV, plain text, and log files
- JSON and JSONL

The maximum file size is the **Maximum attachment size (bytes)** limit in **Settings > AI > Usage and Limits** (10 MB by default).

The server checks every file before it stores it:

- It checks the file content against the declared type and refuses a mismatch.
- It re-encodes images and removes their metadata, such as camera and location data.
- It refuses encrypted PDFs and cuts text files to 2 MB.

Click an attachment to preview an image or download the file. A download always saves the file instead of opening it in the browser.

With a self-managed S3 bucket, add a CORS rule that allows `POST` from the CSMS origin. The browser uploads files straight to the bucket, and uploads fail without this rule. See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

### Linked Sessions

Link charging sessions to a case for context. The **Sessions** table in the case detail shows each linked session with its station, driver, status, and charged and refunded amounts. Add a session with the plus button above the table, or remove one in its row. When the case has a driver, the search offers only the sessions of that driver.

### Sidebar Controls

The right sidebar provides controls for:

- **Status** - Update the case status.
- **Priority** - Change the priority level.
- **Category** - Reclassify the case.
- **Assigned To** - Assign the case to an operator.

## Case Statuses

| Status | Description |
|--------|-------------|
| open | New case, not yet addressed |
| in_progress | Operator is working on the case |
| waiting_on_driver | Operator needs information from the driver |
| resolved | Issue has been resolved |
| closed | Case is closed |
| ai_assist | The driver AI handles the case (shown as **With the AI**). See [Driver AI Support](https://www.evtivity.com/docs/csms/support-case-driver-ai) |

## Case Categories

| Category | Description |
|----------|-------------|
| billing_dispute | Billing or payment disagreement |
| charging_failure | Session did not charge correctly |
| connector_damage | Physical damage to a connector |
| account_issue | Driver account problem |
| payment_problem | Payment processing failure |
| reservation_issue | Reservation-related problem |
| general_inquiry | General question or feedback |

## Case Priority

| Priority | Description |
|----------|-------------|
| low | Non-urgent, handle when available |
| medium | Standard priority (default for driver-created cases) |
| high | Requires prompt attention |
| urgent | Requires immediate attention |

## AI-Assisted Replies

When support AI is turned on in **Settings > AI > Support Drafts**, users with the `support:write` permission see an **AI Draft** button in the message input area. Check **Internal note** for a note to your team, or leave it unchecked for a reply to the customer. The draft streams into the message box. Click **Stop draft** to end it early. A **Sources** list shows the data the AI read. The AI reads only the case and its linked data, follows the driver's language in customer replies, and never changes anything or sends a message. See [AI Assistant](https://www.evtivity.com/docs/csms/ai-assistant) for details.

![Support case AI draft](https://www.evtivity.com/screenshots/csms/support-case-ai-draft.png)
