Generated from https://www.evtivity.com/docs/guides/troubleshooting. Do not edit.

# Troubleshooting

Common operator pain points encountered during day-to-day CSMS operation and how to resolve them.

This page is a growing FAQ for issues operators run into in the field. Each entry lists the symptom, the likely cause, and the fastest fix.

## Contents

- [Phantom or stuck charging session won't end](#stuck-session)
- [Connector status is stuck or stale](#stuck-status)
- [Session starts but no power is delivered (SuspendedEV)](#suspended-ev-no-power)
- [Session faulted with stopped reason EndRequestFailed](#session-end-failed)
- [Drivers do not see the AI option on a new support case](#driver-ai-not-offered)
- [A driver support case went straight to the support team](#driver-ai-skipped)
- [The secrets-setup service exits with code 1](#secrets-setup-failed)
- [A service refuses to start because the settings key differs](#settings-key-differs)
- [A service refuses to start on an older Docker Engine](#docker-engine-too-old)
- [Docker Compose reports that a port is already allocated](#port-allocated)
- [The image build stops with cannot allocate memory](#build-out-of-memory)

## Phantom or stuck charging session won't end

### Symptom

A charging session shows as **active** in the dashboard but has clearly ended in the real world:

- The driver unplugged hours ago, but the session is still running.
- Energy stopped accumulating, the connector is back to **Available**, but the session is still listed as active.
- A new driver tries to start on the same EVSE and gets `409 EVSE_IN_USE` even though the connector is empty.
- A test or simulator session never received a proper stop and is now permanent in the database.

### Why it happens

A charging session is closed in the CSMS only when one of these arrives from the station:

- `TransactionEvent` with `eventType: Ended` (OCPP 2.1)
- `StopTransaction` (OCPP 1.6)
- The result of an operator-initiated `RequestStopTransaction`

If the station never sends one of these, the session record stays `active` in the database forever. Common causes:

- Firmware bug or network drop right at session end so the stop event was never delivered.
- Station crashed or lost power without flushing its buffered events.
- A simulator or test fixture was killed before it sent the stop event.
- The station was rebooted while a session was still active.

The active session record blocks new starts on the same EVSE - the `EVSE_IN_USE` guard refuses a second start until the first session is closed.

### Fix

On the station's **EVSE & Connectors** tab, click the red **Stop active session** icon (square in a circle) on the EVSE row. Confirm the prompt. The CSMS dispatches an OCPP `RequestStopTransaction` to the station for that transaction. When the station acknowledges, it sends back the missing end event and the session is closed normally - final cost, energy, and duration are computed the same way as a driver-initiated stop.

The button is enabled only when the CSMS has an active session recorded for that EVSE. If the EVSE is free, there's nothing to stop.

### If it doesn't work

- **Station offline.** `RequestStopTransaction` only reaches connected stations. The session stays active until the station comes back. Bring it online first; in most cases it catches up and emits the missing end event on reconnect.
- **Station rejected the stop.** Some firmware refuses `RequestStopTransaction` if it has already cleared its own transaction state. When the station answers `Rejected` with reason `TxNotFound`, the CSMS ends the session the normal way (completed at its last metered energy, with final cost and receipt). Any other rejection leaves the session active, and the dashboard still shows **Stop request sent**: check the station's OCPP message log for the reply. Power-cycle the station; on reconnect it usually emits a fresh `StatusNotification` and the missing end event.
- **No active session on this EVSE.** The button reports `No active session on this EVSE`. The session you're seeing might belong to a different EVSE on the same station - check the Sessions tab and locate the EVSE the session was started on.

## Connector status is stuck or stale

### Symptom

The **EVSE & Connectors** tab on a station shows a status that doesn't match physical reality:

- A connector still shows **Charging** several minutes after the driver pressed Stop.
- A connector shows **Occupied** or **EVConnected** long after the cable was unplugged.
- After a CSMS restart, every station's connector status looks frozen at whatever it was at restart time.

### Why it happens

The connector badge on the dashboard reads `connectors.status` in the database. That field is only written when the station sends one of:

- `StatusNotification` (the canonical path)
- `TransactionEvent` with a `chargingState` value (OCPP 2.1 enrichment)

If the station never sends a follow-up `StatusNotification` after a state change - common with some firmware after a remote stop, after a network blip, or on certain OCPP 2.1 stations that bundle the post-stop state into `TransactionEvent` only - the badge stays at whatever it was last set to until the next status report arrives.

### Fix

Click the **Refresh connector status** icon (circular arrow) on the EVSE row in the station's **EVSE & Connectors** tab. The button dispatches an OCPP `TriggerMessage` to the station, waits up to ~10 seconds for the station to report back, and refreshes the dashboard with the latest value.

The CSMS picks the right `requestedMessage` based on protocol and whether a transaction is active, because OCPP 2.1 splits the state across two channels:

- **OCPP 1.6** - always `TriggerMessage(StatusNotification)`. 1.6 statuses are already fine-grained (`Charging`, `Preparing`, `Finishing`, `SuspendedEV`, `SuspendedEVSE`), so a single StatusNotification gives the accurate state.
- **OCPP 2.1, active session** - `TriggerMessage(TransactionEvent)`. The 2.1 `StatusNotification` only carries the coarse connector-level value (`Occupied`); the fine-grained `chargingState` (`Charging`, `EVConnected`, `SuspendedEV`, etc.) lives on `TransactionEvent`. Triggering a fresh `TransactionEvent` returns the current `chargingState`, which the projection writes to `connectors.status`.
- **OCPP 2.1, no active session** - `TriggerMessage(StatusNotification)`. There's no transaction to refresh, so the connector-level value is all the station has.

The result lands in the same projection path as a spontaneous status update, so the dashboard refreshes the same way it would if the station had reported on its own.

### Even if the badge is wrong, two drivers cannot start on the same connector

The CSMS enforces a server-side guard: starting a session is refused with `409 EVSE_IN_USE` whenever an active session already exists on that EVSE, regardless of what the connector badge currently says. So if the badge is briefly stale, a second driver attempting to start will still be rejected - the door stays closed.

### If it doesn't work

- **Station offline.** The button is disabled when the station isn't connected. Get the station back online first; the badge will refresh automatically once it sends its first status report after reconnect.
- **Station rejected the trigger** (rare). Some firmware advertises `NotImplemented` for `TriggerMessage`. The badge then keeps the cached value. Power-cycle the station or wait for the next spontaneous report.
- **Status truly hasn't changed yet** - the station's actual state is what the badge says. Check the OCPP message log on the station detail page for recent inbound `StatusNotification` and `TransactionEvent` entries.

## Session starts but no power is delivered (SuspendedEV)

### Symptom

A session starts cleanly but no energy flows. The OCPP message log on the station detail page shows a `TransactionEvent` shortly after the session starts with `triggerReason: ChargingStateChanged` and `transactionInfo.chargingState: SuspendedEV`. The cable is connected, the contactor never closes, and meter values stay flat at zero.

### Why it happens

`SuspendedEV` is the OCPP 2.1 charging state the station reports when the EV refuses to draw current. In most field cases this is a real EV-side condition: battery already at the configured charge limit, the car's scheduled-charging feature is active, or the vehicle simply needs to be woken up.

It also fires when the station offers less power than the EV will accept, including zero. The most common operator-side cause is a leftover charging profile that caps the offered current or power below the EV's minimum acceptance threshold. A `ChargingStationMaxProfile` or `TxDefaultProfile` with a `limit` of 0 (or a value lower than the EV's floor, typically 6 A) makes the station offer almost nothing, and the EV responds with `SuspendedEV` instead of `Charging`. Stale smart-charging templates pushed earlier and never cleared are a frequent culprit.

### Fix

Open the station detail page and go to the **Charging Profiles** tab. You have two options:

1. **Clear all profiles.** Click **Clear All Profiles** and confirm. The CSMS sends OCPP `ClearChargingProfile` to remove every profile it may clear, across every purpose and stack level (one clear per purpose on OCPP 2.1). External constraints and local generation profiles stay, because a CSMS may not clear them. If one of them caps the offer, it shows in **View Composite Schedule**. Use this when you don't need any CSMS profiles active and want a clean slate.
2. **Identify and fix the offending profile.** Click **Refresh from Station** to pull the station's current profile list. Inspect each entry's `chargingSchedule` periods and look for `limit` values that are 0 or unreasonably low for the connector type (for example, a 32 A AC connector with a 6 A or lower limit). Either edit the offending profile to a sensible limit and re-push, or click the trash icon on that row to delete it.

After clearing, ask the driver to unplug and replug. Some EVs cache the previous offer and won't retry until the session restarts.

### If it doesn't work

- **Profiles stack.** A station can have several active profiles at once and applies the most restrictive limit at each point in time. Clearing one isn't enough if a second profile still caps the offer. Click **View Composite Schedule** to see the merged schedule the station is actually using; that is the offer the EV is reacting to.
- **Load management is the source.** EVtivity load management sets a `ChargingStationMaxProfile` on the whole station. If the site is over its power budget, the allocation can drop the per-EVSE limit low enough to trigger `SuspendedEV`. Check the site's load management status.
- **Power offer below EV minimum.** Some EVs refuse to charge below 6 A or have a higher minimum on DC. If your tariff floor or load-management settings cap the offer that low, the car will sit in `SuspendedEV` indefinitely. Raise the floor.
- **Real EV-side cause.** If no profile is restricting the offer and load management is not active, the cause is on the vehicle: battery full or near the configured charge limit, a scheduled-charging feature is on (Tesla Scheduled Departure, Ford or GM off-peak schedule), or the EV needs to be woken up by opening a door or touching the manufacturer app.
- **Cable not fully latched.** A loose CP signal can present the same way to the CSMS. Re-seat the connector and listen for the contactor click.

## Session faulted with stopped reason EndRequestFailed

### Symptom

- Operators receive the **Session End Failed** alert.
- The session has the status faulted, the stopped reason `EndRequestFailed`, and a cost of 0.
- The pre-authorization hold of the session is cancelled, so the driver was not charged.
- The **Billing** card on the **Details** tab of the session shows the **Not billed** badge.

### Why it happens

The CSMS ends some sessions itself, for example when a new transaction starts on the same EVSE or the station no longer knows the transaction. When ending such a session fails 5 times, the CSMS gives up. It faults the session, sets its cost to 0, and cancels any pre-authorization hold, so the driver is not charged for a session the CSMS could not close. The energy the driver received stays unbilled until an operator bills it.

### Fix

Bill the session from the session detail page:

1. Open the session from the Sessions page.
2. On the **Details** tab, click **Bill Session** in the **Billing** card.
3. Confirm in the **Bill This Session?** dialog.

The CSMS recomputes the cost from the tariff up to the last meter value of the session. It then debits the balance of a prepaid token, or charges the driver's default saved card without the driver present. The session becomes completed and the driver receives a session receipt. See [Billing a Session the CSMS Could Not End](https://www.evtivity.com/docs/csms/sessions#billing-a-session-the-csms-could-not-end).

### If it doesn't work

- **The card cannot be charged.** When the card is declined or needs 3D Secure, the driver has no saved card, the session is a guest session, or the prepaid balance cannot be debited, the CSMS marks the session for manual billing. The session becomes completed with its recomputed cost and shows the **Manual Billing** badge. Collect the amount shown in the **Billing** card outside the platform, for example by invoice or bank transfer. Select **Manual Billing** in the status filter of the Sessions page to list these sessions.
- **No Bill Session button.** The button requires both the `sessions:write` and `payments:write` permissions.
- **The button is disabled.** Its tooltip gives the reason, for example a payment the provider has not settled yet or another billing of the session in progress. Roaming sessions, free vend sessions, sessions without a tariff, and sessions already paid cannot be billed.

## Drivers do not see the AI option on a new support case

### Symptom

You turned on driver AI support, but drivers who open a new support case in the portal or the mobile app go straight to the case form. They never see **Ask AI first** and **Send to the team**.

### Why it happens

The portal and the app offer the AI analysis only when the CSMS reports it as available. That needs all of these:

- **Offer AI analysis to drivers** is on in **Settings > AI > Driver Support**.
- A provider is selected for driver support, and that provider has an API key in **Settings > AI > Providers and Keys**.
- The provider endpoint is accepted. A custom base URL that the CSMS refuses, such as a private address outside development, turns the option off.

The app or portal build must also know the consent notice the CSMS reports. An older build of the mobile app that has no consent step, or no text for the current notice version, shows the form without the choice and creates a normal case.

### Fix

1. Open **Settings > AI > Driver Support**. Turn on **Offer AI analysis to drivers** and select a provider. A warning under the provider means it has no API key.
2. Add the key in **Settings > AI > Providers and Keys**.
3. Save, then reload the portal page. Saved AI settings take up to a minute to apply, and an open portal page checks the features again after a few minutes.
4. Ask drivers who use the mobile app to update it.

### If it doesn't work

- **The settings read fails.** When the CSMS cannot read the AI settings, it reports the option as off and logs a warning in the API log. Check the API log for `Driver AI settings could not be read`.
- **The driver saw the choice, but the form asks again.** The consent notice changed while the form was open. The portal or app shows the new notice, and the driver chooses once more.

## A driver support case went straight to the support team

### Symptom

A driver chose **Ask AI first**, but the case reached your team without an automatic answer. The **Driver Consent** card on the case shows the AI state **AI Analysis Skipped** or **AI Analysis Failed**.

### Why it happens

The CSMS sends a case to your team instead of the AI when the AI step cannot run. The reason under the AI state tells you which check stopped it:

| Reason | Cause |
|--------|-------|
| **Too many requests** | The driver went over **AI requests per driver per minute** |
| **The driver reached the daily limit** | The driver went over **AI-analyzed requests per driver per day** |
| **AI budget reached** | The company or site monthly budget, or **Tokens per driver per day**, is used up |
| **Driver AI support is off** | Driver AI support was turned off, or the provider has no usable key |
| **The driver account is inactive** | The driver account was deactivated |
| **No data to analyze** | The CSMS found no data for the case |
| **AI provider error** | The provider failed on every attempt (3 attempts) |
| **The answer failed the safety checks** | The answer was invalid twice and was not shown to the driver |

### Fix

Handle the case as any other case. The driver already sees **We sent your request to the support team.**

To let more cases through, raise the limits in **Settings > AI > Driver Support**, or the monthly budgets in **Settings > AI > Usage and Limits**. See [Driver AI Support](https://www.evtivity.com/docs/csms/support-cases#driver-ai-support) for the defaults.

### If it doesn't work

- **Many cases fail with AI provider error.** Check the API key and the provider status, and look for provider errors in the worker log.
- **Budgets look unused.** Check **Settings > AI > Usage and Limits** for the company and site totals of the month. See [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage).

## The secrets-setup service exits with code 1

### Symptom

`docker compose up` stops. The `secrets-setup` service exits with code 1, and its log shows `settings_encryption_key is missing and the database volume already holds data encrypted with another key`.

### Why it happens

The database volume holds data, but the secrets volume stores no settings key, and `.env` sets none. A new key cannot read the credentials stored in the database, so the service refuses to generate one.

### Fix

Choose one:

1. Set `SETTINGS_ENCRYPTION_KEY` in `.env` to the key the database was written with.
2. Restore the stack's secrets volume from a backup.
3. Delete the database with `docker compose down -v`. This deletes all data.

Check the log with `docker compose logs secrets-setup`.

## A service refuses to start because the settings key differs

### Symptom

The api, ocpp or another service exits right after the start. Its log shows `SETTINGS_ENCRYPTION_KEY in .env or the shell differs from the key stored in the secrets volume`.

### Why it happens

The stored credentials were encrypted with the key in the secrets volume. A different key in `.env` or the shell cannot read them, so the service refuses to start.

### Fix

1. Remove `SETTINGS_ENCRYPTION_KEY` from `.env`, or set it to the stored key. `./scripts/compose-secrets-env.sh` writes the stored key into `.env`.
2. Run `docker compose up -d` again.

## A service refuses to start on an older Docker Engine

### Symptom

The api, ocpp or another service exits right after the start. Its log shows `holds the whole secrets volume, not one service's grants: Docker Engine 26 or later is required`.

### Why it happens

Each service mounts only its own part of the secrets volume. Docker Engine before 26 ignores that limit and mounts the whole volume, so the service refuses to start.

### Fix

1. Check the version with `docker version --format '{{.Server.Version}}'`.
2. Update to Docker Engine 26 or later, or Docker Desktop 4.29 or later.
3. Run `docker compose up -d` again.

## Docker Compose reports that a port is already allocated

### Symptom

`docker compose up` stops with `port is already allocated` or `address already in use`.

### Why it happens

Another program or another stack holds one of the host ports, for example 7100 or 5433.

### Fix

1. Find the program, for example with `lsof -i :7100` on macOS or Linux.
2. Stop it, or move the EVtivity host port with a port variable in `.env`, for example `CSMS_PORT=7200`. See [Host Ports](https://www.evtivity.com/docs/deployment/docker-compose#host-ports).
3. Run `docker compose up -d` again.

## The image build stops with cannot allocate memory

### Symptom

`./scripts/docker-build.sh` or `docker compose up` stops during the build with `ResourceExhausted` or `cannot allocate memory`.

### Why it happens

Docker has too little memory for the build.

### Fix

1. Get the newest files with `git pull` in the `evtivity-csms` folder. The first build needs less memory with them.
2. Give Docker at least 8 GB of memory. In Docker Desktop, set it under **Settings > Resources**.
3. Run the command again. It reuses the finished build steps.
