Generated from https://www.evtivity.com/docs/csms/fleet-billing. Do not edit.

# Charge on Account

Bill the charging of a fleet to the fleet instead of to each driver.

Charge on account lets the drivers of a fleet charge without a card. Their sessions are billed to the fleet instead of their own card, and the fleet pays for them on the fleet invoice. A fleet can also invoice each member for their own sessions. See [Member Invoices](https://www.evtivity.com/docs/csms/fleet-invoices#member-invoices).

## Turn It On

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab. Operators see the **Billing** tab only with access to all sites.
2. Click the **Charge on Account** switch.
3. Confirm the change.

Each affected driver receives a notification. Turning the switch off works the same way. New sessions are then paid by card. Running sessions keep how they started. Sessions not billed yet stay billed to the fleet.

Changing the switch needs the `fleets:write` and `payments:write` permissions. Every change is recorded in the fleet history.

Charge on account cannot be turned on while services of an earlier release are still connected.

## Members Who Pay by Card

The **Drivers** tab has a **Charge on Account** switch for each member. Turn it off for a member who pays by card although the fleet bills on account. The driver is notified when the fleet bills on account.

![Charge on account per fleet member](https://www.evtivity.com/screenshots/csms/fleet-drivers-billing-tab.png)

## Billing Profile

The **Billing Profile** card on the **Billing Settings** sub-tab of the **Billing** tab sets who the fleet invoice goes to and how it is issued. Click **Edit** to change it.

- **Billing contacts**: the email addresses that receive the fleet invoice, one per line, up to 10.
- **Legal name**, address and **VAT ID or tax ID**: the bill-to block printed on the invoice. Without a legal name the invoice uses the fleet name.
- **Invoice language**: the language of the fleet invoice and its email.
- **Payment terms (days)**: the days from issue to the due date. Leave it empty to use the payment terms in **Settings** > **Payment** > **Invoices**.
- **Invoice date**: **Day the invoice is issued** (the default) or **Last day of the billed month**. With the last day of the billed month, a fleet invoice or member invoice issued after the month end is dated on that day and numbered in that month (for example `INV-202610-...` for October), and its due date counts from that day. An invoice of the current month is dated today.
- **Automatic monthly invoice**: the monthly run invoices the fleet for the previous month and emails the invoice to the billing contacts. See [Monthly Run](https://www.evtivity.com/docs/csms/fleet-invoices#monthly-run). It needs at least one billing contact. Without one the CSMS answers `FLEET_BILLING_CONTACT_REQUIRED`.
- **Buyer Reference**: the reference the fleet asks you to quote in the e-invoice, for example the Leitweg-ID of a German public buyer. When it is empty, the e-invoice quotes the fleet ID.
- **Endpoint Scheme** and **Endpoint ID**: the fleet's Peppol participant ID, needed for Peppol BIS and PINT e-invoices. Enter both or neither.
- **Reverse Charge**: the fleet's own invoices carry no VAT and state that the fleet owes it. Every line is billed at 0% on its net. It applies only when the fleet's billing country differs from your company's country. A fleet in your company's country, or one whose country is not known, is billed with VAT. It needs the VAT ID. See [Reverse Charge](https://www.evtivity.com/docs/csms/e-invoicing#reverse-charge).

The VAT ID must match the format of its country prefix, for example `DE` and 9 digits. The check covers the EU member states (Greece as `EL`), `GB` and `XI`, and the Australian ABN. Other prefixes pass a general format check.

![Fleet billing profile](https://www.evtivity.com/screenshots/csms/fleet-billing-profile.png)

Changing the profile needs the `fleets:write` and `payments:write` permissions. Every change is recorded in the fleet history with the fields that changed.

A [fleet user](https://www.evtivity.com/docs/csms/fleet-users) with the **Manage Fleet Billing Profile** permission (`fleetBilling:write`) edits the billing contacts, the legal name and address, the VAT ID or tax ID, the invoice language, the buyer reference, and the e-invoice endpoint of its own fleets. The payment terms, the invoice date, automatic monthly invoicing, and reverse charge stay with operators. While reverse charge is on, the billing country and the VAT ID stay with operators too: only an operator with `fleets:write` and `payments:write` can change them, and any other change is refused with `FLEET_REVERSE_CHARGE_LOCKED`. The VAT ID is printed on the invoice: a new one applies to invoices issued after the change, and invoices already issued keep theirs. Every change of the VAT ID notifies the operators who manage fleet billing (users with access to every site who hold `payments:write` or `fleetBilling:write`), and every change shows in the fleet history under the name of the user who made it. Billing contacts are not verified before invoices are sent to them, whoever adds them.

## Which Fleet Bills a Driver

A driver can belong to several fleets. The oldest membership in a fleet with charge on account wins, as long as the driver has not opted out there. With fleets turned off in the settings, every driver pays by card.

The fleet that bills a driver and the fleet that prices a driver can differ. The **Billing** card on the driver page shows both: **Billing fleet** and **Pricing fleet**.

When a driver pricing group applies, the card shows it instead of a pricing fleet, because driver pricing overrides fleet pricing. When the billing fleet invoices each member, the card also shows **Invoiced to**: The driver.

![Driver billing card](https://www.evtivity.com/screenshots/csms/driver-billing-card.png)

## How a Session Is Paid

The CSMS decides how a session is paid when it starts, in this order:

1. The roaming partner bills a roaming session.
2. A free vend site charges nothing.
3. A prepaid token pays from its balance.
4. A driver whose fleet bills on account charges on account.
5. Every other driver pays by card.

The session keeps this decision. A later change to the fleet does not change a running session.

On account, the driver starts from the portal without a payment method. The CSMS places no pre-authorization hold, for portal starts and RFID starts alike. This also works when payments are turned off. Reservations still need a card.

## Billing State

The session page shows a badge with the fleet and the billing state:

- **Unbilled**: the session waits for the fleet invoice.
- **Invoiced**: the session is on an issued invoice.
- **Paid**: the invoice is paid.

![Session billed on account](https://www.evtivity.com/screenshots/csms/session-account-billing.png)

Driver invoices leave account sessions out, so the CSMS never bills a session twice.

A session that was paid by card, for example through a hold an operator placed, shows no badge and is not billed to the fleet.

Drivers see the fleet and the billing state of their account sessions in the portal and the mobile app. They never see the fleet invoice. A driver whose fleet invoices each member sees their own member invoices. See [Invoices](https://www.evtivity.com/docs/portal/invoices). Earlier versions of the mobile app show the driver's saved card instead of the fleet for an account session, and do not charge it.

## Revenue

An account session counts as revenue once its invoice is paid. Until then the dashboard and the revenue report show it apart as **Billed on Account**.

It counts on the day the invoice is paid, not on the day of the session. A session that costs nothing is not shown apart.

![Billed on account on the dashboard](https://www.evtivity.com/screenshots/csms/dashboard-billed-on-account.png)

## RFID Cards No Member Holds

A fleet RFID card that no member holds charges on account to its fleet:

- It works only while **Enable Fleet** and the fleet's charge on account are on. Otherwise stations refuse the card.
- Its sessions count against the fleet's [credit limit](https://www.evtivity.com/docs/csms/fleet-limits#credit-limit). Stations refuse the card when the limit is reached.
- Its sessions are priced with the fleet's pricing group.
- The fleet invoice lists its sessions under **Fleet RFID Cards**, without a driver.
- It never charges from a prepaid balance, as an anonymous or guest session, or for free when its fleet cannot bill it. A card of a fleet holds no prepaid balance.
- A session that is running when the fleet's charge on account is turned off finishes and is billed to the fleet.
- At a [free vend](https://www.evtivity.com/docs/csms/sites#free-vend) site it charges free, like every RFID card.

## Deleting a Fleet

**Delete** asks for confirmation. When the CSMS refuses the delete, the dialog shows why.

The CSMS refuses to delete a fleet with sessions billed to it and answers `FLEET_HAS_OPEN_BILLING`. Turn off charge on account instead.

The CSMS also refuses to delete a fleet that has bulk reservations, in any status and cancelled ones included, and answers `FLEET_HAS_RESERVATIONS`. They stay as the fleet's history.

The CSMS also refuses to delete a fleet that still owns RFID cards and answers `FLEET_HAS_CARDS`. Move the cards out of the fleet on the Tokens pages, or delete them, first.

## Notifications

Drivers receive `fleet.AccountBillingChanged` when their billing changes: when the fleet turns charge on account on or off, when it changes who receives the invoices, when they opt out or back in, and when they join or leave a fleet that bills on account. The session receipt of an account session names the fleet and says that no card was charged. For a session invoiced to the driver, it says that the session is invoiced to the driver monthly via the fleet.

The fleet's fleet users with `payments:read` receive `fleet.ManagerCreditLimitWarning` and `fleet.ManagerCreditLimitReached` when the fleet nears or reaches its credit limit. Those with `invoices:read` receive `fleet.ManagerInvoiceIssued` once for each new fleet invoice, with a link to it in the CSMS. Members receive `token.FleetCardAssigned` when a fleet RFID card is given to them and `token.FleetCardTakenBack` when it is taken back.

The sender of a fleet invitation receives `fleet.InvitationAccepted`, `fleet.InvitationDeclined` or `fleet.InvitationExpired`. A driver with a portal account receives `fleet.InvitationExistingDriver` with a link to the portal's **Fleet Invitations** page. Anyone else receives `fleet.InvitationNewDriver` with a link to create an account and join. See [Usage Alerts](https://www.evtivity.com/docs/csms/fleet-limits#usage-alerts) for the usage limit alerts.

A new fleet user, and a fleet user an operator sends **Resend Invite** to, receives `operator.FleetManagerInvite` instead of the operator account email. It is a security template: changing it needs the `settings.system:write` permission.
