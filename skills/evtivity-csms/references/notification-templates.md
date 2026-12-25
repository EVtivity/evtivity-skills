Generated from https://www.evtivity.com/docs/csms/notification-templates. Do not edit.

# Notification Template Variables

The languages, money and receipt variables you can use in notification templates.

## Languages

Templates support five languages: English (`en`), German (`de`), Spanish (`es`), Simplified Chinese (`zh`), and Traditional Chinese (`zh-TW`). The system falls back to English if a translation is missing.

## Template Editor

The CSMS includes a WYSIWYG template editor. Click any template variable to insert it at the cursor position. Preview the rendered output before saving.

Available variables depend on the event type. Common variables include:

```bash
{{firstName}}
{{lastName}}
{{siteName}}
{{stationId}}
{{transactionId}}
{{energyFormatted}}
{{costFormatted}}
{{companyName}}
```

## Money in Templates

Money variables are formatted in the recipient's language and the record's currency, for example `$12.50` in English or `12,50 €` in German. The raw cents and currency stay available for custom templates.

| Event | Formatted variable | Raw variables |
|---|---|---|
| `session.Updated`, `session.Completed`, `session.Receipt` | `costFormatted` (includes tax) | `currentCostCents` or `finalCostCents`, `currency` |
| `session.PaymentReceived`, `payment.Complete`, `payment.Refunded`, `payment.FeeRefunded` | `amountFormatted` | `amountCents`, `currency` |
| `payment.CaptureFailed` | `amountFormatted` | |
| `session.IdlingStarted` | `idleFeeFormatted`, `taxRatePercent` | `idleFeePricePerMinute`, `currency` |
| `reservation.Cancelled` | `cancellationFeeFormatted` (includes tax, empty without a fee) | `cancellationFeeCents`, `currency`, and for a cancel by the system `portInUse`, `stationUnavailable`, `stationNoResponse` or `notAvailable`. Use with `{{#if}}`. |
| `reservation.Expired` | `noShowFeeFormatted` (the reservation fee charged, includes tax, empty without a fee) | `noShowFeeCents`, `currency` |
| `invoice.Sent` | `total` | `totalCents`, `currency` |
| `invoice.CreditNote` | `total` (the amount credited) | `totalCents`, `currency` |
| `invoice.MemberInvoice`, `invoice.MemberCreditNote`, `invoice.MemberOverdue` | `total` (the invoice total or the amount credited) | `totalCents`, `currency` |
| `fleet.CreditLimitWarning`, `fleet.CreditLimitReached` | `exposureFormatted` (open amount on account), `limitFormatted` | `exposureCents`, `limitCents`, `currency` |
| `invoice.FleetInvoice`, `invoice.FleetCreditNote`, `invoice.FleetOverdue` | `total` (the invoice total or the amount credited) | `totalCents`, `currency` |

Session costs always include tax. `costIncludesTax` is true when the cost contains tax, as stored with the session cost, and the default templates add "incl. tax" only inside `{{#if costIncludesTax}}`. A session whose tariffs charged no tax never reads "incl. tax". In `session.IdlingStarted`, `idleFeeFormatted` shows the idle fee as the recipient sees prices (with or without tax, see [Settings](https://www.evtivity.com/docs/csms/settings-company#price-display)), and `idleFeeIncludesTax` says which. Test fee text with `{{#if idleFeeFormatted}}`.

`energyFormatted` shows the energy in kWh in the recipient's language, for example `12.50 kWh`. In `invoice.Sent`, `isPaid` is true when the invoice is paid. Use it with `{{#if isPaid}}`.

## Receipt Variables

`session.Completed` and `session.Receipt` carry the tax and tariff lines stored with the final cost. Amounts are formatted like the other money variables.

| Variable | Meaning |
|---|---|
| `taxFormatted`, `taxCents` | Tax contained in the cost. `taxFormatted` is empty without tax. |
| `netFormatted` | Cost without tax. Empty without tax. |
| `taxRatePercent` | Tax rate in percent when all tax was charged at one rate. Empty otherwise. |
| `taxLinesFormatted` | Tax per rate when tax was charged at several rates, for example "7%: €0.11; 19%: €0.29". Empty otherwise. |
| `energyCostFormatted`, `timeCostFormatted`, `sessionFeeFormatted`, `idleCostFormatted`, `reservationFeeFormatted` | Energy cost, time cost, session fee, idle fee, and reservation holding fee, each with tax included, so they add up to the total. Empty when not billed. |
| `partiallyPaid` | True when the payment collected less than the cost, because the top-up above the hold was declined or was below the provider minimum charge. Use with `{{#if}}`. |
| `chargedFormatted`, `chargedCents` | Amount charged. |
| `unpaidFormatted`, `unpaidCents` | Amount still open. `unpaidCents` is `0` when fully paid. |

The default receipt emails list the tariff lines and the tax as table rows. When the payment collected less than the cost, they show what was charged and what is still open. The SMS templates keep the total only.
