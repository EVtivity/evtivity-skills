Generated from https://www.evtivity.com/docs/csms/roaming-tariffs. Do not edit.

# Publish Tariffs to Partners

Publish your tariffs and pricing groups to roaming partners as OCPI tariffs.

At the end partners receive your prices as OCPI tariffs.

Publish your tariffs and pricing groups to roaming partners as OCPI tariffs. A mapping selects what a partner receives. The OCPI tariff itself is generated from your pricing, so you never edit OCPI tariff JSON.

## Before You Start

- You have the `roaming:write` permission.
- Roaming is on under **Settings** > **Integrations & Features** > **Roaming** with **Enable Roaming (OCPI)**.
- The tariff or pricing group exists. See [Create Pricing Groups and Tariffs](https://www.evtivity.com/docs/csms/pricing-create).

## Create a Mapping

1. Navigate to **Roaming > Tariffs**.
2. Click **Create Mapping**.
3. Enter the **OCPI Tariff ID**.
4. Choose the **Partner**, or **All Partners**. A mapping for one partner replaces a mapping for all partners with the same OCPI tariff ID.
5. Under **Published From**, choose the source:
   - **Tariff** publishes the prices of one tariff at all times, without its restrictions.
   - **Pricing group** publishes every active tariff of the group with its time, day, date, holiday, and energy restrictions.
6. Click **Create**.

![Tariffs tab of the Roaming page with the OCPI tariff ID, source and partner of each mapping](https://www.evtivity.com/screenshots/csms/roaming-tariffs.png)

## Generated Tariffs

Partners receive each tariff generated from your pricing:

- **Prices excluding tax.** Published prices are always net. When tariff prices are entered including tax, they are converted to net with 4 decimals. Each price component carries the tariff tax rate as `vat`, a percentage (`19` for a rate of `0.19`). A rate of 0 omits `vat`.
- **Time per hour.** OCPI defines time prices per hour, so TIME is the per-minute price times 60. PARKING_TIME is the time price plus the idle fee, times 60.
- **Idle grace as `min_duration`.** A tariff with an idle fee gets two elements. The first has `min_duration` set to the idle grace period in seconds and PARKING_TIME at the time price plus the idle fee. The second is the same element without `min_duration` and with PARKING_TIME at the time price. OCPI counts `min_duration` from the session start, so the published price matches the bill exactly when the EV idles from the start. The CDR carries the billed amounts.
- **Holidays and date ranges** are published until they have ended in the last time zone (UTC-12), because a published tariff is not tied to one site. Partners apply the dates in each location's `time_zone`, and the CSMS bills them in the site's local date.
- **Exact steps.** `step_size` is 1 for every dimension, as the CSMS bills exact energy and time.
- **Reservation fees** become an element with a TIME component and the `RESERVATION` restriction.
- **OCPI 2.3.0** adds `tax_included`: `NO` when any tariff is taxed, `N/A` otherwise.
- **Company currency.** Tariffs carry the company currency.

Partners pull tariffs from `GET /ocpi/{version}/cpo/tariffs`. A pricing change, and every mapping create, update, or delete, is pushed to partners automatically. Assigning another pricing group to a site or station pushes its locations with the changed tariff IDs. Deleting a tariff or pricing group removes its mappings, and the CSMS asks the partners to delete those tariffs. A partner that was unreachable gets each change later.

## Connector Tariffs

Each connector lists the OCPI tariff ID that applies to it in `tariff_ids`, per partner. The station's pricing group is resolved as for a driver without an assignment (station, then site, then the default group). A mapping of that pricing group is used first, otherwise the mapping of the group's tariff that applies at that moment. Connectors at free-vend sites, and stations without a published tariff, carry no `tariff_ids`.

## Costs and Tax

Session and CDR costs use the OCPI price type of the partner's version:

| Version | Price fields |
|---------|--------------|
| 2.2.1 | `excl_vat` (net amount) and `incl_vat` (amount charged) |
| 2.3.0 | `before_taxes` (net amount) and `taxes`, one entry per tax rate with its percentage and amount |

A session billed across tariffs with different tax rates is split per rate. The **Cost (excl. tax)** columns on the Sessions and CDRs pages show the net amount, for your sessions and for those received from partners.

> **Warning:**
>
> `excl_vat` holds the net amount and `incl_vat` the charged amount. Check that your partner reads `incl_vat` as the charged amount.

## Next Steps

- [Publish Sites to Partners](https://www.evtivity.com/docs/csms/roaming-locations)
- [Roaming Sessions and CDRs](https://www.evtivity.com/docs/csms/roaming-cdrs)
- [Pricing](https://www.evtivity.com/docs/csms/pricing)
