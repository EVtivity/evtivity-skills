Generated from https://www.evtivity.com/docs/csms/pricing-page. Do not edit.

# Pricing Group Page

The tabs of a pricing group, its audit log, and why a tariff cannot be deleted.

## Pricing Group Detail

![Details tab of a pricing group with its name, description and default status](https://www.evtivity.com/screenshots/csms/pricing-detail.png)

![Pricing group tariffs](https://www.evtivity.com/screenshots/csms/pricing-tariffs.png)

The detail page has these tabs, plus **History** for users with `audit:read`:

- **Details** - Edit group name, description, and default status.
- **Tariffs** - List of tariffs in the group with their restrictions and rates.
- **Schedule** - Visual timeline showing which tariff is active at each point in time, with the current tariff highlighted. Times count in the time zone of each site. A pricing group has no site, so the group page marks a tariff as **Currently active** only when it is active at every site at that moment. A tariff that is active at some of them reads **Active at some sites**. On a site's or station's Pricing tab the site's time zone decides.

Example: a night tariff runs from 22:00 to 06:00. You have sites in New York and Los Angeles. At 23:00 in New York it is 20:00 in Los Angeles, so the group page shows **Active at some sites**.

## Pricing Audit Log

Every create, update, and delete on pricing entities is recorded with before/after JSONB snapshots. The log captures:

| Entity type | Covers |
|-------------|--------|
| `pricing_group` | Group create, update, delete |
| `tariff` | Tariff create, update, delete |
| `holiday` | Holiday create, update, delete |
| `pricing_assignment` | Station, site, fleet, or driver assignment changes |

View the audit trail from the **History** tab on the Pricing Group Detail page. Each entry shows the actor, timestamp, action, and the diff between before and after snapshots.

## Tariff Delete Protection

A tariff cannot be deleted while any session still references it. The API returns `409 TARIFF_IN_USE` when the tariff is referenced by either:

- `charging_sessions.tariff_id` - the primary tariff snapshot for the session, or
- `session_tariff_segments.tariff_id` - a per-segment snapshot recorded during split billing.

Both references are checked.
