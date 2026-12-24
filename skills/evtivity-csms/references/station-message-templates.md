Generated from https://www.evtivity.com/docs/csms/station-message-templates. Do not edit.

# Station Message Templates

The template editor, variables, settings and tax note of the messages on station screens.

This page lists what you can set for the automatic messages on station screens. For when EVtivity sends them, see [How EVtivity Updates Station Screens](https://www.evtivity.com/docs/basics/evtivity-station-screens).

## The Editor

Operators edit templates in **Settings -> Integrations & Features -> Messages**. The page is a two-pane editor:

- The left pane lists the [eight states](https://www.evtivity.com/docs/basics/evtivity-station-screens#the-six-slots-evtivity-manages) and 12 event messages, such as **Payment Failed** and **Unauthorized**. Click one to edit its template.
- The right pane shows the **Template Language** select, the template body, a variable picker filtered by state, and a live preview of the compiled output.

Each state has a template per language: English, German, Spanish, Simplified Chinese, and Traditional Chinese. Stations show the templates in their site's display language, else the company display language.

Every default state template starts with `{{brandLine}}`, the brand line setting. When it is empty, the line is left out. The default templates keep related text on one line, such as `Contact support {{supportPhone}}`, and do not show the station ID. Add `{{stationOcppId}}` to a template to show it. Variables include `{{brandLine}}`, `{{companyName}}`, `{{stationOcppId}}`, `{{energyKwh}}`, `{{powerKw}}`, `{{costFormatted}}`, and `{{elapsedFormatted}}`, plus computed helpers like `{{pricingDisplay}}`, which renders the active tariff in compact (`€0.30/kWh + €0.02/min`) or standard (`Energy: €0.30/kWh | Time: €0.02/min | Session: €2.00`) format depending on `stationMessage.pricingFormat`. Amounts are formatted in the company currency and the display language before they reach the template, so the body just references the variable. `{{elapsedFormatted}}` is the charging time in the display language: `1h 5m` in English and `1 Std., 5 Min.` in German.

A line that is empty after the variables are filled in is left out, so an empty variable never leaves a blank line. `Contact support {{supportPhone}}` shows `Contact support` alone when no support phone is set.

Templates accept a limited set of Handlebars features: variables such as `{{energyKwh}}`, comments, and `{{#if}}` and `{{#unless}}` blocks on a single variable with an optional `{{else}}`. Helpers with arguments, partials, other blocks such as `{{#each}}`, parent paths (`../`) and `@` variables are not allowed. Saving a template that uses anything else is refused with the reason, and the preview stays empty for it.

The same tab surfaces these system-wide settings:

- `stationMessage.enabled` - master toggle for the pipeline. When off, no slots are pushed. It is off by default: station screens stay unchanged until an operator turns on **Enable Station Messages**.
- `stationMessage.brandLine` - optional brand text for the `{{brandLine}}` first line of every state. When it is blank, the screens show no brand line. To show the company name, enter it here.
- `stationMessage.charging.refreshSeconds` - how often the Charging slot is re-rendered while a transaction is active. Lower values increase OCPP traffic.
- `stationMessage.language` - the default **Display Language** of the station screens (default `en`). It picks the template language and formats prices, numbers, the tax rate, times, and the elapsed time. A site can override it with **Station Display Language** on its Details tab, for operators that run sites in several languages. The currency and price display stay company-wide.

## Prices and the Tax Note

Prices on station screens follow the company price display setting (Settings > Company Info > **Prices in the driver portal**). Drivers cannot override it on a station, because the screen is public. With **Including tax (gross)**, every unit price includes the tariff tax rate. EU operators set gross: the EU Price Indication Directive 98/6/EC and national rules such as the German PAngV require the gross price at the point of sale. Unit prices show 2 to 4 decimals, so a gross price such as `0.357` is not rounded. Session costs (`{{costFormatted}}`) always include tax.

| Variable | States | Value |
|---|---|---|
| `pricingDisplay` | Available | One-line price summary, net or gross, in the display language. No tax text. |
| `energyPrice` | Available | Price per kWh as shown, without a unit |
| `timePrice` | Available | Price per charging minute as shown |
| `sessionFee` | Available | Fee per session as shown |
| `idleFee` | Available | Idle fee per minute as shown |
| `taxRatePercent` | Available, Suspended | Tax rate without the percent sign (`19`, `8.25`, `7,5` in German). Empty when the tariff has no tax. |
| `pricesIncludeTax` | Available, Suspended | True when the shown prices include tax (tax above 0 and price display gross) |
| `idleFeeRate` | Suspended | Idle fee per minute as shown, with the unit |

The tax note is template text, so you word it for your jurisdiction. The English default is:

```handlebars
{{#if taxRatePercent}}{{#if pricesIncludeTax}}incl.{{else}}excl.{{/if}} {{taxRatePercent}}% tax{{/if}}
```

It renders as `incl. 19% tax` or `excl. 19% tax`. The German default renders `inkl. 19 % MwSt.` or `zzgl. 19 % MwSt.`.

The preview renders a sample tariff through the same code that renders station screens. It uses the company currency, the price display, and the template language. The sample tariff is 0.30 per kWh, 0.02 per minute, 0.10 per idle minute and 19% tax.
