Generated from https://www.evtivity.com/docs/csms/legal-document-requirement. Do not edit.

# Set the Driver Requirement

Choose whether drivers only see a legal document, acknowledge it, or accept it.

At the end drivers see, acknowledge or accept the document as you chose.

## Before You Start

- You have the `legalDocuments:write` permission.
- You have access to all sites.

## Requirement Options

**Drivers Must** sets what drivers do with the document:

| Option | What drivers do |
|---|---|
| **Show Only** | Drivers can read the document, but they are never asked to accept or acknowledge it. |
| **Acknowledge It** | Drivers confirm that they have read the document before they use the portal or the app. The checkbox reads "I have read the ..." |
| **Accept It** | Drivers agree to the document before they use the portal or the app. The checkbox reads "I accept the ..." |

Every document starts at **Show Only**: the two built-in documents on new installs and upgrades, and every document you add.

## Change the Requirement

1. Pick an option in **Drivers Must**.
2. Click **Save**.

![Legal Documents settings](https://www.evtivity.com/screenshots/csms/settings-legal-documents.png)

A change that raises the requirement opens **Change Driver Requirement**: from **Show Only** to **Acknowledge It** or **Accept It**, or from **Acknowledge It** to **Accept It**. The dialog shows how many active drivers will be asked. Every driver who has not answered the current version is asked. When the requirement becomes **Accept It**, drivers who only acknowledged the document are asked too, because an acknowledgment does not count as acceptance. Click **Change Requirement** to confirm.

A change that lowers the requirement saves at once and asks nobody. The answers drivers already gave stay recorded.

## Next Steps

- [Write and Publish a Version](https://www.evtivity.com/docs/csms/legal-document-publish)
- [Driver Page](https://www.evtivity.com/docs/csms/driver-page)
- [Legal Documents](https://www.evtivity.com/docs/portal/legal-documents)
