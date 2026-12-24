# Register RFID cards

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/using-rfid-tokens.md`.

1. Capture the value the card sends: tap it on an online station, then read the rejected attempt in the station's Authorize Log tab or `GET /v1/authorize-attempts` (`drivers:read`). Copy the `idToken` exactly (case, length, leading zeros).
2. Register it on the driver (`drivers:write`):

   ```bash
   curl -s "$EVTIVITY_API/v1/drivers/$DRIVER/tokens" ... -d '{"idToken":"04A1B2C3D4E5F6","tokenType":"ISO14443"}'
   ```

   `tokenType`: `ISO14443` (default for MIFARE cards), `ISO15693`, `Central`, `eMAID`, `KeyCode`, `Local`, `MacAddress`, `NoAuthorization`. Bulk: Tokens page Import CSV or `POST /v1/tokens/import`.
3. Confirm: tap again. The station gets `Accepted`. `Invalid` usually means a format mismatch in the stored value.
4. Offline coverage: add tokens to the station's local list (database only), then push:

   ```bash
   curl -s "$EVTIVITY_API/v1/stations/$STA/local-auth-list/add" ... -d '{"tokenIds":["<token id>"]}'
   curl -s -X POST "$EVTIVITY_API/v1/stations/$STA/local-auth-list/push" -H "Authorization: Bearer $EVTIVITY_TOKEN"
   ```

5. Lost card: deactivate rather than delete (`PATCH /v1/tokens/{id}` with `{"isActive":false}`) so past sessions keep the link. Confirm first.

Free-vend sites accept any card and attribute no driver. 1.6 sends `idTag`, 2.1 sends `idToken` with a type. Registration is the same.
