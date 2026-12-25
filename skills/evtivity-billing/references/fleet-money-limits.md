Generated from https://www.evtivity.com/docs/csms/fleet-money-limits. Do not edit.

# How Fleet Money Limits Work

What counts toward a money limit of a fleet or RFID card, when a start is refused, and when running cars stop.

This page explains how the CSMS keeps the sessions of a fleet or an RFID card within a money limit. The same rules apply to four limits:

| Limit | Covers | Set in |
|---|---|---|
| **Credit limit** | Everything the fleet owes on account | [Fleet Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits) |
| **Monthly Spending Limit** | The account sessions of the fleet in one month | [Fleet Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits) |
| **Monthly Spending Limit per Member** | The account sessions of each member in one month | [Fleet Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits) |
| **Monthly Limit** | All sessions of one fleet RFID card in one month | [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits) |

When several limits cover a session, each of them must have money left.

## What Counts

Only money that is really used counts. The CSMS adds up:

- Ended sessions, at what they were billed.
- Running sessions, at their cost at the last meter reading. A session counts at least its session fee.

No session holds money for later. The rest of the limit is free for every car it covers.

Which sessions the fleet limits count:

- A session a driver pays by credit card or prepaid balance does not count toward the fleet limits.
- A session whose credit card payment was refused, or whose hold was released, stays with the fleet. It counts toward the fleet limits, and the fleet invoice bills it.
- The limit of an RFID card counts every session of that RFID card, whoever pays.
- Charging at roaming partners does not count.

## When a Car May Start

A car may start while the limit has enough left for both of these:

1. The session fee of the car and its first kWh, with tax. A tariff with a price per minute also needs ten minutes of charging time.
2. The first kWh of every car that started and has not received it yet.

Otherwise the start is refused at once, with the reason. A start in the portal, the app or with an RFID card on OCPP 1.6 is checked with the tariff of its connector. When a station asks before it knows the connector, the lowest price of its connectors counts.

Example: 3.00 is left. The first kWh costs 0.50 at the AC connector and 0.80 at the DC connector, which also has a session fee of 2.50. The AC connector needs 0.50 and starts. The DC connector needs 2.50 + 0.80 = 3.30 and is refused.

When a limit is not used up but leaves too little for another car, the fleet's managers and your operators receive `fleet.LimitTooLittleLeft`. It goes out once per month and limit.

## When Running Cars Stop

All cars of a limit charge until almost nothing is left: less than the next kWh of the cheapest session. Then each car stops at its next meter reading, so they all stop together. A car gets its first kWh before it stops, unless you lowered or set a limit while it charged.

Delivered energy is billed up to the limit. The CSMS stops a car up to one meter reading late. The part of that energy that goes past the limit is not billed. While an OCPP 2.1 station pauses a car at the cost limit it was told, a price per minute does not run.

## Worked Example

A fleet has a credit limit of 100.00. Its tariff is 0.50 per kWh with tax, without a session fee.

| Step | Used | Left | What happens |
|---|---|---|---|
| Ended sessions cost 90.00. Van A has used 4.00 and van B 3.00. | 97.00 | 3.00 | Both vans charge. |
| Van C asks to start. It needs 0.50 for its first kWh. | 97.00 | 3.00 | Van C starts. |
| The three vans use 2.60 more. | 99.60 | 0.40 | Less than one kWh is left. All three vans stop at their next reading. |
| Van D asks to start. It needs 0.50. | 99.60 | 0.40 | The start is refused. The fleet receives `fleet.LimitTooLittleLeft`. |

The bills of all sessions together never pass 100.00.

## Which Month a Session Counts In

A monthly limit counts a session in the month of its invoice:

- An ended session counts in the month it ended in.
- A running session counts in the current month with its whole cost. At midnight on the first it moves to the new month.

The fleet Dashboard and the monthly statement of the driver count a session in the month it started. Example: a session runs from 11:00 PM on October 31 to 1:00 AM on November 1. The limits and the invoice count it in November, the Dashboard and the statement in October. A month starts at midnight in the company time zone.

## Changing a Limit While Cars Charge

A saved limit applies to the running sessions at once:

- **Raised or removed limit**: the cars go on charging. A car that was asked to stop goes on when its session has not ended yet. Energy the cars took before the change is billed up to the higher limit.
- **Lowered or new limit**: a car stops at its next reading when too little is left. What was already billed stays billed. Energy the car took before you saved is billed by the earlier limit.

A session that already ended does not start again. The driver starts a new one.

## Stations That Are Offline

An offline station counts at the cost of its last reading. It never stops or refuses the other cars.

Its late readings are billed up to what the limit leaves. Energy past the limit is not billed, so it is at your cost:

- An OCPP 2.1 station that supports a cost limit is told how far a session may go. It pauses there, also while offline. **Most a Station May Charge Ahead** in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#fleet) sets the most it is told beyond the cost so far (default 50.00).
- An OCPP 1.6 station cannot be told a cost limit. The car charges until the station is back online or the driver ends the session.

A lower amount means less money at risk at each offline OCPP 2.1 station.

## Next Steps

- [Fleet Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits)
- [Fleet Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits)
- [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits)
