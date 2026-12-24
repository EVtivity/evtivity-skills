Generated from https://www.evtivity.com/docs/csms/pricing-tax. Do not edit.

# Prices, Tax and Currency

How tariff prices relate to tax, how the tax is rounded, and what drivers see.

This page explains how tariff prices, tax and currency work together.

## Prices and Tax

Every session cost includes tax. How tariff prices are entered depends on the **Tariff prices are entered** setting (`company.taxBasis`) under Settings > Company Info:

| Setting | Tariff prices | How a session is billed |
|---------|---------------|-------------------------|
| **Excluding tax (net)** (default) | Exclude tax. Labels read "excl. tax". | The cost calculator adds the tariff tax rate to the net cost. |
| **Including tax (gross)** | Include tax. Labels read "incl. tax". | Each billed line is the gross unit price times the quantity, rounded to the cent. The tax it contains is taken out. |

Example with the gross setting: 20 kWh at €0.36 per kWh (incl. tax) and a tax rate of `0.19` costs exactly €7.20. The tax taken out is €1.15 and the net amount is €6.05.

Tax is computed exactly for each tax rate of a session and rounded half up to the cent once per rate. Example with the net setting: $3.60 at a tax rate of `0.0875` has a tax of $0.32 (31.5 cents rounds up).

While you enter a price, the form shows the price on the other side of tax below the field, in the company currency. With the net setting it shows the gross price, for example `€0.357 incl. tax` for `0.30` at a tax rate of `0.19` in EUR. With the gross setting it shows the net price, for example `€0.3025 excl. tax` for `0.36`. The hint appears when the price and a tax rate above 0 are set.

Each session keeps the setting it started with. Changing the setting does not convert existing tariff prices: the CSMS asks for confirmation, and you re-enter each tariff price after saving.

Drivers see prices excluding or including tax depending on the price display setting (Settings > Company Info > **Prices in the driver portal**) and their own **Show prices** choice. See [Settings](https://www.evtivity.com/docs/csms/settings-company#price-display) and [Account management](https://www.evtivity.com/docs/portal/account). The display never changes the amount charged.

OCPP 2.1 stations that calculate the cost locally receive the driver's tariff in the `Authorize` response. See [Station Tariff (OCPP 2.1)](https://www.evtivity.com/docs/csms/station-tariff).

## Currency

Tariffs have no currency field. Every tariff is priced in the company currency, chosen under Settings > Company Info from the [supported currencies](https://www.evtivity.com/docs/csms/settings-company). Stripe charges in the same currency.

Changing the company currency does not relabel past sessions, payments, or invoices. They keep the currency they were billed in.

## Tax Rate Format

Tax rate is a decimal fraction between 0 and 1, not a percent. For an 8.25% tax, enter `0.0825`. The system rejects values greater than 1.0 to catch the common data-entry mistake of typing a percent value (for example, `8.25`).

Examples:

| Tax | Enter |
|-----|-------|
| 0% | `0` |
| 8.25% | `0.0825` |
| 20% | `0.2` |
| 100% | `1.0` |

## Pricing Display

Drivers see each rate in the company currency, formatted for their language with 2 to 4 decimals, so a price such as `0.357` is not rounded. Prices are shown excluding or including tax as the price display setting and the driver's choice set. A note names the tax rate, for example "Prices include 19% tax". When all rate components are zero, the display shows "Free", whatever the tax rate.

The Portal pricing display also returns the resolved tariff's restrictions and renders a one-line summary below the rate, for example "Mon, Tue, Wed 09:00-17:00" or "Holiday rate". This makes time-of-day and holiday tariffs visible to drivers before they start a session. For a time or day restriction the summary names the site's timezone, for example "Times in Europe/Berlin". With split billing on and tariffs with restrictions in the group, a note says the price can change during the session.

## Next Steps

- [Company Settings](https://www.evtivity.com/docs/csms/settings-company)
- [Driver Invoices](https://www.evtivity.com/docs/csms/driver-invoices)
- [Split Billing](https://www.evtivity.com/docs/csms/pricing-split-billing)
