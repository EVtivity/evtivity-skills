Generated from https://www.evtivity.com/docs/csms/fleet-limits. Do not edit.

# Fleet Credit Limit

Limit how much a fleet can owe on account, and see what happens when it reaches the limit.

At the end the fleet has a credit limit, and the CSMS warns it before it is used up.

## Before You Start

- You have the `fleets:write` and `payments:write` permissions.
- You have access to all sites.
- The fleet charges on account. See [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup).

## Credit Limit

A fleet can have a credit limit. Drivers billed to the fleet can start sessions while the fleet has credit left, and several of them can charge at once. Each session reserves part of the credit when it starts and reserves more as it charges.

The open amount is what the fleet owes or will owe on account, in the company currency:

- Ended sessions that are on no invoice yet, at their final cost.
- Sessions on an issued, unpaid invoice.
- Running sessions, at their current cost.

Sessions paid by credit card do not count. A paid invoice, or a higher limit, lets drivers start again. The limit applies to the whole fleet when it invoices each member too: member sessions and unpaid member invoices count toward it.

The credit left is the limit minus the ended sessions that are not paid yet and minus what the running sessions reserve.

## Set the Limit

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab.
2. In the **Credit Limit** card, click **Edit**.
3. Enter the **Credit limit** in the company currency. Leave it empty for no limit.
4. Enter **Warning at (%)**: the percent of the limit at which the fleet is warned, from 1 to 99 (default 80).
5. Click **Save**.

The card shows the open amount, split into unbilled sessions, invoiced and unpaid, and running sessions. It also shows whether the fleet is below the limit, at the warning level, or at the limit. You need the `fleets:write` and `payments:write` permissions to edit it.

![Fleet credit limit](https://www.evtivity.com/screenshots/csms/fleet-credit-limit.png)

## At the Limit

When the fleet has no credit left:

- A station that asks the CSMS before it starts gets `NoCredit` (OCPP 1.6: `Blocked`) and does not start.
- The portal and the mobile app refuse the start with `FLEET_CREDIT_LIMIT_REACHED`.
- An RFID start is stopped right after it begins. The session ends faulted with the stopped reason `AccountCreditLimit` and costs nothing. The station shows the **Fleet Credit Limit Reached** message, which you edit with the station messages in [Settings](https://www.evtivity.com/docs/csms/settings-station-messages), and the driver receives `payment.AccountCreditLimit`.

## While Charging

Each session of the fleet reserves part of the credit left when it starts: the **Credit Reserved per Session** amount set in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#fleet) (default 50.00 in the company currency), or the credit left when that is less. This reservation is the session's cost ceiling. Sessions that start at the same time reserve from what is left, so together they never pass the limit. The rest of the limit stays free for the other drivers of the fleet.

The CSMS raises the ceiling when less than 20% of one reservation is left under it, or a large meter reading arrives. It raises it by another reservation, at most up to the credit the fleet has left. A session stops only when its cost reaches the ceiling and the fleet has no credit left to raise it. A session that gets no credit is stopped at the start, as described above.

A session is billed at most its ceiling. When it reaches it:

- An OCPP 2.1 station gets the ceiling as the cost limit of the transaction when it starts. It gets each raised ceiling as the new cost limit in the response to its next transaction event. It suspends charging itself at the limit. The driver unplugs to end the session.
- An OCPP 1.6 station, or a 2.1 station without cost limit support, is stopped by the CSMS.

The session ends with the stopped reason `AccountCreditLimit` and is billed to the fleet at the credit it used. The station shows the **Fleet Credit Limit Reached** message and the driver receives `payment.AccountCreditLimit`, once per session. A new limit applies when a session starts or its ceiling is raised.

Once per month each, the fleet receives `fleet.CreditLimitWarning` when the open amount reaches the warning percent and `fleet.CreditLimitReached` when it reaches the limit. Both go to the fleet's billing contacts. The reached notice also goes to every active operator with the `fleets:write` permission, and so does the warning while the fleet has no billing contact. Both also go out while a session charges, when its cost raises the open amount to the warning percent or the limit.

## In This Section

- [Fleet Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits): Limit how many sessions, how much energy and how much money a fleet uses.

## Next Steps

- [Fleet Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits)
- [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits)
- [Fleet Invoices](https://www.evtivity.com/docs/csms/fleet-invoices)
