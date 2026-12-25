Generated from https://www.evtivity.com/docs/csms/fleet-billing. Do not edit.

# Charge on Account

Bill the charging of a fleet to the fleet instead of to each driver.

Charge on account lets the drivers of a fleet charge without a credit card. Their sessions are billed to the fleet instead of their own credit card, and the fleet pays for them on the fleet invoice. A fleet can also invoice each member for their own sessions. See [Member Invoices](https://www.evtivity.com/docs/csms/fleet-member-invoices).

## Which Fleet Bills a Driver

A driver can belong to several fleets. The oldest membership in a fleet with charge on account wins, as long as the driver has not opted out there. With fleets turned off in the settings, every driver pays by credit card.

The fleet that bills a driver and the fleet that prices a driver can differ. The **Billing** card on the driver page shows both: **Billing fleet** and **Pricing fleet**.

When a driver pricing group applies, the card shows it instead of a pricing fleet, because driver pricing overrides fleet pricing. When the billing fleet invoices each member, the card also shows **Invoiced to**: The driver.

![Driver billing card](https://www.evtivity.com/screenshots/csms/driver-billing-card.png)

## In This Section

- [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup): Turn on charge on account for a fleet, exclude members, and fill in the billing profile.

## How a Session Is Paid

The CSMS decides how a session is paid when it starts, in this order:

1. The roaming partner bills a roaming session.
2. A free vend site charges nothing.
3. A prepaid token pays from its balance.
4. A driver whose fleet bills on account charges on account.
5. Every other driver pays by credit card.

The session keeps this decision. A later change to the fleet does not change a running session.

On account, the driver starts from the portal without a payment method. The CSMS places no pre-authorization hold, for portal starts and RFID starts alike. This also works when payments are turned off. Reservations still need a credit card.

## Billing State

The session page shows a badge with the fleet and the billing state:

- **Unbilled**: the session waits for the fleet invoice.
- **Invoiced**: the session is on an issued invoice.
- **Paid**: the invoice is paid.

![Session billed on account](https://www.evtivity.com/screenshots/csms/session-account-billing.png)

Driver invoices leave account sessions out, so the CSMS never bills a session twice.

A session that was paid by credit card, for example through a hold an operator placed, shows no badge and is not billed to the fleet. When that credit card payment was refused, or its hold was released without a charge, the session is billed to the fleet.

Drivers see the fleet and the billing state of their account sessions in the portal and the mobile app. They never see the fleet invoice. A driver whose fleet invoices each member sees their own member invoices. See [Invoices](https://www.evtivity.com/docs/portal/invoices). Earlier versions of the mobile app show the driver's saved credit card instead of the fleet for an account session, and do not charge it.

## Revenue

An account session counts as revenue once its invoice is paid. Until then the dashboard and the revenue report show it apart as **Billed on Account**.

It counts on the day the invoice is paid, not on the day of the session. A session that costs nothing is not shown apart.

![Billed on account on the dashboard](https://www.evtivity.com/screenshots/csms/dashboard-billed-on-account.png)

## RFID Cards No Member Holds

A fleet RFID card that no member holds charges on account to its fleet:

- It works only while **Enable Fleet** and the fleet's charge on account are on. Otherwise stations refuse the RFID card.
- Its sessions count against the fleet's [credit limit](https://www.evtivity.com/docs/csms/fleet-limits#credit-limit). Stations refuse the RFID card when too little of the limit is left.
- Its sessions are priced with the fleet's pricing group.
- The fleet invoice lists its sessions under **Fleet RFID Cards**, without a driver.
- It never charges from a prepaid balance, as an anonymous or guest session, or for free when its fleet cannot bill it. An RFID card of a fleet holds no prepaid balance.
- A session that is running when the fleet's charge on account is turned off finishes and is billed to the fleet.
- At a [free vend](https://www.evtivity.com/docs/csms/site-page#free-vend) site it charges free, like every RFID card.

## Deleting a Fleet

**Delete** asks for confirmation. When the CSMS refuses the delete, the dialog shows why.

The CSMS refuses to delete a fleet with sessions billed to it and answers `FLEET_HAS_OPEN_BILLING`. Turn off charge on account instead.

The CSMS also refuses to delete a fleet that has bulk reservations, in any status and cancelled ones included, and answers `FLEET_HAS_RESERVATIONS`. They stay as the fleet's history.

The CSMS also refuses to delete a fleet that still owns RFID cards and answers `FLEET_HAS_CARDS`. Move the RFID cards out of the fleet on the Tokens pages, or delete them, first.

## Notifications

Drivers receive `fleet.AccountBillingChanged` when their billing changes:

- The fleet turns charge on account on or off.
- The fleet changes who receives the invoices.
- The driver opts out or back in.
- The driver joins or leaves a fleet that bills on account.

The session receipt of an account session names the fleet and says that no credit card was charged. For a session invoiced to the driver, it says that the session is invoiced to the driver monthly via the fleet.

The fleet's fleet users with `payments:read` receive `fleet.LimitTooLittleLeft` when a money limit refuses a car because too little is left. They also receive `fleet.ManagerCreditLimitWarning` and `fleet.ManagerCreditLimitReached` when the fleet nears or reaches its credit limit. Those with `invoices:read` receive `fleet.ManagerInvoiceIssued` once for each new fleet invoice, with a link to it in the CSMS. Members receive `token.FleetCardAssigned` when a fleet RFID card is given to them and `token.FleetCardTakenBack` when it is taken back.

The sender of a fleet invitation receives `fleet.InvitationAccepted`, `fleet.InvitationDeclined` or `fleet.InvitationExpired`. A driver with a portal account receives `fleet.InvitationExistingDriver` with a link to the portal's **Fleet Invitations** page. Anyone else receives `fleet.InvitationNewDriver` with a link to create an account and join. See [Usage Alerts](https://www.evtivity.com/docs/csms/fleet-usage-limits#usage-alerts) for the usage limit alerts.

A new fleet user, and a fleet user an operator sends **Resend Invite** to, receives `operator.FleetManagerInvite` instead of the operator account email. It is a security template: changing it needs the `settings.system:write` permission.

## Next Steps

- [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup)
- [Fleet Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits)
- [Fleet Invoices](https://www.evtivity.com/docs/csms/fleet-invoices)
