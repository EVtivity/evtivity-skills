Generated from https://www.evtivity.com/docs/csms/invoice-template-edit. Do not edit.

# Create and Edit an Invoice Template

Create a template, write its texts in each language, check it in the preview, and save it.

At the end your own template is saved and ready to use for invoices.

## Before You Start

- You have the `settings.invoiceTemplates:write` permission.
- You have access to all sites.
- The company country is set. The invoice rules use it. See [Company Settings](https://www.evtivity.com/docs/csms/settings-company).

## Create a Template

1. Click **New Template**.
2. Enter a **Name** and pick a template in **Start From**, for example Standard or Modern. The new template copies its current settings.
3. Click **New Template**. The template page opens on the **Editor** tab.

## Edit a Template

The editor shows the form on the left and the **Live Preview** on the right. On a narrow screen, switch between the **Edit** and **Preview** tabs. Each save adds a new revision. The page shows the current revision number. Invoices already issued keep their revision.

Every section below **Invoice Language** starts closed. Click the title of a section to open it, and click it again to close it. A closed section shows how many problems and warnings it holds in the picked language, so nothing stays hidden.

### Invoice Language

The **Invoice Language** picker at the top of the editor sets the language you edit: English, German, Spanish, Chinese (Simplified), or Chinese (Traditional). The labels, texts, column captions, and the live preview all show this language. The live preview header has the same picker, and both change together.

The picker starts in the language of the CSMS interface, or English when that is not an invoice language. It follows the interface language when you switch it, until you pick an invoice language yourself. Switching keeps the changes of every language, and **Save** saves all of them.

Problems and warnings show per language. The editor lists the ones of the picked language and those that apply to every language. A line under each list names the other languages that need fixes, for example "Other invoice languages need fixes too: German. Pick the language at the top of the editor." Both pickers mark each such language with its counts, for example "German (1 problem, 1 warning)".

![Invoice Language picker at the top of the editor](https://www.evtivity.com/screenshots/csms/invoice-template-language-picker.png)

### Labels and Texts

- **Labels** - the wording printed on the invoice, in the language of the [Invoice Language](#invoice-language) picker. Each field shows the standard wording as its placeholder. **Reset to Default** puts it back. Every label needs text in every language.
- **Texts** - the **Intro Text**, **Closing Text**, and **Footer Text** in the picked language, with bold, italic, and lists. **Insert Variable** adds the customer name, invoice number, issue date, service period, billed month, due date, total, company name, or fleet name. An empty footer text prints the PDF footer of [PDF branding](https://www.evtivity.com/docs/csms/settings-company#pdf-branding).
- **Exemption Note for 0% Tax** - prints on every invoice with a 0% line: under the tax summary, or under the line table when the tax summary is hidden. Name the exemption that applies. See [Exemption note](https://www.evtivity.com/docs/csms/invoice-rules#exemption-note).

### Save the Template

Click **Save**. A save that the template cannot pass is refused, with each reason under **Fix These Before Saving**:

- A missing item the invoice rules require.
- An invalid number pattern.
- A column that is too narrow.
- A variable that does not exist.
- An empty label.
- Seller details left to a missing letterhead.

Warnings under **Please Check** do not block the save. When a refused save names another language, pick it in [Invoice Language](#invoice-language) to see its reasons. A refused save opens every section that holds one of its reasons.

## Live Preview

The live preview shows the exact PDF the server renders for the unsaved template, with the real page breaks, fonts, letterhead, and QR code. It updates shortly after each change. The preview shows the language of the [Invoice Language](#invoice-language) picker, which also sits in the preview header. **Preview With** picks a sample invoice (driver, fleet, member, credit note, small invoice, or 40 lines) or a **Real Invoice** by its invoice number. A real invoice needs the `invoices:read` permission. **Download Test PDF** saves the shown PDF. The preview shows up to 10 pages. A preview is never stored and changes nothing.

## Next Steps

- [Invoice Template Settings](https://www.evtivity.com/docs/csms/invoice-template-settings)
- [Invoice Line Table](https://www.evtivity.com/docs/csms/invoice-line-table)
- [Fleet Invoice Template and Discount](https://www.evtivity.com/docs/csms/fleet-invoice-template)
