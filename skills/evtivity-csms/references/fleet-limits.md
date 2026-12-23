Generated from https://www.evtivity.com/docs/csms/fleet-limits. Do not edit.

# Fleet Credit and Usage Limits

Limit what a fleet owes and how much its drivers and RFID cards charge.

## Credit Limit

A fleet can have a credit limit. Drivers billed to the fleet can start sessions while the fleet has credit left, and several of them can charge at once. Each session reserves part of the credit when it starts and reserves more as it charges.

The open amount is what the fleet owes or will owe on account, in the company currency:

- Ended sessions that are on no invoice yet, at their final cost.
- Sessions on an issued, unpaid invoice.
- Running sessions, at their current cost.

Sessions paid by card do not count. A paid invoice, or a higher limit, lets drivers start again. The limit applies to the whole fleet when it invoices each member too: member sessions and unpaid member invoices count toward it.

The credit left is the limit minus the ended sessions that are not paid yet and minus what the running sessions reserve.

To set the limit:

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab.
2. In the **Credit Limit** card, click **Edit**.
3. Enter the **Credit limit** in the company currency. Leave it empty for no limit.
4. Enter **Warning at (%)**: the percent of the limit at which the fleet is warned, from 1 to 99 (default 80).
5. Click **Save**.

The card shows the open amount, split into unbilled sessions, invoiced and unpaid, and running sessions, and whether the fleet is below the limit, at the warning level, or at the limit. You need the `fleets:write` and `payments:write` permissions to edit it.

![Fleet credit limit](https://www.evtivity.com/screenshots/csms/fleet-credit-limit.png)

When the fleet has no credit left:

- A station that asks the CSMS before it starts gets `NoCredit` (OCPP 1.6: `Blocked`) and does not start.
- The portal and the mobile app refuse the start with `FLEET_CREDIT_LIMIT_REACHED`.
- An RFID start is stopped right after it begins. The session ends faulted with the stopped reason `AccountCreditLimit` and costs nothing. The station shows the **Fleet Credit Limit Reached** message, which you edit with the station messages in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#messages), and the driver receives `payment.AccountCreditLimit`.

### While Charging

Each session of the fleet reserves part of the credit left when it starts: the **Credit reserved per session** amount set in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#fleet) (default 50.00 in the company currency), or the credit left when that is less. This reservation is the session's cost ceiling. Sessions that start at the same time reserve from what is left, so together they never pass the limit, and the rest of the limit stays free for the other drivers of the fleet.

When less than 20% of one reservation is left under the ceiling of a session, or a large meter reading arrives, the CSMS raises the ceiling by another reservation, at most up to the credit the fleet has left. A session stops only when its cost reaches the ceiling and the fleet has no credit left to raise it. A session that gets no credit is stopped at the start, as described above.

A session is billed at most its ceiling. When it reaches it:

- An OCPP 2.1 station gets the ceiling as the cost limit of the transaction when it starts, and each raised ceiling as the new cost limit in the response to its next transaction event. It suspends charging itself at the limit. The driver unplugs to end the session.
- An OCPP 1.6 station, or a 2.1 station without cost limit support, is stopped by the CSMS.

The session ends with the stopped reason `AccountCreditLimit` and is billed to the fleet at the credit it used. The station shows the **Fleet Credit Limit Reached** message and the driver receives `payment.AccountCreditLimit`, once per session. A new limit applies when a session starts or its ceiling is raised.

Once per month each, the fleet receives `fleet.CreditLimitWarning` when the open amount reaches the warning percent and `fleet.CreditLimitReached` when it reaches the limit. Both go to the fleet's billing contacts. The reached notice also goes to every active operator with the `fleets:write` permission, and so does the warning while the fleet has no billing contact. Both also go out while a session charges, when its cost raises the open amount to the warning percent or the limit.

## Usage Limits

Usage limits cap how much the fleet account is used. They count the fleet's account sessions only: sessions paid by credit card do not count, because the fleet does not pay them.

To set them:

1. Open the fleet, select the **Billing** tab and the **Usage Limits** sub-tab.
2. In the **Usage Limits** card, click **Edit**.
3. Enter the limits you want. Leave a field empty for no limit.
4. Click **Save**.

| Field | Values | What it limits |
|---|---|---|
| **Daily Session Limit** | 1 to 100,000 | Account sessions the fleet's drivers may start in one calendar day |
| **Sessions at Once Limit** | 1 to 10,000 | Account sessions of the fleet running at the same time |
| **Monthly Energy Limit (kWh)** | 1 to 100,000,000 | Energy of the fleet's account sessions in one calendar month |
| **Monthly Spending Limit** | Up to 20,000,000 in the company currency | The cost of all account sessions of the fleet together in one calendar month |
| **Monthly Spending Limit per Member** | Up to 1,000,000 in the company currency | The cost of each member's account sessions in one calendar month |
| **Usage Alert At (%)** | 1 to 99, default 80 | When the fleet managers get a warning |

The card shows each limit with its use, for example "3 of 10 used today", "2 of 5 running now" or "1,200 of 2,000 used this month". The day and the month start at midnight in the company time zone.

Operators edit the limits with `fleets:write` and `payments:write`. [Fleet users](https://www.evtivity.com/docs/csms/fleet-users) edit them with `fleetBilling:write`. The two spending limits show and can be changed only with `payments:read`.

Example: a fleet sets **Monthly Spending Limit** to 2,000.00 and **Monthly Spending Limit per Member** to 150.00. A member who has spent 140.00 this month starts a session. The session's cost ceiling is 10.00, what the member has left, so the session stops at 10.00 even though the fleet has 1,860.00 left.

### How a Limit Refuses a Start

The fleet's usage limits and the [card usage limits](https://www.evtivity.com/docs/csms/fleet-rfid-cards#card-usage-limits) refuse a start the same way:

| Limit reached | OCPP 2.1 answer | OCPP 1.6 answer |
|---|---|---|
| Daily session limit | `NotAtThisTime` | `Blocked` |
| Sessions at once limit | `ConcurrentTx` | `ConcurrentTx` |
| Energy or spending limit | `NoCredit` | `Blocked` |

- The portal and the mobile app refuse the start with `FLEET_USAGE_LIMIT_REACHED`.
- A session that still starts, for example while the station is offline, is stopped right after it begins. It ends faulted, costs nothing and shows the **Usage Limit Reached** station message. A refused start never counts toward the daily limit.
- A running session's cost ceiling is never more than what the spending limits leave. It stops at the ceiling as described in [While Charging](#while-charging).
- A running session stops when the month's energy reaches an energy limit, and it is billed up to the stop. The energy can pass the limit by what each running session charges between two meter readings.

### Usage Alerts

The fleet's fleet users with `payments:read` and every active operator with `fleets:write` receive:

- `fleet.UsageLimitWarning` when the use of an energy or spending limit of the fleet, a member or a fleet RFID card reaches **Usage Alert At (%)**.
- `fleet.UsageLimitReached` when a limit is reached. The daily and sessions at once limits send only this alert.

Each alert goes out once per limit and period. No alert goes out while **Enable Fleet** is off.
