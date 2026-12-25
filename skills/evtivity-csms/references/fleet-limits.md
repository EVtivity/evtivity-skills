Generated from https://www.evtivity.com/docs/csms/fleet-limits. Do not edit.

# Fleet Credit Limit

Limit how much a fleet can owe on account, and see what happens when it reaches the limit.

At the end the fleet has a credit limit, and the CSMS warns it before it is used up.

## Before You Start

- You have the `fleets:write` and `payments:write` permissions.
- You have access to all sites.
- The fleet charges on account. See [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup).

## Credit Limit

A fleet can have a credit limit. Drivers billed to the fleet can start sessions while enough credit is left, and several of them can charge at once. Only money that is really used counts: no session holds credit for later.

The open amount is what the fleet owes or will owe on account, in the company currency:

- Ended sessions that are on no invoice yet, at their final cost.
- Sessions on an issued, unpaid invoice.
- Running sessions, at their cost at the last meter reading.

Sessions a driver pays by credit card or prepaid balance do not count. A session whose credit card payment was refused, or whose hold was released, stays with the fleet and counts. A paid invoice, or a higher limit, lets drivers start again. The limit applies to the whole fleet when it invoices each member too: member sessions and unpaid member invoices count toward it.

The credit left is the limit minus the open amount. Example: with a limit of 100.00, ended sessions of 90.00 and running sessions of 7.00, the credit left is 3.00.

## Set the Limit

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab.
2. In the **Credit Limit** card, click **Edit**.
3. Enter the **Credit limit** in the company currency. Leave it empty for no limit.
4. Enter **Warning at (%)**: the percent of the limit at which the fleet is warned, from 1 to 99 (default 80).
5. Click **Save**. The limit applies at once, also to the sessions that run. See [Changing a Limit While Cars Charge](https://www.evtivity.com/docs/csms/fleet-money-limits#changing-a-limit-while-cars-charge).

The card shows the open amount, split into unbilled sessions, invoiced and unpaid, and running sessions. It also shows whether the fleet is below the limit, at the warning level, or at the limit. You need the `fleets:write` and `payments:write` permissions to edit it.

![Fleet credit limit](https://www.evtivity.com/screenshots/csms/fleet-credit-limit.png)

## At the Limit

A start is refused when too little credit is left for the session fee and the first kWh of the car. See [When a Car May Start](https://www.evtivity.com/docs/csms/fleet-money-limits#when-a-car-may-start). Then:

- A station that asks the CSMS before it starts gets `NoCredit` (OCPP 1.6: `Blocked`) and does not start.
- The portal and the mobile app refuse the start with `FLEET_CREDIT_LIMIT_REACHED`.
- An RFID start is stopped right after it begins. The session ends faulted with the stopped reason `AccountCreditLimit` and costs nothing. The station shows the **Fleet Credit Limit Reached** message, which you edit with the station messages in [Settings](https://www.evtivity.com/docs/csms/settings-station-messages), and the driver receives `payment.AccountCreditLimit`.

## While Charging

All sessions of the fleet charge until almost no credit is left: less than the next kWh of the cheapest session. Then they stop together, each at its next meter reading. Delivered energy is billed up to the limit. [How Fleet Money Limits Work](https://www.evtivity.com/docs/csms/fleet-money-limits) explains the rules with an example.

- An OCPP 2.1 station is told how far a session may go as the cost limit of the transaction. It gets a higher cost limit in the answer to a later transaction event while credit is left. A station that pauses at its cost limit goes on when it gets a higher one. When no more credit is left, the CSMS stops the session.
- An OCPP 1.6 station, or a 2.1 station without cost limit support, is stopped by the CSMS.

**Most a Station May Charge Ahead** in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#fleet) is an amount (default 50.00 in the company currency). An OCPP 2.1 station may go this far beyond the cost so far before it hears from the CSMS again. It holds no credit: the other cars of the fleet can use the whole rest of the limit.

The session ends with the stop reason **Fleet Credit Limit Reached** (`AccountCreditLimit`) and is billed to the fleet. The station shows the **Fleet Credit Limit Reached** message and the driver receives `payment.AccountCreditLimit`, once per session.

Once per month each, the fleet receives `fleet.CreditLimitWarning` when the open amount reaches the warning percent and `fleet.CreditLimitReached` when it reaches the limit. Both go to the fleet's billing contacts. The reached notice also goes to every active operator with the `fleets:write` permission, and so does the warning while the fleet has no billing contact. Both also go out while a session charges, when its cost raises the open amount to the warning percent or the limit.

When the credit left is too little for another car, the fleet's managers and the operators with `fleets:write` receive `fleet.LimitTooLittleLeft` once per month.

## In This Section

- [How Fleet Money Limits Work](https://www.evtivity.com/docs/csms/fleet-money-limits): What counts toward a money limit, when a start is refused, and when running cars stop.
- [Fleet Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits): Limit how many sessions, how much energy and how much money a fleet uses.

## Next Steps

- [How Fleet Money Limits Work](https://www.evtivity.com/docs/csms/fleet-money-limits)
- [Fleet Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits)
- [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits)
- [Fleet Invoices](https://www.evtivity.com/docs/csms/fleet-invoices)
