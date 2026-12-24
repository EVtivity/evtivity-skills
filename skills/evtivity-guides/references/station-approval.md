Generated from https://www.evtivity.com/docs/setup/station-approval. Do not edit.

# Approve or Reject a Station

Decide whether new stations need your approval, then approve or reject a pending station.

## Before You Start

- The station has a record in the CSMS and is pointed at it. See [Station Onboarding](https://www.evtivity.com/docs/setup/station-onboarding).
- You have the `stations:write` permission. To change the policy you need `settings.system:write` and access to all sites.

## Registration Policy

The CSMS has an `ocpp.registrationPolicy` setting with two values:

- `approval-required` **(default)**: new stations land in `pending`. The first BootNotification returns `Pending` and the station polls (per OCPP spec) until you approve it. Recommended for production so unfamiliar hardware doesn't auto-onboard itself.
- `open`: a pending station is accepted at its first BootNotification. The CSMS answers `Accepted`, sets `onboarding_status = accepted` and records the change in the station's **History** tab. The station is online and drivers can charge there without operator approval. A blocked station stays blocked. Convenient for dev/lab; use cautiously in production.

You can change the policy in the dashboard (Settings > Integrations & Features > OCPP) or with the API (`PUT /v1/settings/ocpp.registrationPolicy`). At first install, the seed step reads the `REGISTRATION_POLICY` environment variable.

## Approve a Pending Station

1. Go to **Stations**, filter by **Pending** status.
2. Click the station, review the BootNotification metadata (vendor, model, serial, firmware) reported by the station.
3. Click **Approve**. The CSMS sets `onboarding_status = accepted`. A connected station gets `TriggerMessage(BootNotification)`, so it boots again and goes online without waiting for its next poll.

## Reject a Station

You can also click **Reject** to set `onboarding_status = blocked`, a stronger reject than denying credentials. The CSMS asks you to confirm, then closes the station's connection. A blocked station cannot connect at all: its WebSocket upgrade request is rejected with HTTP 403, even with valid credentials.

## When Another Operator Was Faster

If another operator changed the station first (for example rejected it while you approve), the second action fails with `409 NOT_PENDING` and the page shows the current status.

## Next Steps

- [Verify that the station is online](https://www.evtivity.com/docs/setup/station-onboarding#step-5-verify-its-online) after you approve it.
- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect) when it stays offline.
