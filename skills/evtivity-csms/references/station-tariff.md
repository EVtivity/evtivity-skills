Generated from https://www.evtivity.com/docs/csms/station-tariff. Do not edit.

# Station Tariff (OCPP 2.1)

Send the tariff to OCPP 2.1 stations, so the station shows prices and costs.

OCPP 2.1 stations that calculate the cost locally receive the driver's tariff in the `Authorize` response. The station tariff describes the prices the CSMS bills with. The CSMS bill is the amount charged.

- **Prices excluding tax.** Prices are net (converted with 4 decimals when prices are entered including tax), each with the tax rate as a percentage (`19` for a rate of `0.19`), as the OCPP 2.1 schema defines.
- **Time for the whole session.** `chargingTime` carries the time price. `idleTime` carries the time price and, from `minIdleTime`, the time price plus the idle fee. `minIdleTime` is the idle grace period in seconds.
- **Fees.** `fixedFee` is the session fee. `reservationTime` is the reservation fee per minute.
- **Group tariffs under split billing.** With split billing on, the station gets every active tariff of the session's pricing group, in resolution order with the default tariff last, each with its conditions: energy thresholds as `minEnergy`, time windows as `startTimeOfDay` and `endTimeOfDay`, days as `dayOfWeek`, and date ranges and holidays as `validFromDate` and `validToDate` in the site's local date. A day window past midnight is sent as two windows on the same day, for example `Fri 22:00-06:00` as Friday 00:00-06:00 and Friday 22:00-24:00. Without split billing the station gets the session's tariff alone.
- **Limits.** The station gets the session's tariff alone when it reports no condition support (`TariffCostCtrlr.ConditionsSupported`), when the group's tariffs have different tax rates, or when a price field needs more elements than the station's `TariffCostCtrlr.MaxElements`. A station without condition support gets no idle fee element when there is an idle grace period, because it cannot keep the first idle minutes free. The CSMS still bills the idle fee.
- **Tariff ID.** The `tariffId` is derived from the tariff content, so a changed tariff gets a new ID. `validFrom` is never sent.

When split billing moves a session to another tariff, at a time window or an energy threshold, the CSMS sends `ChangeTransactionTariff` to an online station that reports local cost calculation (`TariffCostCtrlr.Enabled`) when the station's tariff no longer describes the session. A station that holds the group's tariffs with their conditions moves to the new window by itself, so nothing is sent.

The station reports its tariff ID and its cost in its `TransactionEvent` messages. The CSMS stores both and compares the station's total with the bill when the session ends. See [Sessions](https://www.evtivity.com/docs/csms/sessions).

- **AC and DC tariffs.** A station whose EVSEs are all AC or all DC gets that kind's tariff. A station with AC and DC EVSEs whose prices differ gets the AC prices with `evseKind` AC, the DC prices with `evseKind` DC, and the AC and DC default as the fallback. A station without condition support gets no tariff in the `Authorize` response, and the session's tariff follows with `ChangeTransactionTariff` after the transaction starts.
