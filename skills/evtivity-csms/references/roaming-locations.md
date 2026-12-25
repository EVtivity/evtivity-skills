Generated from https://www.evtivity.com/docs/csms/roaming-locations. Do not edit.

# Publish Sites to Partners

Choose which sites roaming partners see, and what they receive about each EVSE.

At the end your partners see the sites you published.

## Before You Start

- You have the `roaming:write` permission.
- Roaming is on under **Settings** > **Integrations & Features** > **Roaming** with **Enable Roaming (OCPI)**.
- To restrict a site to some partners, you have access to all sites.

## Publish a Site

Control which sites are visible to roaming partners.

1. Navigate to **Roaming > Locations**.
2. Select the **Published** checkbox for each site you want to share.
3. Optionally restrict visibility to specific partners.

![Locations tab of the Roaming page with the Published checkbox of each site](https://www.evtivity.com/screenshots/csms/roaming-locations.png)

Published locations include all EVSE and connector details, transformed to OCPI format. Location data updates are pushed to partners automatically when station status changes. You can delete a station or an EVSE, unpublish a site, or remove a partner from its visibility. The partners that saw it then receive the affected EVSEs with status `REMOVED`, as OCPI requires (OCPI has no delete). A partner that was unreachable gets the removal later, until it accepts it. The CSMS stops trying after 90 days. Moving a station to another site does the same at the site it left, and the EVSEs appear at the new site. Pulls also return these EVSEs as `REMOVED` for 90 days.

- EVSEs of an offline station are published with status `UNKNOWN`.
- Stations that are still pending (not yet accepted) are not published.
- A partner gets your locations only with the approved role EMSP, HUB, NAP or NSP. See [Approve the Partner's Roles](https://www.evtivity.com/docs/csms/roaming-partners#approve-the-partners-roles).
- Location and tariff IDs accept letters, digits, and `.`, `_`, `~`, and `-`.

## EVSE Identifiers

| Field | Format | Example |
|-------|--------|---------|
| `uid` | The EVSE's internal id: `evs_` plus 12 characters. Unique across your network. | `evs_a1b2c3d4e5f6` |
| `evse_id` | `{stationId}-EVSE-{n}`, where `stationId` is the OCPP station id | `CS-001-EVSE-1` |
| `physical_reference` | The name of the EVSE's [unit](https://www.evtivity.com/docs/csms/station-units), cut to 16 characters. Sent only for an EVSE in a unit. | `Box 3` |
| `coordinates` | The position of the EVSE's unit, when the unit has its own. Other EVSEs send none, and partners use the location coordinates. | `{ "latitude": "47.995910", "longitude": "7.852220" }` |

Partners address an EVSE by its `uid` in commands and in the EVSE and connector endpoints. The EVSE must belong to the location in the request.

Moving an EVSE into a unit, out of it, renaming its unit or changing the unit position updates the EVSE's `last_updated` and pushes the location to partners. The `uid` and `evse_id` stay the same.

## Connector Types, Voltage and Current

Partners get each connector under its OCPI name. Two names depend on the OCPI version of the partner:

| Connector | OCPI 2.3.0 | OCPI 2.2.1 |
|---|---|---|
| NACS | `SAE_J3400` | `TESLA_S` |
| MCS | `MCS` | Left out, because OCPI 2.2.1 has no name for it. A CDR names `IEC_62196_T2_COMBO`. |
| CCS1 | `IEC_62196_T1_COMBO` | `IEC_62196_T1_COMBO` |
| CCS2 | `IEC_62196_T2_COMBO` | `IEC_62196_T2_COMBO` |
| Type 1 | `IEC_62196_T1` | `IEC_62196_T1` |
| Type 2 | `IEC_62196_T2` | `IEC_62196_T2` |

GB/T connectors are `GBT_AC` or `GBT_DC`, by their power.

OCPI counts the AC voltage from line to neutral and the current per phase:

- **Type 1 and NACS on AC**: single-phase, 240 V, always with a cable.
- **Other three-phase AC**: 230 V. When every three-phase panel of the site has 120 V or 277 V to neutral, that voltage is sent instead.
- **DC**: 400 V, always with a cable.

When the connector has no configured current, the CSMS computes it from the maximum power. Example: a 22 kW Type 2 connector at 230 V gives 22,000 W / (230 V x 3 phases) = 32 A.

## Next Steps

- [Publish Tariffs to Partners](https://www.evtivity.com/docs/csms/roaming-tariffs)
- [Roaming Sessions and CDRs](https://www.evtivity.com/docs/csms/roaming-cdrs)
- [Sites](https://www.evtivity.com/docs/csms/sites)
