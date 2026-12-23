Generated from https://www.evtivity.com/docs/csms/fleets. Do not edit.

# Fleets

Organize drivers and stations into fleets for group management and pricing.

## Overview

Fleets group drivers, stations, and vehicles under a single organizational entity. Use fleets to manage corporate charging programs, municipal vehicle fleets, or any scenario where a group of drivers shares pricing or station access. A fleet can also own RFID cards and have its own [fleet users](https://www.evtivity.com/docs/csms/fleet-users), who see only their fleets.

![Fleets list](https://www.evtivity.com/screenshots/csms/fleets-list.png)

## In This Section

- [Fleet RFID Cards](https://www.evtivity.com/docs/csms/fleet-rfid-cards): Add, assign, limit and block the RFID cards of a fleet.
- [Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing): Bill the charging of a fleet to the fleet instead of to each driver.
- [Fleet Credit and Usage Limits](https://www.evtivity.com/docs/csms/fleet-limits): Limit what a fleet owes and how much its drivers and RFID cards charge.
- [Fleet Invoices](https://www.evtivity.com/docs/csms/fleet-invoices): Create fleet and member invoices, by hand or in the monthly run.

## Create a Fleet

1. Navigate to **Fleets** in the sidebar.
2. Click **Create Fleet**.
3. Enter the fleet name and optional description.
4. Click **Create**.

![Create fleet](https://www.evtivity.com/screenshots/csms/fleets-create.png)

## Fleet Detail

Click any fleet in the list to open the detail page. The default Details view edits the fleet's name and description. To delete a fleet, remove its drivers first. A fleet with sessions billed on account, reservations or RFID cards cannot be deleted. The **History** tab shows every change and needs `audit:read`.

![Fleet detail](https://www.evtivity.com/screenshots/csms/fleet-detail.png)

The **Metrics** card covers the sessions started in the last 12 months: **Total Sessions**, **Total Energy**, **Avg Session Duration**, **Active Drivers** (drivers with at least one session) and **Session Success** (the share of completed sessions). **Total Vehicles** counts the vehicles the fleet's drivers have now.

### Sessions

View the charging sessions of the fleet's drivers and of its RFID cards across all stations. Filter the list by **Member**, by **RFID Card** (with the `fleetCards:read` permission) and by the start date with **From** and **To**. A member filter lists only sessions of that member of the fleet, and an RFID card filter only sessions of that fleet card.

**Export CSV** (with the `sessions:read` permission) downloads the list with the filters on screen, newest first: session ID, start and end, status, site, station, unit, EVSE, connector, connector type, driver name, the label of a fleet RFID card, and energy in kWh. The cost and currency are included with the `payments:read` permission. Operators also get the RFID card value and the OCPP transaction ID; [fleet users](https://www.evtivity.com/docs/csms/fleet-users) never do. One export covers at most 366 days of start dates (without a date it covers the 366 days up to now) and at most 50,000 sessions.

![Fleet sessions](https://www.evtivity.com/screenshots/csms/fleet-sessions-tab.png)

A member whose data was erased shows as **Erased Driver** in the session details and as "Erased driver" in the export (in your language), with no name or other personal data.

### Stations

Add or remove stations associated with the fleet. The list does not limit who charges there. It decides where a fleet RFID card set to **This Fleet's Stations** may charge (see [Where an RFID Card Charges](https://www.evtivity.com/docs/csms/fleet-rfid-cards#where-an-rfid-card-charges)).

![Fleet stations](https://www.evtivity.com/screenshots/csms/fleet-stations-tab.png)

### Vehicles

View vehicles belonging to fleet drivers.

![Fleet vehicles](https://www.evtivity.com/screenshots/csms/fleet-vehicles-tab.png)

### Departures

Enter when each fleet vehicle leaves a Depot and how much energy its next route needs: **Weekly Schedules** for repeating departures, one-off departures with **Add Departure**, or a file with **Import CSV**. With **Fleet Charging** on and the Depot on the **Departure Aware** strategy, each departure shows its state, delivered energy and predicted ready time. Departures a [bus depot system](https://www.evtivity.com/docs/integrations/bus-depot-systems) sends show here too and are read-only while that system is enabled. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

![Fleet Departures tab](https://www.evtivity.com/screenshots/csms/fleet-departures-tab.png)

### Drivers

Add or remove drivers from the fleet. Each member shows with their avatar, or initials when the driver has none. Drivers in a fleet inherit the fleet's pricing group when no driver-specific pricing is assigned.

To add drivers:

1. Click **Add Driver**.
2. Search for drivers by name or email.
3. Select a driver in the results and click **Add Driver**. A fleet with charge on account also needs `payments:write`.

To remove a driver, click the remove icon next to their name.

![Fleet drivers](https://www.evtivity.com/screenshots/csms/fleet-drivers-tab.png)

#### Invite a Driver

An invitation lets a driver join the fleet with their own consent, also a driver who has no account yet.

1. On the **Drivers** tab, click **Invite Driver**.
2. Enter the driver's email address.
3. Click **Send Invitation**.

A driver with a portal account gets an email and sees the invitation on the portal's **Fleet Invitations** page, where they accept or decline it. Anyone else gets an email with a link to create an account and join the fleet. The link works also while portal self-registration is off. See [Fleet Invitations](https://www.evtivity.com/docs/portal/fleet-invitations).

The **Invitations** card lists each invitation with its status (**Pending**, **Accepted**, **Declined**, **Revoked** or **Expired**), **Invited By**, **Sent** and **Expires**. **Revoke** closes a pending invitation, and its link stops working.

- An invitation expires after 7 days.
- Sending to an address with a pending invitation replaces it.
- At most 5 invitations per address and fleet go out per 24 hours (revoked and declined ones count), at most 20 per user per hour and 100 per fleet per 24 hours. Past these the CSMS answers `FLEET_INVITATION_RATE_LIMITED` with the limit reached, its size and the seconds until it frees (`details`, and the `Retry-After` header), and the Invite Driver dialog names the limit and the time you can send again. Each limit is deployment configuration (`FLEET_INVITATION_ADDRESS_DAILY_LIMIT`, `FLEET_INVITATION_USER_HOURLY_LIMIT`, `FLEET_INVITATION_FLEET_DAILY_LIMIT`, see [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables)). The numbers here are the defaults.
- The CSMS answers the same for every address, so nobody learns from the reply whether a driver account exists. An inactive or erased driver gets no email.
- The sender receives a notice when the driver accepts or declines, or when the invitation expires.
- A driver joins only while the sender may still manage the fleet's members. Otherwise the invitation is revoked when the driver tries to join.

Operators invite and remove members with `fleets:write`. An operator with access to specific sites can invite only to a fleet without a pricing group and without charge on account. [Fleet users](https://www.evtivity.com/docs/csms/fleet-users) need the **Manage Fleet Members** permission (`fleetMembers:write`): they see **Invite Driver**, the **Invitations** card and **Remove** for their fleets. Drivers cannot leave a fleet themselves.

Invitations need **Enable Fleet** on. While it is off, the CSMS refuses them with `FLEET_DISABLED`.

### Pricing

Assign a pricing group to the fleet. Fleet-level pricing applies to all fleet drivers at all stations, unless the driver has a driver-specific pricing override.

The tariff resolution priority is:

1. Driver-specific pricing (highest priority)
2. Fleet pricing
3. Station pricing
4. Site pricing
5. Default pricing group (lowest priority)

See [Pricing](https://www.evtivity.com/docs/csms/pricing) for full details on tariff resolution.

![Fleet pricing](https://www.evtivity.com/screenshots/csms/fleet-pricing-tab.png)

### Billing

Operators see the **Billing** tab only with access to all sites.

The **Billing** tab groups the fleet's billing in four sub-tabs:

| Sub-tab | Holds |
| --- | --- |
| **Billing Settings** | The **Billing** card (charge on account and **Invoice To**), the **Billing Profile** card and the **Credit Limit** card. It opens first. |
| **Unbilled Sessions** | The sessions not invoiced yet for a month, **Generate Invoice**, and the member invoices. Needs `invoices:read`. |
| **Invoices** | The **Fleet Invoices** card: the fleet's invoices and credit notes. Needs `invoices:read`. |
| **Usage Limits** | The **Usage Limits** card. |

The page address keeps the sub-tab, so a reload or a shared link opens the same one. Opening another fleet tab and coming back opens **Billing Settings**. The **Credit Limit** card shows the credit used against the limit as a bar. See [Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing) for each card.

![Fleet billing tab](https://www.evtivity.com/screenshots/csms/fleet-billing-tab.png)

### Fleet Managers

The **Fleet Managers** tab lists the [fleet users](https://www.evtivity.com/docs/csms/fleet-users) assigned to the fleet, with their name, email, and last sign-in. Click a row to open the user. It shows to users with access to all sites and the `users:read` permission. With `users:write`, **Add Fleet Manager** opens **Create User** with the **Fleet Manager** role and the fleet already chosen. It comes right after the **Drivers** tab and is hidden while **Enable Fleet** is off.

Fleet managers see when and where the fleet's members charged. Inform your fleet members of this as your local privacy law requires.

A new fleet manager gets the fleet manager invitation email: what a fleet manager can do with sessions, invoices, and RFID cards, the fleets by name, and a link to set the password (valid 24 hours). **Resend Invite** on the user sends a new one.

### Bulk Reservations

Create and manage batch reservations for fleet vehicles across multiple stations in one go.

The tab shows to operators with `reservations:read`. Creating and cancelling bulk reservations needs `reservations:write`. Fleet users do not see the tab.

#### Create a Bulk Reservation

1. Open the **Bulk Reservations** tab on the fleet detail page.
2. Click **New Bulk Reservation**.
3. Set a name (optional), starts-at, and expires-at.
4. For each station you want to reserve, add a slot:
   - Search for a station (search-as-you-type).
   - Pick a connector from the dropdown that appears once a station is chosen. A station without connectors shows **No Connectors**.
   - Optionally assign a driver (search-as-you-type).
5. Click **Add Station** to add more slots, up to 100 per bulk reservation. A station can be in several slots, one connector each: a connector already chosen in another slot is not offered again.
6. Click **Create**.

The name does not need to be unique: two bulk reservations of a fleet can have the same name.

#### Validation

The same date checks as the single-reservation flow apply: start cannot be in the past, end must be at least 60 seconds in the future, the window must be at least 60 seconds wide, and the duration cannot exceed the system-wide `reservation.maxHours` cap when set.

#### Result

Each slot is processed independently. The result toast reports the count of confirmed and failed slots. When a slot fails, the **Bulk Reservation Result** dialog lists each slot that was not reserved with its station and reason. A failed slot does not roll back the others. The bulk reservation keeps the slots that succeeded. A slot rejected at create is not stored.

#### Status

| Status | Meaning |
|---|---|
| scheduled | Every live slot waits for its start |
| active | At least one slot is on its station or in use, and no slot was lost |
| partial | A slot is still live, and another slot was cancelled or expired |
| completed | Every slot ended, and at least one was used |
| expired | Every slot ended, none was used, and at least one expired |
| cancelled | Every slot was cancelled, or an operator cancelled the bulk reservation |

The status follows the slots. `completed`, `expired` and `cancelled` are final: a later slot change does not move the bulk reservation.

#### Cancellation

Click the trash icon on any row to cancel all slots in that bulk reservation. This sends `CancelReservation` to every station holding an active slot and marks the bulk reservation as `cancelled`. When some slots cannot be cancelled, the status shows `partial`. Slots already used by an in-progress charging session are unaffected.

![Fleet bulk reservations](https://www.evtivity.com/screenshots/csms/fleet-reservations-tab.png)
