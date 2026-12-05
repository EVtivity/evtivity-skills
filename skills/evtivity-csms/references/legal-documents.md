Generated from https://www.evtivity.com/docs/csms/legal-documents. Do not edit.

# Legal Documents

Publish versions of the Terms of Service and the Privacy Policy, choose what drivers must do with each, and see who accepted which version.

On this page you publish the Terms of Service and the Privacy Policy that drivers see, and choose whether drivers must accept or acknowledge them.

## Overview

Drivers read two legal documents in the driver portal and the mobile app: the **Terms of Service** and the **Privacy Policy**. Each document has published versions. A published version never changes. A correction is a new version.

For each document you set what drivers must do with it: only see it, acknowledge it, or accept it. A driver who owes an answer sees an acceptance step after sign-in and can use the portal and the app only after answering. Charging with an RFID card continues while an answer is owed.

Open **Settings** > **Legal Documents**. The tab has a sub-tab for each document: **Terms of Service** and **Privacy Policy**.

![Legal Documents settings](https://www.evtivity.com/screenshots/csms/settings-legal-documents.png)

Each sub-tab shows, from top to bottom:

- The current version, for example "Version 3, published 2026-12-05 10:14 by Jane Smith". **System** names a version that the installation created.
- Warnings about missing or unfinished text (see [Placeholder Warnings](#placeholder-warnings)).
- **Driver Requirement**, what drivers must do with the document.
- **Draft**, the editor for the next version.
- **Versions**, every published version.

## Before You Start

- You need `legalDocuments:read` to view the documents and `legalDocuments:write` to change them. Admins hold both. Operators and viewers hold `legalDocuments:read` by default. See [Users and Permissions](https://www.evtivity.com/docs/csms/users).
- You need access to every site. The documents apply to the whole company, so a site-restricted user does not see the tab.
- Have the English text ready. Every version needs English. A language without its own text shows the English text.

## Driver Requirement

**Drivers Must** sets what drivers do with the document:

| Option | What drivers do |
|---|---|
| **Only See It** | Drivers can read the document, but they are never asked to accept or acknowledge it. |
| **Acknowledge It** | Drivers confirm that they have read the document before they use the portal or the app. |
| **Accept It** | Drivers agree to the document before they use the portal or the app. |

The defaults are **Accept It** for the Terms of Service and **Acknowledge It** for the Privacy Policy.

To change it:

1. Pick an option in **Drivers Must**.
2. Click **Save**.

A change from **Only See It** to **Acknowledge It** or **Accept It** opens **Change Driver Requirement**. Every driver who has not answered the current version is asked. The dialog shows how many active drivers that is. Click **Change Requirement** to confirm.

A change to **Only See It** asks nobody. The answers drivers already gave stay recorded.

## Edit the Draft

Each document has at most one draft. Drivers never see a draft. A new draft starts from the text of the current version, or from the built-in template when no version is published yet.

1. In **Draft**, pick a **Language**. The editor shows the text of that language. A language without text shows the note "This language has no text. Drivers who read in this language see the English text."
2. Edit the text.
3. Click **Save Draft**. The card shows "Draft saved" with the time.

To start over, click **Discard Draft** and confirm. The saved draft is deleted. The published version does not change.

When another admin saved the draft after you opened it, your save is refused with "Another user changed this draft after you opened it. Reload the draft, then make your changes again." Click **Reload Draft** to load their version, then make your changes again. Nobody overwrites another admin's draft without seeing it.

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

Drivers are always asked to answer the first version of a document that they must acknowledge or accept, whatever you choose, because nobody has answered it yet. The version number counts up from 1. When two admins publish at the same moment, one gets the next number and the other the number after it.

![Publish Version dialog](https://www.evtivity.com/screenshots/csms/legal-document-publish.png)

### What You'll See

The new version shows at the top of **Versions**, and the current version line names it. The draft is cleared. Drivers who owe an answer see the acceptance step at their next sign-in or app start, or at their next action when they are already signed in. See [Legal Documents in the portal](https://www.evtivity.com/docs/portal/legal-documents).

## Placeholder Warnings

The built-in template holds placeholders in brackets, such as `[Company Name]`. The sub-tab warns you:

- While no version is published: "No version is published. The public page shows the built-in template, and drivers are not asked to accept anything until you publish a version."
- While the current version still holds placeholders. The warning names each one.
- While the draft still holds placeholders. The warning names each one.

When the text you publish still holds placeholders, **Publish Version** lists them with "The text still contains these template placeholders. Drivers will see them as written." Check **Publish with the placeholders** to publish anyway, or close the dialog and replace them first.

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

Every answer is kept as a record: the driver, the document, the version, accepted or acknowledged, where (registration, driver portal or mobile app), the time, and the IP address and user agent of the device. Records never change. The driver page shows them on the **Legal** tab. See [Drivers](https://www.evtivity.com/docs/csms/drivers#legal).

Publishing a version, changing the requirement, and saving or discarding a draft are recorded in the **History** tab of Settings.

## Notes

- The public **Terms of Service** and **Privacy Policy** pages of the portal and the CSMS show the current version in the visitor's language, else the English text. Before the first version is published, they show the built-in template.
- Guest charging asks for one checkbox for both documents before the guest pays. See [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging#legal-documents).
- Drivers can download their data and delete their account, also while they owe an answer. See [Your Data and Account](https://www.evtivity.com/docs/portal/your-data).

## Next Steps

- [Drivers](https://www.evtivity.com/docs/csms/drivers#legal)
- [Legal Documents in the portal](https://www.evtivity.com/docs/portal/legal-documents)
- [Users and Permissions](https://www.evtivity.com/docs/csms/users)
