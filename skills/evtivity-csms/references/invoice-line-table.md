Generated from https://www.evtivity.com/docs/csms/invoice-line-table. Do not edit.

# Invoice Line Table

Choose the columns of the invoice line table, their order, widths, alignment and number formats, what the Description column prints, and a custom text column.

On this page you set up the line table of an invoice template: which columns print, how wide they are, how their values look, and what each line describes.

## Overview

The line table lists what the invoice bills, one line per session, fee, or segment. Each [invoice template](https://www.evtivity.com/docs/csms/invoice-templates) sets its own table in the **Line Table Columns** and **Description Content** cards. The system templates print five columns: Description, Quantity, Unit Price, Tax Rate, and Amount.

No column is locked. The [invoice rules](https://www.evtivity.com/docs/csms/invoice-rules) check that the table keeps what your country requires, for example a tax rate per line.

## Columns

A table has 2 to 10 columns. You can add any of these, in any order:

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
| Custom Text | Your own cell text (see [Custom Text Column](#custom-text-column)) |

To change the columns:

1. Open the template and go to **Line Table Columns**.
2. Check **Print** for each column you want and clear it for the others.
3. Use **Move Up** and **Move Down** to set the order.
4. Open **Format** on a column to change its width, alignment, text, and number format.
5. Save the template.

## Column Format

| Setting | Values | Default |
|---|---|---|
| **Width** | **Auto**, or a weight from 1 to 10 (**Narrower**, **Wider**, **Auto Width**) | Auto |
| **Alignment** | **Left**, **Center**, **Right** | Left for text, right for numbers and amounts |
| **Bold** | Checked or cleared | Cleared |
| **Text Size** | **Normal** or **Small** | Normal |
| **Decimal Places** | **Standard**, or 0 to 4 (number columns) | Standard |
| **Show the Unit** | Prints the currency symbol, the percent sign, or kWh with the value (number columns) | On for amounts and the tax rate |
| **Caption** | The column caption per invoice language | The template label of the column |

How widths work: **Auto** keeps the standard width. A weight shares the table width by proportion: a column of 4 is twice as wide as a column of 2. Once one column has a weight, each **Auto** column counts with its standard weight.

Example: Description 6, Quantity 2, Amount 2. The Description column gets 6 / 10 of the width, the other two 2 / 10 each.

The save is refused when a column becomes too narrow: under about 8 mm for most columns, and about 32 mm for Description and Custom Text. Give that column a larger width or the others a smaller one.

Amounts never print fewer decimal places than the currency uses. With 0 decimal places on a EUR amount column, the column still prints 2. The Totals and the Tax Summary keep the amount format of the template.

## Description Content

**Description Content** sets what the Description column prints for each line, in order, joined by the **Separator** (at most 10 characters, spaces included). Empty parts are left out.

| Part | Prints |
|---|---|
| Item (Kind, Date and Energy) | What the line bills: the session with its date and kWh, the fee kind, or the idle minutes |
| Site and Station (Fleet Invoices) | The site and station of a fleet session line |
| Date, Energy (kWh), Site, Station, Unit, EVSE, Connector, Transaction ID, Tariff, Driver, RFID Card | That fact of the session |

The default is Item, then Site and Station, with ` · ` as the separator. On an English fleet invoice, a session line prints "Charging session", its date and its kWh, then the site and station of the session.

## Custom Text Column

The Custom Text column prints your own text in each line, with the facts of the line filled in.

1. Check **Print** for **Custom Text** in **Line Table Columns**.
2. Open **Format** and type the **Cell Text**. Use **Insert Variable** for a fact, for example `Ref. {{transactionId}}`.
3. Enter the **Caption** in each invoice language. It is "Reference" by default.
4. Save the template.

Variables: Transaction ID, Site, Station, Unit, EVSE, Connector, Energy (kWh), Tariff, Driver, RFID Card, Start Date, Start Time, End Date, and End Time. A line without the fact prints the variable empty. A variable that does not exist refuses the save.

## Next Steps

- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
- [Invoice Templates](https://www.evtivity.com/docs/csms/invoice-templates)
