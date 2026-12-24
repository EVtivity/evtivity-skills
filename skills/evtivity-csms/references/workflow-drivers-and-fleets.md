# Drivers, tokens and fleets

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

- Drivers > Create Driver (name, email, phone, language). Emails are unique, case-insensitive (`409 DUPLICATE_EMAIL`).
- **Invite to Driver Portal** sends a one-time link valid for 7 days (`POST /v1/drivers/<id>/portal-invite`). `GET /v1/drivers/<id>` shows `portalAccess.status`.
- Deactivating or deleting a driver deactivates all its tokens. Reactivation does not reactivate tokens. **Generate Invoice** groups completed, uninvoiced sessions for a date range.
- Tokens > Create Token: driver, type, value (RFID UID, 4 to 20 characters). Toggle inactive to block a card. A hard delete fails with `409 TOKEN_IN_USE` during a session. A card runs one session at a time by default, set more with Sessions at Once per RFID Card (Settings > Integrations & Features > RFID Cards) or Sessions at Once on the token; prepaid cards always 1; a start past the limit gets `ConcurrentTx` (`references/token-sessions-at-once.md`).
- The Authorize Log tab explains rejected cards (blocked, expired, concurrent_tx, no_credit): `references/token-authorization.md`.
- Fleets > Create Fleet, then add drivers and a pricing group. A driver in several fleets gets the oldest membership's pricing. Bulk Reservations reserve one connector per station. Failed slots do not roll back the rest (`references/fleet-bulk-reservations.md`).
- Local auth list: add and remove tokens (database only), then push. A push sends only the changes when the station still holds the last list, else the full list. Deactivated tokens go as `Blocked`.
