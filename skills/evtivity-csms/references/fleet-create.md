Generated from https://www.evtivity.com/docs/csms/fleet-create. Do not edit.

# Create a Fleet and Add Drivers

Create a fleet, add its drivers, and invite drivers who join with their own consent.

At the end the fleet exists, and its drivers belong to it.

## Before You Start

- You have the `fleets:write` permission. Adding a driver to a fleet with charge on account also needs `payments:write`.
- To invite drivers, **Enable Fleet** is on in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#fleet).

## Create a Fleet

1. Navigate to **Fleets** in the sidebar.
2. Click **Create Fleet**.
3. Enter the fleet name and optional description.
4. Click **Create**.

![Create Fleet form with the name and description of the fleet](https://www.evtivity.com/screenshots/csms/fleets-create.png)

## Add or Remove Drivers

Add or remove drivers from the fleet. Each member shows with their avatar, or initials when the driver has none. Drivers in a fleet inherit the fleet's pricing group when no driver-specific pricing is assigned.

To add drivers:

1. Click **Add Driver**.
2. Search for drivers by name or email.
3. Select a driver in the results and click **Add Driver**. A fleet with charge on account also needs `payments:write`.

To remove a driver, click the remove icon next to their name and confirm with **Remove Driver**. The driver account stays. The fleet's RFID cards the driver holds are taken back and turned off, and the driver's vehicles leave the vehicle list. A session that is running goes on and stays billed to the fleet.

![Drivers tab of a fleet with its members, Add Driver and Invite Driver](https://www.evtivity.com/screenshots/csms/fleet-drivers-tab.png)

## Invite a Driver

An invitation lets a driver join the fleet with their own consent, also a driver who has no account yet.

1. On the **Drivers** tab, click **Invite Driver**.
2. Enter the driver's email address.
3. Click **Send Invitation**.

A driver with a portal account gets an email and sees the invitation on the portal's **Fleet Invitations** page, where they accept or decline it. Anyone else gets an email with a link to create an account and join the fleet. The link works also while portal self-registration is off. See [Fleet Invitations](https://www.evtivity.com/docs/portal/fleet-invitations).

The **Invitations** card lists each invitation with its status (**Pending**, **Accepted**, **Declined**, **Revoked** or **Expired**), **Invited By**, **Sent** and **Expires**. **Revoke** closes a pending invitation, and its link stops working.

- An invitation expires after 7 days.
- Sending to an email address with a pending invitation replaces it. The older one shows **Replaced by a newer invitation**. **Revoked** shows only for an invitation somebody closed.
- At most 5 invitations per address and fleet go out per 24 hours. Revoked and declined ones count. The other limits are 20 per user per hour and 100 per fleet per 24 hours. Past these the CSMS answers `FLEET_INVITATION_RATE_LIMITED` with the limit reached, its size and the seconds until it frees (`details`, and the `Retry-After` header). The Invite Driver dialog names the limit and the time you can send again. Each limit is deployment configuration (`FLEET_INVITATION_ADDRESS_DAILY_LIMIT`, `FLEET_INVITATION_USER_HOURLY_LIMIT`, `FLEET_INVITATION_FLEET_DAILY_LIMIT`, see [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables)). The numbers here are the defaults.
- The CSMS answers the same for every address, so nobody learns from the reply whether a driver account exists. An inactive or erased driver gets no email.
- The sender receives a notice when the driver accepts or declines, or when the invitation expires.
- A driver joins only while the sender may still manage the fleet's members. Otherwise the invitation is revoked when the driver tries to join.

Operators invite and remove members with `fleets:write`. An operator with access to specific sites can invite only to a fleet without a pricing group and without charge on account. [Fleet users](https://www.evtivity.com/docs/csms/fleet-users) need the **Manage Fleet Members** permission (`fleetMembers:write`): they see **Invite Driver**, the **Invitations** card and **Remove** for their fleets. Drivers cannot leave a fleet themselves.

Invitations need **Enable Fleet** on. While it is off, the CSMS refuses them with `FLEET_DISABLED`.

## Next Steps

- [Fleet Page](https://www.evtivity.com/docs/csms/fleet-page)
- [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup)
- [Fleet RFID Cards](https://www.evtivity.com/docs/csms/fleet-rfid-cards)
