Generated from https://www.evtivity.com/docs/csms/legal-documents. Do not edit.

# Legal Documents

Publish versions of the Terms of Service, the Privacy Policy and the legal documents you add, choose what drivers must do with each, and see who accepted which version.

On this page you manage the legal documents that drivers see, publish their versions, and choose whether drivers must accept or acknowledge them.

## Overview

Drivers read legal documents in the driver portal and the mobile app. Every installation has two built-in documents, the **Terms of Service** and the **Privacy Policy**. You can add your own documents, for example charging rules or a fleet agreement. Each document has published versions. A published version never changes. A correction is a new version.

For each document you set what drivers must do with it: only see it, acknowledge it, or accept it. Every document starts at **Show Only**, so nobody is asked until you change it. A driver who owes an answer sees an acceptance step after sign-in and can use the portal and the app only after answering. Charging with an RFID card continues while an answer is owed.

Open **Settings** > **Legal Documents**. The tab shows the **Documents** list. Click a document to open it.

![Legal Documents settings](https://www.evtivity.com/screenshots/csms/settings-legal-documents.png)

## Before You Start

- You need `legalDocuments:read` to view the documents and `legalDocuments:write` to change them. Admins hold both. Operators and viewers hold `legalDocuments:read` by default. See [Users and Permissions](https://www.evtivity.com/docs/csms/users).
- You need access to every site. The documents apply to the whole company, so a site-restricted user does not see the tab.
- Have the English text ready. Every version needs English. A language without its own text shows the English text.

## Documents

**Documents** lists the active documents in the order drivers see them, with the **Name**, **Key**, **Drivers Must** and **Current Version** of each, and a **Draft** badge while a draft is saved. Drivers see the documents in this order everywhere: at registration, in the acceptance step, in guest checkout and in Legal Information.

### Add a Document

1. Click **Add Document**.
2. Enter the name in the language of your dashboard, for example **Name (English)**. It is required. Add the names in the other languages later with **Rename**. Drivers who read in a language without a name see the English name, else the first name entered, else the key.
3. Check the **Key**. It is required. It follows the name until you edit it. A name without Latin letters, such as a Chinese name, suggests `document-1` (the next free number). The key is the address of the public page `/legal/<key>` in the driver portal, and it never changes after you save. Use 2 to 48 lower-case letters and digits, starting with a letter, with single hyphens or underscores between words.
4. Click **Add Document**.

The new document starts at **Show Only** and comes last in the list. Drivers do not see it until you publish its first version.

Two keys are reserved: `terms-of-service` and `privacy-policy` are the addresses of the built-in documents, so a name such as "Terms of Service" suggests the key `terms-of-service-2`. A key that another document holds, archived documents included, cannot be used again.

At most 20 documents can be active, the two built-in documents included. At the limit, **Add Document** is disabled and the list says "At most 20 documents can be active. Archive a document before you add another one."

### Rename, Reorder and Archive

- **Rename**: open a document you added and click **Rename**. You set the name in every language, never the key. At least one language keeps a name.
- **Move Up** and **Move Down**: change the order drivers see.
- **Archive**: drivers no longer see the document and are not asked to accept or acknowledge it. Its versions and the drivers' answers are kept. An archived document is read-only: you cannot edit its draft, publish a version, rename it or change its requirement.

The **Terms of Service** and the **Privacy Policy** cannot be archived or renamed.

### Archived Documents

Archived documents are listed under **Archived Documents**. Open one to read its version history.

To bring one back, click **Unarchive**. The document comes back last in the order, with its versions and answers. When its requirement is not **Show Only**, the dialog shows how many active drivers will be asked to answer it again. Unarchiving counts toward the limit of 20 active documents.

## Open a Document

A document shows, from top to bottom:

- The current version, for example "Version 3, published 2026-12-05 10:14 by Jane Smith". **System** names a version that the installation created.
- Warnings about missing or unfinished text (see [Placeholder Warnings](#placeholder-warnings)).
- **Driver Requirement**, what drivers must do with the document.
- **Draft**, the editor for the next version.
- **Versions**, every published version.

Each document opens on its own page. Click **Back** to return to the list.

## Driver Requirement

**Drivers Must** sets what drivers do with the document:

| Option | What drivers do |
|---|---|
| **Show Only** | Drivers can read the document, but they are never asked to accept or acknowledge it. |
| **Acknowledge It** | Drivers confirm that they have read the document before they use the portal or the app. The checkbox reads "I have read the ..." |
| **Accept It** | Drivers agree to the document before they use the portal or the app. The checkbox reads "I accept the ..." |

Every document starts at **Show Only**: the two built-in documents on new installs and upgrades, and every document you add.

To change it:

1. Pick an option in **Drivers Must**.
2. Click **Save**.

A change that raises the requirement opens **Change Driver Requirement**: from **Show Only** to **Acknowledge It** or **Accept It**, or from **Acknowledge It** to **Accept It**. The dialog shows how many active drivers will be asked. Every driver who has not answered the current version is asked. When the requirement becomes **Accept It**, drivers who only acknowledged the document are asked too, because an acknowledgment does not count as acceptance. Click **Change Requirement** to confirm.

A change that lowers the requirement saves at once and asks nobody. The answers drivers already gave stay recorded.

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

## Versions

**Versions** lists every published version, newest first:

| Column | Shows |
|---|---|
| **Version** | The version number |
| **Published** | When it was published |
| **Published By** | The admin, or **System** |
| **Drivers** | **Asked Again** or **Minor Change** |
| **Change Note** | What changed |
| **Accepted By** | How many drivers accepted or acknowledged this version |

Click a row to open the version page. It shows the full text in each language (pick it in **Language**), the publish time and admin, the **Drivers** badge and the change note. A published version is read-only.

![Legal document version page](https://www.evtivity.com/screenshots/csms/legal-document-version.png)

## Driver Records

Every answer is kept as a record: the driver, the document, the version, accepted or acknowledged, where (registration, driver portal or mobile app), the time, and the IP address and user agent of the device. Records never change, also after the document is archived. The driver page shows them on the **Legal** tab. The IP address and user agent show only to users with access to every site. See [Drivers](https://www.evtivity.com/docs/csms/drivers#legal).

Adding, renaming, reordering, archiving and unarchiving a document, publishing a version, changing the requirement, and saving or discarding a draft are recorded in the **History** tab of Settings.

## Notes

- The public **Terms of Service** and **Privacy Policy** pages of the portal and the CSMS show the current version in the visitor's language, else the English text. Before the first version is published, they show the built-in template.
- A document you added has its public page at `/legal/<key>` in the driver portal once a version is published. An archived document has no public page.
- Guest charging asks for one checkbox that covers every document the guest must answer. See [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging#legal-documents).
- Drivers can download their data and delete their account, also while they owe an answer. See [Your Data and Account](https://www.evtivity.com/docs/portal/your-data).

## Next Steps

- [Drivers](https://www.evtivity.com/docs/csms/drivers#legal)
- [Legal Documents in the portal](https://www.evtivity.com/docs/portal/legal-documents)
- [Users and Permissions](https://www.evtivity.com/docs/csms/users)
