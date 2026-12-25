Generated from https://www.evtivity.com/docs/csms/fleet-usage-limits. Do not edit.

# Fleet Usage Limits

Limit how many sessions, how much energy and how much money a fleet uses.

At the end the fleet account stops at the limits you set.

Usage limits cap how much the fleet account is used. They count the fleet's account sessions only. Sessions a driver pays by credit card or prepaid balance do not count, because the fleet does not pay them.

## Before You Start

- Operators have `fleets:write` and `payments:write`, and access to all sites. Fleet users have `fleetBilling:write`.
- The fleet charges on account. See [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup).

## Set the Limits

1. Open the fleet, select the **Billing** tab and the **Usage Limits** sub-tab.
2. In the **Usage Limits** card, click **Edit**.
3. Enter the limits you want. Leave a field empty for no limit.
4. Click **Save**. The energy and spending limits apply at once, also to the sessions that run.

![Edit Usage Limits dialog of a fleet with the session, energy and spending limits](https://www.evtivity.com/screenshots/csms/fleet-usage-limits.png)

| Field | Values | What it limits |
|---|---|---|
| **Daily Session Limit** | 1 to 100,000 | Account sessions the fleet's drivers may start in one calendar day |
| **Sessions at Once Limit** | 1 to 10,000 | Account sessions of the fleet running at the same time |
| **Monthly Energy Limit (kWh)** | 1 to 100,000,000 | Energy of the fleet's account sessions in one calendar month |
| **Monthly Spending Limit** | Up to 20,000,000 in the company currency | The cost of all account sessions of the fleet together in one calendar month |
| **Monthly Spending Limit per Member** | Up to 1,000,000 in the company currency | The cost of each member's account sessions in one calendar month |
| **Usage Alert At (%)** | 1 to 99, default 80 | When the fleet managers get a warning |

The card shows each limit with its use, for example "3 of 10 used today", "2 of 5 running now" or "1,200 of 2,000 used this month". The day and the month start at midnight in the company time zone. A monthly limit counts a session in the month it ends in, as the invoice does, and a running session in the current month. See [Which Month a Session Counts In](https://www.evtivity.com/docs/csms/fleet-money-limits#which-month-a-session-counts-in).

Operators edit the limits with `fleets:write` and `payments:write`. [Fleet users](https://www.evtivity.com/docs/csms/fleet-users) edit them with `fleetBilling:write`. The two spending limits show and can be changed only with `payments:read`.

Example: a fleet sets **Monthly Spending Limit** to 2,000.00 and **Monthly Spending Limit per Member** to 150.00. A member who has spent 140.00 this month starts a session. The member has 10.00 left, so the session is billed at most 10.00, even though the fleet has 1,860.00 left.

## How a Limit Refuses a Start

The fleet's usage limits and the [RFID card usage limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits#rfid-card-usage-limits) refuse a start the same way:

| Limit reached | OCPP 2.1 answer | OCPP 1.6 answer |
|---|---|---|
| Daily session limit | `NotAtThisTime` | `Blocked` |
| Sessions at once limit | `ConcurrentTx` | `ConcurrentTx` |
| Energy limit reached, or too little left of a spending limit for another car | `NoCredit` | `Blocked` |

- The portal and the mobile app refuse the start with `FLEET_USAGE_LIMIT_REACHED`.
- A session that still starts, for example while the station is offline, is stopped right after it begins. It ends faulted, costs nothing and shows the **Usage Limit Reached** station message. A refused start never counts toward the daily limit.
- A spending limit refuses a start when too little is left for the session fee and the first kWh, and stops running sessions together. See [How Fleet Money Limits Work](https://www.evtivity.com/docs/csms/fleet-money-limits).
- A running session stops when the month's energy reaches an energy limit, and it is billed up to the stop. The energy can pass the limit by what each running session charges between two meter readings.

## Usage Alerts

The fleet's fleet users with `payments:read` and every active operator with `fleets:write` receive:

- `fleet.UsageLimitWarning` when the use of an energy or spending limit of the fleet, a member or a fleet RFID card reaches **Usage Alert At (%)**.
- `fleet.UsageLimitReached` when a limit is reached. The daily and sessions at once limits send only this alert.
- `fleet.LimitTooLittleLeft` when a spending limit of the fleet, a member or a fleet RFID card is not used up but leaves too little for another car.

Each alert goes out once per limit and period. No alert goes out while **Enable Fleet** is off.

## Next Steps

- [How Fleet Money Limits Work](https://www.evtivity.com/docs/csms/fleet-money-limits)
- [Fleet Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits)
- [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits)
- [Fleet RFID Cards](https://www.evtivity.com/docs/csms/fleet-rfid-cards)
