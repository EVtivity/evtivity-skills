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

Published locations include all EVSE and connector details, transformed to OCPI format. Location data updates are pushed to partners automatically when station status changes. You can delete a station or an EVSE, unpublish a site, or remove a partner from its visibility. The partners that saw it then receive the affected EVSEs with status `REMOVED`, as OCPI requires (OCPI has no delete). Moving a station to another site does the same at the site it left, and the EVSEs appear at the new site. Pulls also return these EVSEs as `REMOVED` for 90 days.

- EVSEs of an offline station are published with status `UNKNOWN`.
- Stations that are still pending (not yet accepted) are not published.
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

## Next Steps

- [Publish Tariffs to Partners](https://www.evtivity.com/docs/csms/roaming-tariffs)
- [Roaming Sessions and CDRs](https://www.evtivity.com/docs/csms/roaming-cdrs)
- [Sites](https://www.evtivity.com/docs/csms/sites)
