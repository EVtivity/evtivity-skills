# More operator workflows

Hand-written part of the evtivity-csms skill (not generated from the website). The page references in this folder are the source of truth: open the one each section names. The confirm-before-you-act rules and API basics of `SKILL.md` apply here too.

## Smart charging and load management (`references/smart-charging-templates.md`, `references/load-management-setup.md`)

- Smart charging: Settings > Smart Charging > Create. Pick a purpose, Absolute or Recurring, stack level, periods and a target filter. Check **Matching Stations**, then **Push to Stations**.
- Load management: Site > Load Mgmt. Add panels and circuits, assign stations to circuits, add unmanaged loads. Toggle **Enable Load Management**, pick Equal Share or Priority Based (1 to 10, default 5). Stations without a circuit are not managed. Priority and minimum power per station: `references/load-management-stations.md`. To find out which limit method a station follows, run the Charging Limit Check (`references/load-management-limit-check.md`).

Confirm: push history per station (Accepted, Rejected, Failed), the Load Mgmt power bar and allocation history, Station > Smart Charging > View Composite Schedule (`references/smart-charging-stations.md`).

## Users and settings (`references/user-create.md`, `references/settings.md`)

- Users > Create User: first and last name, email, mobile, role. The user gets an invitation email to set a password. Role defaults are copied, then edit on the Permissions tab (`references/user-permissions-edit.md`).
- New users see nothing until you grant **All sites** or specific sites under Site Access (`references/site-access.md`). Drivers, tokens, fleets, pricing, settings and roaming are not filtered by site access.
- Settings tab permissions: Company Info, Marketing, Content, Sustainability `settings.system`; Notification `settings.notification`; Payment `settings.payment` (provider actions also `payments:write`); Integrations & Features `settings.integrations`; Security `settings.security`; API Keys `settings.apiKeys`.
- API keys show the token once. Revoking is permanent (`references/settings-api-keys.md`).

## Invoices and payments (`references/invoices.md`, `references/payments.md`)

- An issued invoice never changes: correct it with **Issue Credit Note** (full credit only), which releases its payments (`references/invoice-credit-note.md`).
- Money moves only through recorded payments. An overpayment leaves money to assign; release an allocation to move money between invoices, record a refund for money paid back outside EVtivity, reverse a payment entered by mistake (`references/payment-assign.md`, `references/payment-refund.md`). Changes are permanent and audited: confirm amounts with the user first.
- Every ledger write takes a `requestId` (UUID): reuse the same id when you retry, so the money is recorded once. Payments of method `provider` (card captures) are refused by hand with `PROVIDER_PAYMENT_LOCKED`.

## Notifications and display messages (`references/notifications.md`, `references/settings-notifications.md`, `references/display-messages.md`)

- Set up SMTP and Twilio first (Settings > Notification) and use **Send Test**.
- Notifications page: edit Driver and System event templates (Handlebars). Driver events have an **Active** switch per type; four access types are locked on (400 `NOTIFICATION_EVENT_REQUIRED`, `references/notifications-driver-events.md`). System events are always on. OCPP events are off until you set a channel (email or webhook) and recipient (`references/notifications-ocpp-events.md`). Webhooks to private addresses are blocked unless listed in **Allowed private webhook hosts**.
- History tab: a `failed` row shows the reason (`references/notifications-sent.md`).
- Display messages (OCPP 2.0.1 and 2.1): Station > Display Messages. Per-state screens: **Enable Station Messages** (Settings > Integrations & Features > Messages; `references/station-message-templates.md`, `references/settings-station-messages.md`).

## Roaming, certificates, reports (`references/roaming-partners.md`, `references/plug-and-charge.md`, `references/reports.md`, `references/nevi-compliance.md`)

- Roaming: enable it and set country code, party ID and business name in Settings > Integrations & Features. Roaming > Partners > Create Partner, share the registration token or click **Register**. Roaming > Locations: toggle **Published** per site (`references/roaming-locations.md`). API only: credit a CDR with `POST /v1/ocpi/cdrs/credit` (`references/roaming-cdrs.md`), pull a module with `POST /v1/ocpi/partners/<id>/sync/<locations|tariffs|cdrs>`. Confirm: partner status `Connected`.
- Plug and Charge: Settings > Integrations & Features > Plug & Charge, pick Hubject, Manual or Local, **Test Connection**. While off, Certificates is hidden (routes 403).
- Reports > Generate: Revenue, Utilization, Energy, Station Health, Sessions, Sustainability, Driver Activity or NEVI Compliance as CSV, PDF or XLSX, or on a schedule. Both take Site and Station filters (not NEVI), and Sessions and Driver Activity a Driver filter (`drivers:read`): `references/report-periods.md`. CO2 needs a carbon region per site (`references/site-carbon-region.md`). NEVI needs 97% uptime, is always XLSX, excluded downtime per station: `GET /v1/nevi/excluded-downtime`.

## Maintenance windows (`references/maintenance.md`)

1. Site > Maintenance > **Schedule maintenance**. Choose Now or Scheduled, the end time, stations, message, reason and the session policy.
2. The worker sends ChangeAvailability(Inoperative), shows the message, cancels overlapping reservations without a fee, and with **Stop gracefully** stops sessions. At the end it restores the stations.

```bash
curl -s "$EVTIVITY_API/v1/sites/<siteId>/maintenance/events" "${auth[@]}" \
  -d '{"eventType":"one_off","plannedStartAt":"2026-10-10T02:00:00Z","plannedEndAt":"2026-10-10T04:00:00Z","activeSessionPolicy":"ignore","reason":"Panel work"}'
```

Confirm: the Maintenance History columns Taken Offline, Re-asserted and Restored (`references/maintenance-rollout.md`). Reservations in the window fail with `409 RESERVATION_DURING_MAINTENANCE`. For one station with no end time, use Disable Station (`references/station-disable.md`).


## Reservations (`references/reservation-create.md`, `references/reservation-manage.md`)

- Reservations > Create Reservation: station, EVSE, driver, start and expiry. A future start is `scheduled` and sent at start time. Otherwise ReserveNow goes out now.
- Enablement is global (`reservation.enabled`), per site and per station. Any off returns `403 RESERVATION_DISABLED` (`references/reservation-settings.md`). A driver reservation needs a default card (`400 PAYMENT_METHOD_REQUIRED`).
- Window errors: `RESERVATION_WINDOW_TOO_SHORT`, `RESERVATION_EXPIRES_TOO_SOON`, `RESERVATION_STARTS_IN_PAST`, `RESERVATION_TOO_LONG` (`reservation.maxHours`, default 3), `RESERVATION_CONFLICT` (`references/reservation-page.md`).
- Operator cancels charge a fee only with **Charge cancellation fee** ticked, inside the window (`references/reservation-fees.md`).


## Local Controllers (`references/local-controllers.md` and the `local-controller-*` pages)

- Off by default: Settings > Integrations & Features > Station > **Enable Local Controllers**. While off, every `/v1/local-controllers` route answers `400 LOCAL_CONTROLLER_DISABLED` (`references/local-controller-turn-on.md`).
- Register the controller before it connects (`POST /v1/local-controllers`). A controller is left out of every station list. Its own station page opens from the controller page (`references/local-controller-register.md`).
- A member joins from the controller's Members tab or the station page (Connect Through Local Controller). It must be at the controller's site, on security profile 2 or 3. OCPP 1.6 and offline stations need the address entered by hand (`references/local-controller-members.md`).
- A delegated panel refuses Departure Aware and every manual limit on members and the controller (`400 CHARGING_PROFILE_LOAD_MANAGED`): `references/local-controller-delegate-panel.md`, `references/local-controller-power-sharing.md`.
- Held transaction messages: fix the cause first, then Retry Held Messages. The controller's admin page (**Refused Messages**) exports them and deletes exported ones. A deleted message never reaches the CSMS (`references/local-controller-held-messages.md`).
- During an outage the controller stores messages with every function, `Proxy` too. `Proxy` alone answers no RFID card. A new Universal mode controller starts with `AuthorizationCache`, so cards the CSMS accepted at the site keep working. A full store drops some meter updates, never the start or end of a transaction (`references/local-controller-offline.md`, `references/local-controller-storage.md`).
- Universal mode (`references/local-controller-universal-mode.md`, start: `references/local-controller-universal-start.md`): the controller works with any OCPP CSMS and is set up on its own admin page (CSMS, panel layout, admitted stations). At the CSMS each station shows as an ordinary station, the controller does not appear (`references/local-controller-universal-stations.md`). Stations sign in with their password by default; certificate sign-in (security profile 3) needs the station client CA, the controller's own client certificate (Certificate page) and the station in **Profile 3 stations** (Members page), and the CSMS must accept the controller's certificate for each such station (`references/local-controller-universal-certificates.md`). A profile 3 station never falls back to a password; refused certificates: evtivity-troubleshoot N. Lost admin password: restart with `LC_ADMIN_RESET` set to a new value (`references/local-controller-universal-manage.md`). CSMS commands reach the stations unchanged. The controller's station maximum sits at each station's top stack level. A lower CSMS station maximum goes out at once and caps the station, and a command that could lift the controller's limit waits for room (`InternalError` when room does not come in time, evtivity-troubleshoot O): `references/local-controller-universal-limits.md`.
- Another vendor's controller (`references/local-controller-other-vendors.md`): needs OCPP 2.0.1 or 2.1 and security profile 2 or 3. No delegated panel (`409 LOCAL_CONTROLLER_EXTENSION_UNSUPPORTED`), held message reports or controller updates; its **Details** show **Extension**: **OCA Standard**. Its own connection accepts only BootNotification, Heartbeat, NotifyReport, NotifyEvent, SignCertificate, SecurityEventNotification, the firmware and log status messages and the EVtivity DataTransfer; the CSMS refuses the rest. Connected OCPP 2.0.1 and 2.1 members join through SetNetworkProfile without the member list when it answers `UnknownComponent` or `UnknownVariable` for `EVtivityLocalController.ZoneConfigSchemaVersions`; its own setup must admit them. A version outside the EVtivity line shows **Unsupported Version**, which blocks only a delegated panel.

## Firmware and station configurations (`references/firmware-updates.md`, `references/station-configuration-templates.md`)

- Firmware: Settings > Firmware Campaign > Create (name, HTTPS firmware URL, version, optional signing certificate and signature, set both or neither: `references/signed-firmware-updates.md`). Start Campaign sends UpdateFirmware to online stations. A failed install marks the station faulted until the next install or **Enable Station**.
- Configuration templates are bound to one OCPP version: 1.6 keys (ChangeConfiguration), 2.1 component and variable (SetVariables, also pushed to OCPP 2.0.1 stations). Push, then the CSMS refreshes and checks drift. Station > Configurations > **Refresh from Station** reads the live values (`references/station-configurations.md`).

## More pages

- Free vend (`references/free-vend.md`): any token is accepted and payment is skipped. Turning it off does not revert station configuration: edit or remove its templates.
- Sessions and refunds (`references/session-page.md`): Refund from the Payment tab on captured payments (`POST /v1/sessions/<id>/refund`). A `faulted` session with stopped reason `EndRequestFailed` (Session End Failed alert) is not billed: Details > Billing > **Bill session** (`POST /v1/sessions/<id>/rebill`). Uncharged ones become **Manual billing** (collect outside the platform): `references/session-manual-billing.md`. Payment provider detail: evtivity-integrations.
- Access logs (`references/access-logs.md`, `references/audit-logs.md`): tabs CSMS, Portal, API, Workers. Each entity has a History tab, the global audit page is `/audit` (`GET /v1/audit`, `audit:read`). Retention: Settings > Data Retention (`references/settings-system.md`).
- Support cases (`references/support-cases.md`): public messages reach the driver, internal notes do not. Refund a linked session from the case (`POST /v1/support-cases/<id>/refund`, `references/support-case-refund.md`). AI Draft never sends (`references/ai-support-draft.md`).
- AI (`references/settings-ai.md`): off until turned on in Settings > AI. A change runs only after a signed-in user confirms it (API keys get `AI_CONFIRMATION_REQUIRES_SESSION`).
- Conformance testing (`references/conformance-testing.md`): Settings > Conformance > **Run Tests**. Command line runner and results: evtivity-conformance.
- SIMs (`references/sims.md`, `references/sims-attach.md`): shown while a SIM provider or station signal reads are on. Nothing is fetched before Confirm SIM. Deactivate SIM never changes the provider. Site-restricted users see only SIMs confirmed at their stations.
