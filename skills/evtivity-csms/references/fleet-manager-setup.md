Generated from https://www.evtivity.com/docs/setup/fleet-manager-setup. Do not edit.

# Set Up a Fleet Manager

Give a fleet customer their own CSMS access, from creating the fleet manager to downloading the first fleet invoice.

A fleet manager is a CSMS user who sees only the fleets assigned to them: when and where the fleet charged, the fleet invoices, the fleet's RFID cards, and the fleet's members. This guide sets one up step by step. The operator steps need access to all sites and the `users:write` permission.

## Before You Start

- Turn on **Enable Fleet** (see [Fleet](https://www.evtivity.com/docs/csms/settings-integrations#fleet)). While it is off, a fleet manager sees only a page saying fleet management is turned off.
- [Create the fleet](https://www.evtivity.com/docs/csms/fleet-create#create-a-fleet) and add its members on the **Drivers** tab.
- To bill the fleet for its charging, open the **Billing Settings** sub-tab of the **Billing** tab. Turn on [charge on account](https://www.evtivity.com/docs/csms/fleet-billing), fill in the billing profile, and set a [credit limit](https://www.evtivity.com/docs/csms/fleet-limits#credit-limit) if you want one.

## 1. Add the Fleet's RFID Cards

Open the fleet and select the **RFID Cards** tab. Add RFID cards one at a time with **Add RFID Card**, or many at once with **Import CSV**. Give an RFID card to a member, or leave it with no member so it charges to the fleet account. You can set a **Monthly Limit** on each RFID card (see [Monthly Limit](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits#monthly-limit)). The fleet manager can also do this later.

## 2. Create the Fleet Manager

1. On the fleet, select the **Fleet Managers** tab and click **Add Fleet Manager**. **Create User** opens with the **Fleet Manager** role and the fleet already chosen.
2. Enter the email address and name. Add more fleets if the user manages several.
3. Confirm it's you with your password or a second factor, then click **Create**.

![Create a fleet manager](https://www.evtivity.com/screenshots/csms/fleet-guide-new-manager.png)

The user now shows on the fleet's **Fleet Managers** tab.

![Fleet Managers tab](https://www.evtivity.com/screenshots/csms/fleet-guide-managers-tab.png)

Fleet managers see when and where the fleet's members charged. Inform the members as your local privacy law requires.

## 3. The Invitation Email

The fleet manager receives an invitation email with a link to set the password. The link is valid for 24 hours. When it expires, open the user and click **Resend Invite**. The email lists what a fleet manager can do.

## 4. Sign In and the Dashboard

After setting the password, the fleet manager signs in to the CSMS and lands on the **Dashboard**. It shows the fleet's sessions and energy and, with the `payments:read` permission, cost and credit limit used. A fleet picker and a date range apply to every card and chart. The fleet cards and charts show only to fleet users. Admins and operators use the [Fleets](https://www.evtivity.com/docs/csms/fleets) pages.

![Fleet manager Dashboard](https://www.evtivity.com/screenshots/csms/fleet-guide-dashboard.png)

The **Charging Sessions** card lists the newest sessions billed to the fleet. Click one to see its details.

## 5. Manage RFID Cards

On the fleet's **RFID Cards** tab, the fleet manager adds cards, gives them to members, renames them, turns them off and on, and sets their monthly limits. **History** on a card lists its changes. Only an operator deactivates a card for good.

![RFID Cards tab](https://www.evtivity.com/screenshots/csms/fleet-guide-cards.png)

The **Monthly Limit** field of the edit dialog sets the most a card may cost in a calendar month. **This Month** shows what it spent. The same dialog sets the card's **Daily Session Limit**, **Sessions at Once Limit** and **Monthly Energy Limit (kWh)**, and **Where This RFID Card Charges**: the whole network, the fleet's stations, or chosen sites (see [Where an RFID Card Charges](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits#where-an-rfid-card-charges)).

![Monthly limit of an RFID card](https://www.evtivity.com/screenshots/csms/fleet-guide-card-limit.png)

## 6. Follow the Fleet's Charging

The **Sessions** tab lists the sessions billed to the fleet at every site. Filter by member, RFID card, or date, and download the list with **Export CSV**. A line above the list adds up the sessions, energy and cost of the filters. Click a session for its details: who charged, why it ended, the parts of its cost and the prices.

![Sessions tab of a fleet with filters and completed sessions](https://www.evtivity.com/screenshots/csms/fleet-guide-sessions.png)

## 7. Download the First Invoice

Fleet invoices show on the **Invoices** sub-tab of the fleet's **Billing** tab once they are issued: each month by the monthly run when **Automatic monthly invoice** is on in the billing profile, or when an operator clicks **Generate Invoice**. The **Billing Settings** sub-tab shows the credit limit, and the **Unbilled Sessions** sub-tab shows the sessions not invoiced yet, also of the running month.

![Fleet Billing tab](https://www.evtivity.com/screenshots/csms/fleet-guide-billing.png)

With the **Manage Fleet Billing Profile** permission (`fleetBilling:write`), which you grant on the user's **Permissions** tab, the fleet manager edits the fleet's billing profile on the **Billing Settings** sub-tab: invoice contacts, company name and address, VAT ID or tax number, and invoice language. You are notified when the VAT ID changes.

Click an invoice to open it and click **Download** for its PDF.

![Issued fleet invoice with its line items and tax rates](https://www.evtivity.com/screenshots/csms/fleet-guide-invoice.png)

## 8. Invite Members

With the **Manage Fleet Members** permission, which the **Fleet Manager** role starts with, the fleet manager invites drivers on the fleet's **Drivers** tab:

1. Click **Invite Driver**.
2. Enter the driver's email address and click **Send Invitation**.

The driver accepts in the driver portal, or creates an account from the email link. The **Invitations** card shows each invitation's status, and **Revoke** closes a pending one. The fleet manager can also remove members. See [Invite a Driver](https://www.evtivity.com/docs/csms/fleet-create#invite-a-driver).

## 9. Set Usage Limits

With `fleetBilling:write`, which you grant on the user's **Permissions** tab, the fleet manager sets the fleet's usage limits on the **Usage Limits** sub-tab of the **Billing** tab: sessions per day, sessions at once, energy per month, and the monthly spending limits of the fleet and of each member. Fleet managers with `payments:read` get an alert when a limit nears or is reached, or leaves too little for another car. A saved energy or spending limit applies to the running sessions at once. See [How Fleet Money Limits Work](https://www.evtivity.com/docs/csms/fleet-money-limits). See [Usage Limits](https://www.evtivity.com/docs/csms/fleet-usage-limits).

## What a Fleet Manager Cannot Do

A fleet manager reaches no other page: no stations, sites, drivers, or other fleets, and of the settings only its own API keys (see [Fleet User API Keys](https://www.evtivity.com/docs/csms/fleet-users#fleet-user-api-keys)). It never sees RFID card values outside its fleet's RFID Cards tab, payment records, or the members' contact details. See [What a Fleet User Sees](https://www.evtivity.com/docs/csms/fleet-users#what-a-fleet-user-sees).

## Next Steps

- [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users) for the permissions of a fleet manager and what each one opens.
- [Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing) for monthly invoices and the billing profile.
- [Fleet RFID Cards](https://www.evtivity.com/docs/csms/fleet-rfid-cards) for the limits and sites of each RFID card.
