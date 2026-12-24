Generated from https://www.evtivity.com/docs/csms/pricing-assignment. Do not edit.

# Which Pricing Group Prices a Session

How the CSMS picks the pricing group of a session from the driver, fleet, station, site and default.

This page explains which pricing group applies when several could price the same session.

Assign pricing groups to stations, sites, fleets, or drivers. The tariff resolution system checks assignments in priority order:

1. **Driver-specific** (highest) - Applies at all stations.
2. **Fleet** - Applies at all stations for fleet drivers.
3. **Station** - Applies at a specific station.
4. **Site** - Applies at all stations in a site.
5. **Default group** (lowest) - Applies when no other assignment matches.

A group passes to the next group in this order when it has no active tariff that applies at that moment. When no group has a tariff that applies, the session is not priced.

**Which Group Prices a Session**

1. Session starts.
2. Driver has a pricing group? Yes: Driver group prices the session.
3. Driver is in a fleet with a pricing group? Yes: Fleet group prices the session (Oldest fleet membership wins).
4. Station has a pricing group? Yes: Station group prices the session.
5. Site has a pricing group? Yes: Site group prices the session.
6. A default pricing group is set? Yes: Default group prices the session.
7. Otherwise: Session is not priced.

- A group counts as Yes only when it has an active tariff that applies at that moment. Otherwise the check passes to the next step.
- The session keeps this group until it ends.
- A tariff of a driver or fleet group that applies at selected sites counts only at those sites.

Assign pricing from the Pricing tab on the respective detail page (station, site, fleet, or driver). Every assignment change (create, update, remove) is recorded in the pricing audit log.

## Session Pricing Group

A session keeps the pricing group it started in until it ends. Changes to an assignment, a fleet membership, or the station's group apply to the next session, not to a running one. With split billing on, a running session moves only between the tariffs of its own group.

## Driver in Multiple Fleets

When a driver belongs to more than one fleet and the fleets have different pricing groups, the OLDEST fleet membership wins. Resolution orders fleet memberships by `fleet_drivers.created_at` ascending and picks the first match.

## Next Steps

- [Create Pricing Groups and Tariffs](https://www.evtivity.com/docs/csms/pricing-create)
- [Tariff Restrictions](https://www.evtivity.com/docs/csms/tariff-restrictions)
- [Fleet Page](https://www.evtivity.com/docs/csms/fleet-page)
