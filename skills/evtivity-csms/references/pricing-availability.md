Generated from https://www.evtivity.com/docs/csms/pricing-availability. Do not edit.

# Charging Type and Site Availability

Set a tariff for AC or DC charging, for chosen sites, or with a current limit and a load priority.

Every tariff has a **Charging Type** and, in driver and fleet pricing groups, a **Site Availability**. Both are set in the tariff form next to the prices.

![Create tariff with charging type and site availability](https://www.evtivity.com/screenshots/csms/tariff-create.png)

## Charging Type

- **AC and DC** (the default) applies to every session.
- **AC** applies only on EVSEs whose connectors are AC (Type 1, Type 2 and other AC sockets).
- **DC** applies only on EVSEs whose connectors are DC (CCS1, CCS2, CHAdeMO, MCS). NACS, GB/T and Tesla connectors are DC above 22 kW and AC at 22 kW or less, so their maximum power is required.
- An EVSE that has both AC and DC connectors uses the kind of the connector the station reports for the session. Until the station names the connector, only the group's tariffs set to AC and DC apply, not the AC-only or DC-only ones. When it names the connector later, the session is priced from its start with that connector's tariff.
- The default tariff is always AC and DC. A group can hold the default next to an AC and a DC tariff without restrictions, for example AC 0.30 and DC 0.60 per kWh.

## Site Availability

- **All Sites** (the default) applies wherever the group prices a session.
- **Selected Sites** applies only at stations of the sites you select. Elsewhere the other tariffs of the group, or its default, apply. A tariff whose sites were all deleted applies nowhere.
- Only tariffs of driver and fleet pricing groups can use Selected Sites. A group that is the default pricing group, or that is assigned to a station or a site, cannot hold such a tariff. A group that holds one cannot be assigned to a station or a site. Both are refused with `409`.
- Site-restricted users see only the selected sites they have access to.

## AC and DC Prices for Drivers

Where a price is shown before the EVSE is known, a station whose EVSEs are all AC or all DC shows that price. A station with AC and DC EVSEs shows the AC and DC prices side by side in the Portal when they differ.

- When the AC and DC prices agree, the Portal and the app show one price.
- Each kind lists its energy, time, session fee and idle fee, with its own tax note when the AC and DC tax rates differ.
- A station shows as free only when charging is free at every kind. The payment method is asked for, or not, by the EVSE the driver picks.
- The idle station screens show the AC and DC prices side by side too, as "AC: ... | DC: ...". Their tax note shows only when both kinds have the same tax rate.

## Max Current

A tariff can have an optional **Max Current (A)** of 6 to 500 A per phase, with at most one decimal. At sites with load management on, it limits every AC session on the tariff to that current per phase. A DC tariff takes none (`TARIFF_CURRENT_LIMIT_DC`); a tariff for both kinds applies it to AC sessions only. The drivers see the limit next to the price on a load-managed AC charger. See [Tariff Current Limits](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-current-limits).

## Load Management Priority

The **Load Management Priority** of a tariff (1 to 10, default 5) ranks its sessions under the **Priority Based** load management strategy. 1 is the lowest and 10 the highest. On the stations of one circuit, sessions on a higher-priority tariff get power before sessions on a lower-priority tariff at stations of the same **Priority**. Station priority comes first. It applies to AC and DC sessions. Under **Equal Share** and **Departure Aware** it changes nothing.

Set it on the tariff create and edit pages, next to **Max Current (A)**. The **Tariffs** tab of the pricing group shows it in its own column. It is not the restriction priority that picks which tariff of a group applies (see [Tariff Restrictions](https://www.evtivity.com/docs/csms/tariff-restrictions#tariff-restrictions)). The priority is taken when the session or its tariff segment starts, so editing the tariff does not change a running session. See [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority).

## Next Steps

- [Tariffs and Load Management](https://www.evtivity.com/docs/csms/load-management-tariffs)
- [Which Pricing Group Prices a Session](https://www.evtivity.com/docs/csms/pricing-assignment)
- [Tariff Restrictions](https://www.evtivity.com/docs/csms/tariff-restrictions)
