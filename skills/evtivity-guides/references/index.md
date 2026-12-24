Generated from the page titles and descriptions of https://www.evtivity.com/docs. Do not edit.

# Page index

Every documentation page of this skill, in website menu order. The files are in this directory.

- `evses-and-connectors.md`: EVSEs and Connectors. How OCPP 1.6, 2.0.1 and 2.1 describe EVSEs and connectors, how EVtivity stores them, and what operators and drivers see.
- `charging-site-connection-setups.md`: Charging Site Connection Setups. The five ways a charging site connects to EVtivity over OCPP, what the CSMS sees in each, and when station units apply.
- `station-lifecycle.md`: Charging Session Lifecycle. How OCPP 1.6 and OCPP 2.1 stations move through their connector states from plug-in to unplug.
- `how-drivers-start-and-pay.md`: How Drivers Start and Pay. The five ways a driver starts a charging session and how each one is paid, from the portal and app to RFID cards, guest QR checkout and payment terminals.
- `start-in-app-or-browser.md`: Start in the App or Browser. How a driver starts and pays in the driver portal, the mobile app or the guest checkout.
- `start-with-rfid-card.md`: Start with an RFID Card. How an RFID card starts a session, and whether a prepaid balance, a fleet or a credit card pays for it.
- `start-at-payment-terminal.md`: Start at a Payment Terminal. How a driver pays with a credit card at the station, without an account or an app.
- `ev-charging-behaviors.md`: EV Charging Behaviors. Vehicle-specific quirks that surface in OCPP states. When a station reports SuspendedEV, prolonged EVConnected, or unusual stop reasons, the cause is usually on the vehicle side.
- `ev-behaviors-by-brand.md`: Charging Behaviors by Car Brand. How Tesla, Hyundai, Kia, Nissan, Ford, VW, Audi and Porsche cars behave while they charge, and what the station reports.
- `reservations.md`: How Reservations Work. How EV charger reservations work across the industry, what OCPP standardizes, and how EVtivity implements scheduled and immediate reservations.
- `reservations-in-evtivity.md`: How EVtivity Handles Reservations. How EVtivity stores a reservation, holds the station at the start time, and exposes both in the API.
- `how-reservations-end.md`: How Reservations End. What cancels, uses or expires a reservation, which reason EVtivity records, and when a fee applies.
- `station-display-messages.md`: How Station Screens Work. How EV chargers display messages today, what the OCPP 2.x spec defines, and how EVtivity drives the on-charger screen.
- `evtivity-station-screens.md`: How EVtivity Updates Station Screens. Which screen slots EVtivity manages, what triggers an update, and what OCPP 1.6 stations show.
- `station-onboarding.md`: Station Onboarding. Register a new charging station in EVtivity CSMS and bring it online for the first time.
- `station-bulk-onboarding.md`: Add Stations by API or CSV. Create station records through the REST API, or import many stations at once from a CSV file.
- `station-approval.md`: Approve or Reject a Station. Decide whether new stations need your approval, then approve or reject a pending station.
- `using-rfid-tokens.md`: Using RFID Tokens. Register manufacturer-supplied RFID cards in EVtivity and use them to start charging at your stations.
- `fleet-manager-setup.md`: Set Up a Fleet Manager. Give a fleet customer their own CSMS access, from creating the fleet manager to downloading the first fleet invoice.
- `white-labeling.md`: Brand Your Network. Rebrand the EVtivity CSMS and driver portal with your network's identity - logo, colors, domain, content, and notifications.
- `branding-domain.md`: Set Up Your Domain and TLS. Run the portal, the API and the OCPP endpoint under your own host names.
- `branding-company.md`: Set Up Your Company Branding. Set your logo, name, colors, invoices, currency, tax display, legal documents and analytics IDs.
- `branding-messages.md`: Brand Your Messages. Send emails and SMS under your own name and show your own texts on station displays.
- `stations.md`: Stations. Register charging stations, manage connectors, and configure OCPP settings.
- `station-status.md`: Station Status. What the onboarding status and the station status mean, and how to approve or block a station.
- `station-disable.md`: Disable or Delete a Station. Take a station out of service, put it back, or block it for good.
- `ocpp-commands.md`: OCPP Commands. Send OCPP commands to a station by hand or through the API, and read the result.
- `station-message-templates.md`: Station Message Templates. The template editor, variables, settings and tax note of the messages on station screens.
- `sessions.md`: Sessions. Monitor charging sessions, review transaction details, and track energy delivery and costs.
- `session-page.md`: Session Page. Every tab of the session page, the parts of the cost, and the actions you can take.
- `session-idle-time.md`: How Idle Time Is Detected. When a connected car counts as idle, and which signals the CSMS uses to detect it.
- `reservation-settings.md`: Reservation Settings. Turn reservations on or off for the network, a site or a station, and set their limits.
- `reservation-page.md`: Reservation Page, Statuses and Errors. The tabs of the reservation page, every status, cancel reason, audit action and error code.
- `smart-charging-schedules.md`: How Charging Schedules Take Effect. Choose between scheduling in the car and a charging profile, and know what each does to a session.
- `smart-charging-templates.md`: Charging Profile Templates. Create a charging profile template, push it to the matching stations and check the result.
- `smart-charging-stations.md`: Charging Profiles of a Station. See, push, clear and refresh the charging profiles of one station.
- `users.md`: Users. Manage operator users with role-based access control, granular permissions, and site-level access restrictions.
- `user-create.md`: Create a User. Create an operator user with a role and an access, and send the invitation.
- `user-permissions.md`: User Permissions. The page and settings permissions, and how to change them for one user.
- `notifications.md`: Notifications. Configure notification templates, channels, and delivery settings for OCPP, driver, and system events.
- `notifications-ocpp-events.md`: OCPP Events. Get an email or a webhook call when a station sends a certain OCPP message.
- `audit-logs.md`: Audit Logs. Per-entity history of every operator-initiated change across sites, stations, drivers, fleets, users, support cases, certificates, settings, and more.
- `portal-setup.md`: Driver Portal Overview. What drivers see in the portal: charging, QR codes, guest checkout and their account.
- `station-does-not-connect.md`: A Station Does Not Connect. The station stays offline, stays pending, is refused or shows no connectors.
- `sessions-and-connectors.md`: Charging Sessions and Connectors. A session does not end, shows the wrong state, gives no power or was not billed.
- `session-does-not-end.md`: A Charging Session Does Not End. The car is gone, but the session is still active and blocks the EVSE.
- `connector-status-stuck.md`: A Connector Shows the Wrong Status. The status of a connector in the dashboard does not match the station.
- `session-without-power.md`: A Session Starts Without Power. The session is active and the cable is in, but the car takes no energy (SuspendedEV).
- `session-not-billed.md`: A Session Was Not Billed. The CSMS could not end a session, set it to faulted and charged nothing (EndRequestFailed).
