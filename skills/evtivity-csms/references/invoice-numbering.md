Generated from https://www.evtivity.com/docs/csms/invoice-numbering. Do not edit.

# Invoice Numbering

Set the invoice and credit note number patterns of a template, with date tokens, a counter, counter resets, and a start number.

At the end new invoices and credit notes of the template get numbers in your own pattern.

## Before You Start

- You have the `settings.invoiceTemplates:write` permission.
- You have access to all sites.

## Overview

Each [invoice template](https://www.evtivity.com/docs/csms/invoice-templates) has an **Invoice Numbering** card with two patterns: **Invoice Number Pattern** and **Credit Note Number Pattern**. A pattern is text with tokens that EVtivity fills in when it issues the invoice. The counter, a reset rule, and a start number complete it.

The system templates use `INV-{YYYY}{MM}-{SEQ:4}` and `CN-{YYYY}{MM}-{SEQ:4}`, with no reset and start number 1. Their first invoice in March 2027 is `INV-202703-0001`. The counter continues across months.

## Pattern Tokens

| Token | Prints | Example |
|---|---|---|
| `{YYYY}` | The four-digit year | `2027` |
| `{YY}` | The two-digit year | `27` |
| `{MM}` | The two-digit month | `03` |
| `{DD}` | The two-digit day | `09` |
| `{SEQ}` | The counter, with no padding | `7` |
| `{SEQ:n}` | The counter, padded with zeros to at least n digits (n from 1 to 10) | `{SEQ:4}` prints `0007` |

The counter grows past its padding: `{SEQ:4}` prints `10000` after `9999`. Dates use the issue time in the system timezone.

A pattern must follow these rules:

- Letters, digits, and `-` `_` `/` `.` only, without spaces.
- Exactly one `{SEQ}` or `{SEQ:n}`.
- At most 50 characters at the longest values. EVtivity checks the pattern with a 10-digit counter.

## Counter Reset and Start Number

- **Counter Reset** - **Never**, **Every Year**, or **Every Month**. A yearly reset needs `{YYYY}` or `{YY}` in both patterns. A monthly reset needs a year token and `{MM}`. Then a reset can never repeat a number.
- **Start Number** - the first counter value of a new series and of each new period after a reset, from 1 to 999,999,999.

Example: the pattern `RE-{YYYY}-{SEQ:5}` with **Every Year** and start number 1 issues `RE-2027-00001`, `RE-2027-00002`, and so on. The first invoice of 2028 is `RE-2028-00001`.

## Set the Numbering of a Template

1. Open the template and go to the **Invoice Numbering** card.
2. Type the **Invoice Number Pattern**. The token buttons insert a token at the cursor.
3. Type the **Credit Note Number Pattern**.
4. Choose the **Counter Reset** and the **Start Number**.
5. Check **Next invoice number** and **Next credit note number** under the patterns.
6. Save the template.

![Editor tab of an invoice template with its settings on the left and the live preview on the right](https://www.evtivity.com/screenshots/csms/invoice-template-language-picker.png)

Invoices issued after the save use the new patterns. Issued invoices keep their numbers.

## How Numbers Stay Unique

- **Shared series** - templates with the same pattern, reset, and start number share one counter. Two templates with the same numbering therefore never issue the same number.
- **Overlap check** - the save is refused when a pattern could print a number that another template or an earlier series prints. The editor names a number both could print. Example: `RE-{YYYY}-{SEQ:4}` with **Never** already issued numbers, and another template uses `re-{YYYY}-{SEQ:4}` with **Every Year**. Both could print `RE-2027-0001`, because upper and lower case count as the same letters and the counters differ.
- **Used series** - a pattern that already issued numbers keeps blocking overlapping patterns after its template moves to another pattern. It also keeps its reset and start number. To change either, choose another pattern.
- **Both patterns of one template** - the invoice and credit note patterns must not print the same number, unless they are the same pattern. The same pattern shares one counter.
- **No lost numbers** - EVtivity takes the next number inside the issue of the invoice. When the issue fails, the number is given back, so the counter has no gaps.

## Troubleshooting

### The Save is Refused with an Overlap Message

Cause: the pattern could print a number that another template or an earlier series prints.
Check: read the example number and the other pattern in the message.
Fix: add a different prefix, for example `RE2-` instead of `RE-`, or use the same pattern, reset, and start number as the other template to share its counter.

### An Invoice is Refused with INVOICE_NUMBER_TAKEN

Cause: the number the pattern produced is already issued, for example by an invoice created before the pattern existed.
Check: search the invoice list for the number in the error.
Fix: change the pattern or its start number so that it continues after the issued numbers. No invoice is created, and the counter keeps its value.

### An Invoice is Refused with INVOICE_NUMBERING_INVALID

Cause: the saved pattern no longer passes the pattern rules.
Check: open the template. The **Invoice Numbering** card shows the problem.
Fix: correct the pattern and save the template. No invoice is issued until then.

Each refusal also fires the Grafana alert **Invoice Issue Refused**. See [Error Codes](https://www.evtivity.com/api-reference/error-codes).

## Next Steps

- [Line Table](https://www.evtivity.com/docs/csms/invoice-line-table)
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
