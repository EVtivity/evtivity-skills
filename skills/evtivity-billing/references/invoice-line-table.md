Generated from https://www.evtivity.com/docs/csms/invoice-line-table. Do not edit.

# Invoice Line Table

Choose the columns of the invoice line table, their order, widths, alignment, text style and number formats, what the Description column prints, and up to five custom text columns.

At the end the line table prints the columns you chose, in the order, width and format you set.

## Before You Start

- You have the `settings.invoiceTemplates:write` permission.
- You have access to all sites.

## Overview

The line table lists what the invoice bills, one line per session, fee, or segment. Each [invoice template](https://www.evtivity.com/docs/csms/invoice-templates) sets its own table in the **Line Table Columns** and **Description Content** cards. The system templates print five columns: Description, Quantity, Unit Price, Tax Rate, and Amount.

No column is locked. The [invoice rules](https://www.evtivity.com/docs/csms/invoice-rules) check that the table keeps what your country requires, for example a tax rate per line.

## In This Section

- [Line Table Column Format](https://www.evtivity.com/docs/csms/invoice-column-format): Every format setting of a line table column, and how the column widths are worked out.

## Columns

A table has 2 to 10 columns, custom text columns included. You can add any of these, in any order:

| Column | Prints |
|---|---|
| Description | What the line bills (see [Description Content](#description-content)) |
| Date, Start Time, End Time, Duration | The session times |
| Site, Station, Unit, EVSE, Connector | Where the session charged |
| RFID Card, Driver | Who charged |
| Energy (kWh), Price per kWh | The energy and its price |
| Quantity, Unit Price | The billed quantity and its price |
| Energy Fee, Time Fee, Session Fee, Idle Fee | The fee parts of the line |
| Amount, Tax Rate, Tax, Gross | The net amount, tax rate, tax amount, and gross amount |
| Transaction, Tariff | The transaction ID and the tariff name |
| Custom Text, Custom Text 2 to Custom Text 5 | Your own cell text (see [Custom Text Columns](#custom-text-columns)) |

To change the columns:

1. Open the template and click **Line Table Columns** to open the section.
2. Check **Print** for each column you want and clear it for the others.
3. Use **Move Up** and **Move Down** to set the order.
4. Open **Format** on a column to change its width, alignment, text, and number format.
5. Save the template.

![Column Format section](https://www.evtivity.com/screenshots/csms/invoice-template-column-format.png)

## Description Content

**Description Content** sets what the Description column prints for each line, in order, joined by the **Separator** (at most 10 characters, spaces included). Empty parts are left out.

| Part | Prints |
|---|---|
| Item (Kind, Date and Energy) | What the line bills: the session with its date and kWh, the fee kind, or the idle minutes |
| Site and Station (Fleet Invoices) | The site and station of a fleet session line |
| Date, Energy (kWh), Site, Station, Unit, EVSE, Connector, Transaction ID, Tariff, Driver, RFID Card | That fact of the session |

The default is Item, then Site and Station, with ` · ` as the separator. On an English fleet invoice, a session line prints "Charging session", its date and its kWh, then the site and station of the session.

## Custom Text Columns

A custom text column prints your own text in each line, with the facts of the line filled in. A table holds up to five: Custom Text, then Custom Text 2 to Custom Text 5. Each one has its own cell text, its own caption in each invoice language, and its own format.

1. Open **Line Table Columns** and check **Print** for **Custom Text**.
2. Open **Format** and type the **Cell Text**. Use **Insert Variable** for a fact, for example `Ref. {{transactionId}}`.
3. Enter the **Caption**. It is "Reference" by default. The field shows the language of the **Invoice Language** picker at the top of the editor. Pick each invoice language in turn and enter its caption. See [Invoice Language](https://www.evtivity.com/docs/csms/invoice-template-edit#invoice-language).
4. Save the template. A language without a caption refuses the save, and the picker marks that language with its problem count.

To add another custom text column, check **Print** for **Custom Text 2** and repeat steps 2 to 4. While fewer than five custom text columns print, the list offers one more, the first free one: Custom Text 2, then Custom Text 3, up to Custom Text 5.

A save problem names its column, for example "The Custom Text 3 column needs a cell text."

Variables: Transaction ID, Site, Station, Unit, EVSE, Connector, Energy (kWh), Tariff, Driver, RFID Card, Start Date, Start Time, End Date, and End Time. A line without the fact prints the variable empty. A variable that does not exist refuses the save.

## Next Steps

- [Line Table Column Format](https://www.evtivity.com/docs/csms/invoice-column-format)
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
- [Invoice Templates](https://www.evtivity.com/docs/csms/invoice-templates)
