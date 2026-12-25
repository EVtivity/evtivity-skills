Generated from https://www.evtivity.com/docs/csms/session-energy-and-time. Do not edit.

# How Energy and Time Are Billed

Which energy and which times of a session count when a station sends a wrong meter reading, has a wrong clock or never sends the end.

This page explains which energy and times EVtivity bills. In a normal session they are exactly what the station reports.

A station can send a wrong value: a reading that jumps, a clock that starts in the year 2020, or no end at all. EVtivity leaves out a value only when the other data prove it wrong. The session then shows **Check Billing**. See [Check the Billing of a Session](https://www.evtivity.com/docs/csms/session-check-billing).

## Energy

A station reports the reading of its meter. The billed energy is the sum of the steps between the readings.

| What the station sends | What is billed |
|---|---|
| Readings that go up | Every step |
| One reading that jumps up or down, and the next one goes on from before | The wrong reading is left out |
| A reading below the last one, and the next ones go on from there | The energy before and after. The meter was reset or replaced. The energy between the two readings is not known. |
| An old or repeated reading | Nothing extra |
| A reading that is no number | It is left out |
| More energy than the plug can carry in that time | At most what the plug can carry |

The last row uses the most a plug type can carry at all, not the maximum power you set for the connector:

| Plug | Most power |
|---|---|
| AC plugs | 170 kW |
| DC plugs such as CCS, NACS and CHAdeMO | 1,500 kW |
| Megawatt or unknown plugs | 3,750 kW |

A higher maximum power of the connector raises this limit. A connector that delivers more than its maximum power, but not more than its plug can carry, is billed as reported.

### Worked Example: One Wrong Reading

The price is 0.50 per kWh. The meter shows 2,500.0 kWh at the start.

| Reading | Counts |
|---|---|
| 2,504.0 kWh | 4.0 kWh |
| 5,016.0 kWh | Left out, because the next reading goes on from 2,504.0 kWh |
| 2,508.0 kWh | 4.0 kWh |

The session has 4.0 + 4.0 = 8.0 kWh and costs 8.0 x 0.50 = 4.00. With the wrong reading it would have been 2,516.0 kWh and 1,258.00.

## Time

The times of the station count, also when a message arrives late. A station that was offline sends its sessions after it reconnects, and they keep their times.

- **The start cannot be true**, for example a date before the station was connected: the session starts when the message arrived.
- **A later message has a time that cannot be true**: its arrival counts. For a message that waited in the station while it was offline, the last good time counts.
- **The clock is off by up to 10 minutes**: the times count as sent.

### Worked Example: a Wrong Clock

The price is 0.10 per minute. A station without the right time reports a start on January 1, 2020. The message arrives at 14:00, and the session ends at 14:30. The session is billed from 14:00: 30 x 0.10 = 3.00.

## A Session Without an End

Sometimes the station never sends the end, because it lost power or its message got lost.

| How the session ends | What is billed |
|---|---|
| Another session starts at the same EVSE | Until the last thing the station reported about the session |
| The station restarts and reports the connector as available | The same. See [Sessions Lost When a Station Reboots](https://www.evtivity.com/docs/csms/session-station-reboot). |
| An operator clicks **End Session** while the station is offline | The same |
| Nothing arrives for 24 hours (the default) from an offline or silent station | Nothing. The session becomes faulted, and the hold is released. |

Example: the last reading arrives at 14:20, and the next car starts at 16:00. The first session ends at 14:20, not at 16:00.

## The End of a Session

The meter values a station sends with the end count in the bill, also when they are the only ones it sends. The price, the idle fee and the invoice use the energy and times of this page. The **Meter Values** tab and the transaction events keep what the station sent.

## Next Steps

- [Check the Billing of a Session](https://www.evtivity.com/docs/csms/session-check-billing)
- [How Idle Time Is Detected](https://www.evtivity.com/docs/csms/session-idle-time)
- [Session Page](https://www.evtivity.com/docs/csms/session-page)
