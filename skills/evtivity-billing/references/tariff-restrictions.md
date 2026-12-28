Generated from https://www.evtivity.com/docs/csms/tariff-restrictions. Do not edit.

# Tariff Restrictions

Apply a tariff only at certain times, dates or energy amounts.

## Tariff Restrictions

Restrictions determine when a tariff is active. Each restriction type has an auto-derived priority. Higher priority wins during resolution.

| Priority | Type | Example |
|----------|------|---------|
| 0 | Default | No restrictions. Fallback when no other tariff matches. |
| 10 | Time-only | 09:00-17:00 peak hours |
| 20 | Day + time | Monday-Friday 09:00-17:00 |
| 30 | Seasonal (date range) | June 1 - September 30 summer rate |
| 40 | Holiday | Applies on configured holiday dates only |
| 50 | Energy threshold | Above 50 kWh per session |

**Which Tariff in the Group Wins**

1. Check the tariffs of the group.
2. Priority 50: Session reached an energy threshold? Yes: Highest threshold reached applies (Billed only with split billing).
3. Priority 40: Today is a holiday? Yes: Holiday tariff applies.
4. Priority 30: Date is in a seasonal date range? Yes: Seasonal tariff applies.
5. Priority 20: Day and time match a day and time window? Yes: Day and time tariff applies.
6. Priority 10: Time matches a time-only window? Yes: Time-only tariff applies.
7. Otherwise: Default tariff applies, if the group has one (Priority 0).

- The highest priority that matches wins. Tariffs at the same priority may not overlap, so at most one tariff matches at each level.
- With split billing on, a running session moves between the tariffs of its group as the time, date or energy changes. It never leaves its group.
- Only tariffs whose charging type matches the session (AC, DC, or AC and DC) and whose sites include the station's site take part.
- At one priority, an AC or DC tariff wins over an AC and DC tariff, and a Selected Sites tariff wins over an All Sites tariff.

### Time Windows

- The end time is exclusive. An end time of `00:00` means midnight, so `18:00-00:00` runs from 18:00 to the end of the day. The start and end time must differ.
- A window that ends before it starts stays on the same calendar day. `Fri 22:00-06:00` applies on Friday from 00:00 to 06:00 and from 22:00 to 24:00. It does not apply on Saturday morning.
- Days of the week without a time window apply all day. Tick **All day** in the tariff form.
- Times and days are evaluated in the site's timezone.

### Date Ranges

Dates use the MM-DD format and both dates are included. Ranges can wrap the year end (for example 11-01 to 03-31). An end date of `02-29` includes the leap day, so `12-01` to `02-29` covers all of February in a leap year. `12-01` to `02-28` does not include February 29. Both dates must exist: `02-30` is refused.

### Energy Thresholds

An energy-threshold tariff applies once the session has delivered at least its threshold. A group can have several thresholds, one tariff per threshold value. The highest threshold the session reached applies. Energy thresholds are billed only with split billing (see [Split Billing](https://www.evtivity.com/docs/csms/pricing-split-billing)).

### Combination Rules

- Energy threshold cannot combine with other restriction types.
- Holiday cannot combine with date range.
- Days of week can be used with a time window or all day.
- Time range can be used alone or with days of week.

## Overlap Validation

The system validates that tariffs within the same priority level do not conflict:

- Only one default tariff (priority 0) per group.
- Time ranges at priority 10 must not overlap.
- At priority 20, overlapping days AND overlapping times create a conflict.
- Date ranges at priority 30 must not overlap.
- Only one holiday tariff (priority 40) per group.
- Multiple energy thresholds (priority 50) are allowed, one tariff per threshold value.

Tariffs at different priority levels never conflict with each other.

Tariffs are compared only when their charging types and sites overlap and neither is more specific. AC and DC tariffs never conflict, and an AC tariff without restrictions sits next to the default. A second AC tariff without restrictions is refused.
