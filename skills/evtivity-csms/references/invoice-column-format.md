Generated from https://www.evtivity.com/docs/csms/invoice-column-format. Do not edit.

# Line Table Column Format

Every format setting of a line table column, and how the column widths are worked out.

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

## How Widths Work

An **Auto** column is as wide as the wider of its caption and its widest value on the invoice. EVtivity measures every value of every line in the font and style the column prints it in, before it draws the first page. Every page of an invoice has the same columns.

A weight shares the room the **Auto** columns leave, by proportion: a column of 4 is twice as wide as a column of 2.

When no column has a weight, the room left goes to the Description column. Without one, it goes to the first custom text column in print order. Without either, it goes to every column by its width. The table always spans the page.

When the columns do not fit the page, the text columns (Description and every custom text column) get narrower first and their text wraps, down to about 32 mm. When that is not enough, every **Auto** column gets narrower in proportion, down to about 8 mm, and its text wraps. Captions do not wrap while the table fits.

The width stepper starts from **Auto**: **Narrower** sets 4 and **Wider** sets 6. **Auto Width** sets the column back to **Auto**.

Example: Description 6, Quantity 2, Amount 2, and Tax Rate on **Auto**. The Tax Rate column takes the width of its caption or its widest value, whichever is wider. Description gets 6 / 10 of the room left, Quantity and Amount 2 / 10 each.

## Column Too Narrow

A column with a weight must stay at least about 8 mm wide, and Description and each custom text column at least about 32 mm. EVtivity checks the widths on rendered invoices, with the measured widths:

- In the live preview: as soon as the preview renders, the editor lists a column that is too narrow on the shown invoice. It shows under **The Live Preview Found Problems a Save Refuses**, for example "The Quantity column is too narrow at this width."
- When you save: EVtivity renders the sample driver invoice in every invoice language. A column that is too narrow in any of them refuses the save, with the same reason under **Fix These Before Saving**.

Give that column a larger width or the other columns a smaller one.

## Decimal Places

Amounts never print fewer decimal places than the currency uses. With 0 decimal places on a EUR amount column, the column still prints 2. The Totals and the Tax Summary keep the amount format of the template.
