Generated from https://www.evtivity.com/docs/csms/legal-document-add. Do not edit.

# Add and Organize Legal Documents

Add your own legal documents, rename, reorder and archive them.

At the end your document is in the list, ready for its first version.

## Before You Start

- You have the `legalDocuments:write` permission.
- You have access to all sites.
- Fewer than 20 documents are active, the two built-in documents included.

## The Documents List

**Documents** lists the active documents in the order drivers see them. It shows the **Name**, **Key**, **Drivers Must** and **Current Version** of each, and a **Draft** badge while a draft is saved. Drivers see the documents in this order everywhere: at registration, in the acceptance step, in guest checkout and in Legal Information.

## Add a Document

1. Click **Add Document**.
2. Enter the name in the language of your dashboard, for example **Name (English)**. It is required. Add the names in the other languages later with **Rename**. Drivers who read in a language without a name see the English name, else the first name entered, else the key.
3. Check the **Key**. It is required. It follows the name until you edit it. A name without Latin letters, such as a Chinese name, suggests `document-1` (the next free number). The key is the address of the public page `/legal/<key>` in the driver portal, and it never changes after you save. Use 2 to 48 lower-case letters and digits, starting with a letter, with single hyphens or underscores between words.
4. Click **Add Document**.

![Legal Documents settings](https://www.evtivity.com/screenshots/csms/settings-legal-documents.png)

The new document starts at **Show Only** and comes last in the list. Drivers do not see it until you publish its first version.

Two keys are reserved: `terms-of-service` and `privacy-policy` are the addresses of the built-in documents, so a name such as "Terms of Service" suggests the key `terms-of-service-2`. A key that another document holds, archived documents included, cannot be used again.

At most 20 documents can be active, the two built-in documents included. At the limit, **Add Document** is disabled and the list says "At most 20 documents can be active. Archive a document before you add another one."

## Rename, Reorder and Archive

- **Rename**: open a document you added and click **Rename**. You set the name in every language, never the key. At least one language keeps a name.
- **Move Up** and **Move Down**: change the order drivers see.
- **Archive**: drivers no longer see the document and are not asked to accept or acknowledge it. Its versions and the drivers' answers are kept. An archived document is read-only: you cannot edit its draft, publish a version, rename it or change its requirement.

The **Terms of Service** and the **Privacy Policy** cannot be archived or renamed.

## Archived Documents

Archived documents are listed under **Archived Documents**. Open one to read its version history.

To bring one back, click **Unarchive**. The document comes back last in the order, with its versions and answers. When its requirement is not **Show Only**, the dialog shows how many active drivers will be asked to answer it again. Unarchiving counts toward the limit of 20 active documents.

## Next Steps

- [Write and Publish a Version](https://www.evtivity.com/docs/csms/legal-document-publish)
- [Set the Driver Requirement](https://www.evtivity.com/docs/csms/legal-document-requirement)
- [Legal Documents](https://www.evtivity.com/docs/portal/legal-documents)
