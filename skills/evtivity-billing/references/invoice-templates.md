Generated from https://www.evtivity.com/docs/csms/invoice-templates. Do not edit.

# Invoice Templates

Shape the invoice and credit note PDFs with templates, assign them to fleets and drivers, and check each change in a live preview.

Invoice templates shape the invoice and credit note PDFs: style, colors, font, number format, page number, seller and recipient details, body blocks, line table, labels and texts per language, and an optional letterhead. A template also sets the invoice and credit note number patterns and the invoice rules it is checked against. EVtivity still computes every amount, tax rate and tax amount.

Open the templates from **Settings** > **Payment** > **Invoices** > **Invoice Templates** > **Manage Templates**, or open the Invoices sub-tab directly at `/settings?tab=payment&sub=invoices`.

The list shows each template with its style, revision, status, and when it was updated. Two system templates come with every installation: **Standard** (Classic style) and **Modern** (Modern style). Standard is the default until you make another template the default. Check **Show Archived** to list archived templates too.

Every invoice uses the template assigned to its fleet or driver, else the default template. A fleet invoice, the fleet's member invoices, and their credit notes use the fleet's template. A driver invoice uses the driver's template. See [Fleets](https://www.evtivity.com/docs/csms/fleet-invoice-template) and [Drivers](https://www.evtivity.com/docs/csms/driver-invoice-setup#invoice-template). An issued invoice keeps the template revision, seller details, bank details, logo, and footer it was issued with, so its PDF never changes.

The template pages cover these topics:

- [Invoice Numbering](https://www.evtivity.com/docs/csms/invoice-numbering) - the number patterns, counter resets, and how numbers stay unique.
- [Line Table](https://www.evtivity.com/docs/csms/invoice-line-table) - the columns, their widths and formats, the description, and up to five custom text columns.
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules) - the per-country rules every template and every issued invoice is checked against.
- [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing) - structured e-invoices made from issued invoices.

## In This Section

- [Create and Edit an Invoice Template](https://www.evtivity.com/docs/csms/invoice-template-edit): Create a template, write its texts in each language, check it in the preview, and save it.
- [Invoice Template Settings](https://www.evtivity.com/docs/csms/invoice-template-settings): Every style, block, seller, recipient and page number setting of an invoice template.
- [Add a Letterhead](https://www.evtivity.com/docs/csms/invoice-template-letterhead): Print your own PDF letterhead under the invoices of a template.

## Before You Start

- You need the `settings.invoiceTemplates:read` permission to view templates and `settings.invoiceTemplates:write` to change them, with access to all sites.
- Set the company country in **Settings** > **Company**. The invoice rules use it. See [Company Info](https://www.evtivity.com/docs/csms/settings-company).
- Uploading a letterhead needs file storage. See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

## Default, Archive, and History

- **Make Default** makes the template the default of every invoice without an assigned template.
- **Archive** hides the template from new assignments. Issued invoices keep it. The default template, the system templates, and a template that a fleet or driver uses cannot be archived. The page shows how many fleets and drivers use it. **Restore** brings an archived template back.
- The **History** tab lists who created the template, saved each revision, changed the default, archived, or restored it.

## Exemption Note Missing Banner

The Invoice Templates page shows a red **Exemption Note Missing** banner when both of these are true:

- An active tariff bills at 0% tax.
- A template that issues invoices lacks, in at least one language, the exemption note its invoice rules require.

A template issues invoices when it is the default or assigned to a fleet or driver. The banner names each template. Invoices still issue, and each one fires the Grafana alert **Invoice Issued Without Exemption Note**. Open each template and add the note in every invoice language.

## Next Steps

- [Invoice Numbering](https://www.evtivity.com/docs/csms/invoice-numbering)
- [Line Table](https://www.evtivity.com/docs/csms/invoice-line-table)
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
