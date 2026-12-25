# Drivers, RFID cards and fleets

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/using-rfid-tokens.md`, `references/fleet-manager-setup.md`, `references/driver-create.md`, `references/fleet-create.md`.

## Drivers, tokens and fleets

- Drivers > Create Driver (name, email, phone, language). Emails are unique, case-insensitive (`409 DUPLICATE_EMAIL`).
- **Invite to Driver Portal** sends a one-time link valid for 7 days (`POST /v1/drivers/<id>/portal-invite`). `GET /v1/drivers/<id>` shows `portalAccess.status`.
- Deactivating or deleting a driver deactivates all its tokens. When you make the driver active again, the form lists the tokens turned off with the driver: check the ones that may work again (`references/driver-remove.md`). **Generate Invoice** groups completed, uninvoiced sessions for a date range.
- Tokens > Create Token: driver, type, value (RFID UID, 4 to 20 characters). Toggle inactive to block a card. A hard delete fails with `409 TOKEN_IN_USE` during a session. A card runs one session at a time by default, set more with Sessions at Once per RFID Card (Settings > Integrations & Features > RFID Cards) or Sessions at Once on the token; prepaid cards always 1; a start past the limit gets `ConcurrentTx` (`references/token-sessions-at-once.md`).
- The Authorize Log tab explains rejected cards (blocked, expired, concurrent_tx, no_credit): `references/token-authorization.md`.
- Fleets > Create Fleet, then add drivers and a pricing group. A driver in several fleets gets the oldest membership's pricing. Bulk Reservations reserve one connector per station. Failed slots do not roll back the rest (`references/fleet-bulk-reservations.md`).
- Local auth list: add and remove tokens (database only), then push. A push sends only the changes when the station still holds the last list, else the full list. Deactivated tokens go as `Blocked`.

## Register RFID cards

1. Capture the value the card sends: tap it on an online station, then read the rejected attempt in the station's Authorize Log tab or `GET /v1/authorize-attempts` (`drivers:read`). Copy the `idToken` exactly (case, length, leading zeros).
2. Register it on the driver (`drivers:write`):

   ```bash
   curl -s "$EVTIVITY_API/v1/drivers/$DRIVER/tokens" "${auth[@]}" -d '{"idToken":"04A1B2C3D4E5F6","tokenType":"ISO14443"}'
   ```

   `tokenType`: `ISO14443` (default for MIFARE cards), `ISO15693`, `Central`, `eMAID`, `KeyCode`, `Local`, `MacAddress`, `NoAuthorization`. Bulk: Tokens page Import CSV or `POST /v1/tokens/import`.
3. Confirm: tap again. The station gets `Accepted`. `Invalid` usually means a format mismatch in the stored value.
4. Offline coverage: add tokens to the station's local list (database only), then push:

   ```bash
   curl -s "$EVTIVITY_API/v1/stations/$STA/local-auth-list/add" "${auth[@]}" -d '{"tokenIds":["<token id>"]}'
   curl -s -X POST "$EVTIVITY_API/v1/stations/$STA/local-auth-list/push" -H "Authorization: Bearer $EVTIVITY_TOKEN"
   ```

5. Lost card: deactivate rather than delete (`PATCH /v1/tokens/{id}` with `{"isActive":false}`) so past sessions keep the link. Confirm first.

Free-vend sites accept any card and attribute no driver. 1.6 sends `idTag`, 2.1 sends `idToken` with a type. Registration is the same.

## Fleet managers

- A fleet manager is a CSMS user with the Fleet Manager role and Fleets access, limited to its fleets: their dashboard, the sessions billed to the fleet, fleet invoices and the fleet's RFID cards. Fleets must be on, and only an all-site user creates one.
- Fleet RFID cards charge the fleet account, also when a member holds one, and only while the fleet bills on account; otherwise the station refuses them. An RFID card can carry a monthly spending limit.
- Money limits of a fleet or RFID card: a start is refused when too little is left for the session fee and the first kWh, and running cars stop together at the limit (`references/fleet-money-limits.md`).
- Fleet billing and invoices: evtivity-billing.
