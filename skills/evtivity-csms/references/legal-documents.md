Generated from https://www.evtivity.com/docs/csms/legal-documents. Do not edit.

# Legal Documents

Publish versions of the Terms of Service, the Privacy Policy and the legal documents you add, choose what drivers must do with each, and see who accepted which version.

Drivers read legal documents in the driver portal and the mobile app. Every installation has two built-in documents, the **Terms of Service** and the **Privacy Policy**. You can add your own documents, for example charging rules or a fleet agreement. Each document has published versions. A published version never changes. A correction is a new version.

For each document you set what drivers must do with it: only see it, acknowledge it, or accept it. Every document starts at **Show Only**, so nobody is asked until you change it. A driver who owes an answer sees an acceptance step after sign-in and can use the portal and the app only after answering. Charging with an RFID card continues while an answer is owed.

Open **Settings** > **Legal Documents**. The tab shows the **Documents** list. Click a document to open it.

![Legal Documents settings](https://www.evtivity.com/screenshots/csms/settings-legal-documents.png)

## In This Section

- [Add and Organize Legal Documents](https://www.evtivity.com/docs/csms/legal-document-add): Add your own legal documents, rename, reorder and archive them.
- [Set the Driver Requirement](https://www.evtivity.com/docs/csms/legal-document-requirement): Choose whether drivers only see a legal document, acknowledge it, or accept it.
- [Write and Publish a Version](https://www.evtivity.com/docs/csms/legal-document-publish): Edit the draft of a legal document, publish it, and choose whether drivers answer again.

## Before You Start

- You need `legalDocuments:read` to view the documents and `legalDocuments:write` to change them. Admins hold both. Operators and viewers hold `legalDocuments:read` by default. See [Users and Permissions](https://www.evtivity.com/docs/csms/users).
- You need access to every site. The documents apply to the whole company, so a site-restricted user does not see the tab.
- Have the English text ready. Every version needs English. A language without its own text shows the English text.

## Open a Document

A document shows, from top to bottom:

- The current version, for example "Version 3, published 2026-12-05 10:14 by Jane Smith". **System** names a version that the installation created.
- Warnings about missing or unfinished text (see [Placeholder Warnings](https://www.evtivity.com/docs/csms/legal-document-publish#placeholder-warnings)).
- **Driver Requirement**, what drivers must do with the document.
- **Draft**, the editor for the next version.
- **Versions**, every published version.

Each document opens on its own page. Click **Back** to return to the list.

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

Every answer is kept as a record: the driver, the document, the version, accepted or acknowledged, where (registration, driver portal or mobile app), the time, and the IP address and user agent of the device. Records never change, also after the document is archived. The driver page shows them on the **Legal** tab. The IP address and user agent show only to users with access to every site. See [Drivers](https://www.evtivity.com/docs/csms/driver-page#legal).

Adding, renaming, reordering, archiving and unarchiving a document, publishing a version, changing the requirement, and saving or discarding a draft are recorded in the **History** tab of Settings.

## Notes

- The public **Terms of Service** and **Privacy Policy** pages of the portal and the CSMS show the current version in the visitor's language, else the English text. Before the first version is published, they show the built-in template.
- A document you added has its public page at `/legal/<key>` in the driver portal once a version is published. An archived document has no public page.
- Guest charging asks for one checkbox that covers every document the guest must answer. See [Guest Charging](https://www.evtivity.com/docs/portal/guest-checkout#legal-documents).
- Drivers can download their data and delete their account, also while they owe an answer. See [Your Data and Account](https://www.evtivity.com/docs/portal/your-data).

## Next Steps

- [Drivers](https://www.evtivity.com/docs/csms/driver-page#legal)
- [Legal Documents in the portal](https://www.evtivity.com/docs/portal/legal-documents)
- [Users and Permissions](https://www.evtivity.com/docs/csms/users)
