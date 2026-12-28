Generated from https://www.evtivity.com/docs/csms/fleet-page. Do not edit.

# Fleet Page

Every tab of the fleet page, what it shows and which permission it needs.

Click any fleet in the list to open the detail page. The default Details view edits the fleet's name and description. To delete a fleet, remove its drivers first. A fleet with sessions billed on account, reservations or RFID cards cannot be deleted. The **History** tab shows every change and needs `audit:read`.

![Details tab of a fleet with its name, description and the Metrics card](https://www.evtivity.com/screenshots/csms/fleet-detail.png)

The fleet page and its figures count the sessions of a member from the day the driver joined the fleet. They also count every session billed to the fleet account and the sessions of the fleet's RFID cards. Example: a driver joined on March 10 and paid a session on March 5 by credit card. That session is not in the fleet's list or figures.

The **Metrics** card covers the sessions started in the last 12 months: **Total Sessions**, **Total Energy**, **Avg Session Duration**, **Active Drivers** (drivers with at least one session) and **Session Success** (the share of completed sessions among the ended ones). **Total Vehicles** counts the vehicles the fleet's drivers have now.

## Sessions

View the charging sessions of the fleet's drivers and of its RFID cards across all stations. Filter the list by **Member**, by **RFID Card** (with the `fleetCards:read` permission) and by the start date with **From** and **To**. A member filter lists only sessions of that member of the fleet, and an RFID card filter only sessions of that fleet RFID card. The page address keeps both filters. **From** and **To** are days in the time zone of each session's site, in the export too.

A [fleet user](https://www.evtivity.com/docs/csms/fleet-users) sees a line with the sum of all sessions the filters select, for example "42 sessions, 1,250.40 kWh, $487.66 incl. tax". The cost shows with `payments:read`. A click on a session shows the driver, the reason it ended and, with `payments:read`, the parts of its cost and the prices it was charged at.

**Export CSV** (with the `sessions:read` permission) downloads the list with the filters on screen, newest first: session ID, start and end, status, site, station, unit, EVSE, connector, connector type, driver name, the label of a fleet RFID card, and energy in kWh. Operators need `tokens:read` for the label. The cost and currency are included with the `payments:read` permission. Operators also get the RFID card value and the OCPP transaction ID; [fleet users](https://www.evtivity.com/docs/csms/fleet-users) never do. One export covers at most 366 days of start dates (without a date it covers the 366 days up to now) and at most 50,000 sessions. A message after the download says when the file does not hold every session.

![Sessions tab of a fleet with the filters and the list of sessions](https://www.evtivity.com/screenshots/csms/fleet-sessions-tab.png)

A member whose data was erased shows as **Erased Driver** in the session details and as "Erased driver" in the export, in your language. No name or other personal data shows.

## Stations

Add or remove stations associated with the fleet. The list does not limit who charges there. It decides where a fleet RFID card set to **This Fleet's Stations** may charge (see [Where an RFID Card Charges](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits#where-an-rfid-card-charges)).

![Stations tab of a fleet with the stations that belong to it](https://www.evtivity.com/screenshots/csms/fleet-stations-tab.png)

## Vehicles

View vehicles belonging to fleet drivers.

![Vehicles tab of a fleet with the vehicles of its drivers](https://www.evtivity.com/screenshots/csms/fleet-vehicles-tab.png)

## Departures

Enter when each fleet vehicle leaves a Depot and how much energy its next route needs: **Weekly Schedules** for repeating departures, one-off departures with **Add Departure**, or a file with **Import CSV**. With **Fleet Charging** on and the Depot on the **Departure Aware** strategy, each departure shows its state, delivered energy and predicted ready time. Departures a [bus depot system](https://www.evtivity.com/docs/integrations/bus-depot-systems) sends show here too and are read-only while that system is enabled. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

![Fleet Departures tab](https://www.evtivity.com/screenshots/csms/fleet-departures-tab.png)

## Pricing

Assign a pricing group to the fleet. Fleet-level pricing applies to all fleet drivers at all stations, unless the driver has a driver-specific pricing override.

The tariff resolution priority is:

1. Driver-specific pricing (highest priority)
2. Fleet pricing
3. Station pricing
4. Site pricing
5. Default pricing group (lowest priority)

See [Pricing](https://www.evtivity.com/docs/csms/pricing) for full details on tariff resolution.

![Pricing tab of a fleet with the assigned pricing group](https://www.evtivity.com/screenshots/csms/fleet-pricing-tab.png)

## Billing

Operators see the **Billing** tab only with access to all sites.

The **Billing** tab groups the fleet's billing in sub-tabs:

| Sub-tab | Holds |
| --- | --- |
| **Billing Settings** | The **Billing** card (charge on account and **Invoice To**), the **Billing Profile** card and the **Credit Limit** card. It opens first. |
| **Unbilled Sessions** | The sessions not invoiced yet for a month, **Generate Invoice**, and the member invoices. Needs `invoices:read`. |
| **Invoices** | The **Fleet Invoices** card: the fleet's invoices and credit notes. Needs `invoices:read`. |
| **Usage Limits** | The **Usage Limits** card. |

The page address keeps the sub-tab, so a reload or a shared link opens the same one. Opening another fleet tab and coming back opens **Billing Settings**. The **Credit Limit** card shows the credit used against the limit as a bar. See [Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing) for each card.

![Fleet billing tab](https://www.evtivity.com/screenshots/csms/fleet-billing-tab.png)

## Fleet Managers

The **Fleet Managers** tab lists the [fleet users](https://www.evtivity.com/docs/csms/fleet-users) assigned to the fleet, with their name, email, and last sign-in. Click a row to open the user. It shows to users with access to all sites and the `users:read` permission. With `users:write`, **Add Fleet Manager** opens **Create User** with the **Fleet Manager** role and the fleet already chosen. It comes right after the **Drivers** tab and is hidden while **Enable Fleet** is off.

Fleet managers see when and where the fleet's members charged. Inform your fleet members of this as your local privacy law requires.

A new fleet manager gets the fleet manager invitation email: what a fleet manager can do with sessions, invoices, and RFID cards, the fleets by name, and a link to set the password (valid 24 hours). **Resend Invite** on the user sends a new one.
