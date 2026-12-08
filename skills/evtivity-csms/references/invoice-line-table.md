Generated from https://www.evtivity.com/docs/csms/invoice-line-table. Do not edit.

# Invoice Line Table

Choose the columns of the invoice line table, their order, widths, alignment, text style and number formats, what the Description column prints, and up to five custom text columns.

On this page you set up the line table of an invoice template: which columns print, how wide they are, how their values look, and what each line describes.

## Overview

The line table lists what the invoice bills, one line per session, fee, or segment. Each [invoice template](https://www.evtivity.com/docs/csms/invoice-templates) sets its own table in the **Line Table Columns** and **Description Content** cards. The system templates print five columns: Description, Quantity, Unit Price, Tax Rate, and Amount.

No column is locked. The [invoice rules](https://www.evtivity.com/docs/csms/invoice-rules) check that the table keeps what your country requires, for example a tax rate per line.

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

## Column Format

Open **Format** on a column to change how it prints.

![Column Format section](https://www.evtivity.com/screenshots/csms/invoice-template-column-format.png)

| Setting | Values | Default |
|---|---|---|
| **Width** | **Auto**, or a weight from 1 to 10 (**Narrower**, **Wider**, **Auto Width**) | Auto |
| **Alignment** | **Left**, **Center**, **Right** | Left for text, right for numbers and amounts |
| **Bold** | Prints the column's cells in bold | Cleared |
| **Italic** | Prints the column's cells in italics. Chinese invoices print them upright, because the Chinese font has no italics. | Cleared |
| **Underline** | Underlines the text of the column's cells | Cleared |
| **Text Size** | **Normal** or **Small** | Normal |
| **Decimal Places** | **Standard**, or 0 to 4 (number columns) | Standard |
| **Show the Unit** | Prints the currency symbol, the percent sign, or kWh with the value (number columns) | On for amounts and the tax rate |
| **Caption** | The column caption in the language of the editor's **Invoice Language** picker | The template label of the column |

**Bold**, **Italic** and **Underline** apply to the cells. The header row keeps the style of the template.

### How Widths Work

An **Auto** column is as wide as the wider of its caption and its widest value on the invoice. EVtivity measures every value of every line in the font and style the column prints it in, before it draws the first page. Every page of an invoice has the same columns.

A weight shares the room the **Auto** columns leave, by proportion: a column of 4 is twice as wide as a column of 2.

When no column has a weight, the room left goes to the Description column, else to the first custom text column in print order, else to every column by its width. The table always spans the page.

When the columns do not fit the page, the text columns (Description and every custom text column) get narrower first and their text wraps, down to about 32 mm. When that is not enough, every **Auto** column gets narrower in proportion, down to about 8 mm, and its text wraps. Captions do not wrap while the table fits.

The width stepper starts from **Auto**: **Narrower** sets 4 and **Wider** sets 6. **Auto Width** sets the column back to **Auto**.

Example: Description 6, Quantity 2, Amount 2, and Tax Rate on **Auto**. The Tax Rate column takes the width of its caption or its widest value, whichever is wider. Description gets 6 / 10 of the room left, Quantity and Amount 2 / 10 each.

### Column Too Narrow

A column with a weight must stay at least about 8 mm wide, and Description and each custom text column at least about 32 mm. EVtivity checks the widths on rendered invoices, with the measured widths:

- In the live preview: as soon as the preview renders, the editor lists a column that is too narrow on the shown invoice under **The Live Preview Found Problems a Save Refuses**, for example "The Quantity column is too narrow at this width."
- When you save: EVtivity renders the sample driver invoice in every invoice language. A column that is too narrow in any of them refuses the save, with the same reason under **Fix These Before Saving**.

Give that column a larger width or the other columns a smaller one.

### Decimal Places

Amounts never print fewer decimal places than the currency uses. With 0 decimal places on a EUR amount column, the column still prints 2. The Totals and the Tax Summary keep the amount format of the template.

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
3. Enter the **Caption**. It is "Reference" by default. The field shows the language of the **Invoice Language** picker at the top of the editor. Pick each invoice language in turn and enter its caption. See [Invoice Language](https://www.evtivity.com/docs/csms/invoice-templates#invoice-language).
4. Save the template. A language without a caption refuses the save, and the picker marks that language with its problem count.

To add another custom text column, check **Print** for **Custom Text 2** and repeat steps 2 to 4. While fewer than five custom text columns print, the list offers one more, the first free one: Custom Text 2, then Custom Text 3, up to Custom Text 5.

A save problem names its column, for example "The Custom Text 3 column needs a cell text."

Variables: Transaction ID, Site, Station, Unit, EVSE, Connector, Energy (kWh), Tariff, Driver, RFID Card, Start Date, Start Time, End Date, and End Time. A line without the fact prints the variable empty. A variable that does not exist refuses the save.

## Next Steps

- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
- [Invoice Templates](https://www.evtivity.com/docs/csms/invoice-templates)
