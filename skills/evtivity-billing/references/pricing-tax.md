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

Example with the gross setting: 20 kWh at €0.36 per kWh (incl. tax) and a tax rate of 19% costs exactly €7.20. The tax taken out is €1.15 and the net amount is €6.05.

Tax is computed exactly for each tax rate of a session and rounded half up to the cent once per rate. Example with the net setting: $3.60 at a tax rate of 8.75% has a tax of $0.32 (31.5 cents rounds up).

While you enter a price, the form shows the price on the other side of tax below the field, in the company currency. With the net setting it shows the gross price, for example `€0.357 incl. tax` for `0.30` at a tax rate of 19% in EUR. With the gross setting it shows the net price, for example `€0.3025 excl. tax` for `0.36`. The hint appears when the price and a tax rate above 0 are set.

Each session keeps the setting it started with. Changing the setting does not convert existing tariff prices: the CSMS asks for confirmation, and you re-enter each tariff price after saving.

Drivers see prices excluding or including tax depending on the price display setting (Settings > Company Info > **Prices in the driver portal**) and their own **Show prices** choice. See [Settings](https://www.evtivity.com/docs/csms/settings-company#price-display) and [Account management](https://www.evtivity.com/docs/portal/account). The display never changes the amount charged.

OCPP 2.1 stations that calculate the cost locally receive the driver's tariff in the `Authorize` response. See [Station Tariff (OCPP 2.1)](https://www.evtivity.com/docs/csms/station-tariff).

## Currency

Tariffs have no currency field. Every tariff is priced in the company currency, chosen under Settings > Company Info from the [supported currencies](https://www.evtivity.com/docs/csms/settings-company). Stripe charges in the same currency.

Changing the company currency does not relabel past sessions, payments, or invoices. They keep the currency they were billed in.

## Tax Rate Format

Enter the **Tax Rate (%)** in percent. For an 8.25% tax, enter `8.25`. Leave the field empty for no tax. The form asks once more before it saves a rate below 1 percent.

| Tax | Enter |
|-----|-------|
| No tax | Leave empty |
| 8.25% | `8.25` |
| 20% | `20` |

The API and exports take and return the rate as a fraction between 0 and 1, for example `0.0825`.

## Pricing Display

Drivers see each rate in the company currency, formatted for their language with 2 to 4 decimals, so a price such as `0.357` is not rounded. Prices are shown excluding or including tax as the price display setting and the driver's choice set. A note names the tax rate, for example "Prices include 19% tax". When all rate components are zero, the display shows "Free", whatever the tax rate.

The driver portal shows the prices that bill the session, before the driver starts:

- The prices that apply at that moment, each part by name: energy, charging time, start fee, idle fee with its free minutes, and the reservation fee for drivers who can reserve.
- The price that follows within 12 hours, for example "From 5:00 PM: $0.68/kWh".
- Every energy threshold price, for example "Above 100 kWh".
- The other times and days, behind a button such as **Show all prices (3 more periods)**.

Times are the local time of the site. With split billing on and tariffs with restrictions in the group, a note says the price can change during the session. Without split billing, a note says that the price at the start applies to the whole session.

## Next Steps

- [Company Settings](https://www.evtivity.com/docs/csms/settings-company)
- [Driver Invoices](https://www.evtivity.com/docs/csms/driver-invoices)
- [Split Billing](https://www.evtivity.com/docs/csms/pricing-split-billing)
