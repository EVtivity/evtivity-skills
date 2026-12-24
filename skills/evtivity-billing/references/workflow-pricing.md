# Pricing groups and tariffs

Part of the evtivity-billing skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

1. Pricing > Create Pricing Group. Mark one group as default.
2. Create Tariff: per kWh, per minute, per session, idle fee per minute, reservation fee per minute, tax rate.
3. Assign the group on a driver, fleet, station or site Pricing tab. Priority: driver, fleet, station, site, default group (`references/pricing-assignment.md`).

Rules that trip agents:

- Tax rate is a fraction from 0 to 1. Enter `0.0825` for 8.25%.
- Whether prices include tax depends on Settings > Company Info > **Tariff prices are entered** (`company.taxBasis`). Changing it does not convert existing prices (`references/pricing-tax.md`).
- Restriction priorities: default 0, time 10, day and time 20, date range 30, holiday 40, energy threshold 50.
- Energy-threshold tariffs bill only with split billing (`pricing.splitBillingEnabled`, `references/pricing-split-billing.md`).
- A tariff referenced by any session cannot be deleted (`409 TARIFF_IN_USE`). Tariffs have no currency: the company currency applies.

Confirm: the group Schedule tab, and the station Pricing tab or `GET /v1/stations/<id>/active-tariff`.
