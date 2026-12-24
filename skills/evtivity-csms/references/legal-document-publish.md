Generated from https://www.evtivity.com/docs/csms/legal-document-publish. Do not edit.

# Write and Publish a Version

Edit the draft of a legal document, publish it, and choose whether drivers answer again.

At the end drivers see the new version, and they answer it again if you chose so.

## Before You Start

- You have the `legalDocuments:write` permission.
- You have access to all sites.
- The English text is ready. Every version needs English.

## Edit the Draft

Each document has at most one draft. Drivers never see a draft. A new draft starts from the text of the current version. Without a published version, a built-in document starts from the built-in template, and a document you added starts empty.

1. In **Draft**, pick a **Language**. The editor shows the text of that language. A language without text shows the note "This language has no text. Drivers who read in this language see the English text."
2. Edit the text.
3. Click **Save Draft**. The card shows "Draft saved" with the time.

To start over, click **Discard Draft** and confirm. The saved draft is deleted. The published version does not change.

### Text Formatting

Legal documents keep plain formatting only. These are kept: headings, paragraphs, bold, italic, underline, lists, tables, quotes, and links to `http`, `https` and `mailto` addresses. Everything else is removed when you save the draft, when you publish, and when the text is shown: inline styles, text colors, alignment, images, forms and scripts. Every driver sees the same text in the portal and the mobile app.

### When Another Admin Changed the Draft

When another admin saved, discarded or published the draft after you opened it, your save or publish is refused with "Another user changed this draft after you opened it. Reload the draft, then make your changes again." Nothing is saved or published. Click **Reload Draft** to load the current state, then make your changes again. Nobody overwrites another admin's work without seeing it.

## Publish a Version

1. Click **Publish** under the draft. Without English text, the editor says "Add the English text before you publish."
2. In **Publish Version**, enter the **Change Note**. Say what changed. The note shows in the version history and is required.
3. Under **Drivers**, choose:
   - **Drivers must accept again**: every driver answers the new version at their next sign-in or app start.
   - **Minor change, drivers are not asked**: for a typo or a layout fix. The new text applies to every driver at once.
4. Read the notice under the choice, then click **Publish**.

With **Drivers must accept again**, the notice states:

- How many active drivers will be asked, for example "120 active drivers will be asked to accept or acknowledge this document at their next sign-in or app start."
- That the portal and the app stay blocked for them until they answer, while charging with an RFID card continues.
- That the publish cannot be undone. A later version can only replace it.

While the document is set to **Show Only**, nobody is asked, whatever you choose. Drivers are always asked to answer the first version of a document that they must acknowledge or accept, because nobody has answered it yet. The version number counts up from 1.

![Publish Version dialog](https://www.evtivity.com/screenshots/csms/legal-document-publish.png)

### What You'll See

The new version shows at the top of **Versions**, and the current version line names it. The draft is cleared. Drivers who owe an answer see the acceptance step at their next sign-in or app start, or at their next action when they are already signed in. See [Legal Documents in the portal](https://www.evtivity.com/docs/portal/legal-documents).

## Placeholder Warnings

The built-in template holds placeholders in brackets, such as `[Company Name]`. The document warns you:

- While no version of a built-in document is published: "No version is published. The public page shows the built-in template, and drivers are not asked to accept anything until you publish a version."
- While no version of a document you added is published: "No version is published. Drivers do not see this document and are not asked to accept anything until you publish a version."
- While the current version still holds placeholders. The warning names each one.
- While the draft still holds placeholders. The warning names each one.

When the text you publish still holds placeholders, **Publish Version** lists them with "The text still contains these template placeholders. Drivers will see them as written." Check **Publish with the placeholders** to publish anyway, or close the dialog and replace them first. Without the check, the dialog says "Confirm that you want to publish the placeholders, or replace them first."

## Next Steps

- [Set the Driver Requirement](https://www.evtivity.com/docs/csms/legal-document-requirement)
- [Legal Documents](https://www.evtivity.com/docs/csms/legal-documents)
- [Legal Documents](https://www.evtivity.com/docs/portal/legal-documents)
