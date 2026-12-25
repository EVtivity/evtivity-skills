Generated from https://www.evtivity.com/docs/csms/token-page. Do not edit.

# Token Page and Statuses

The tabs of the token page, the token statuses, and the notices drivers get.

## Token Detail

Click any token in the list to view its detail page.

![Details tab of a prepaid RFID card with its prepaid balance and Sessions at Once](https://www.evtivity.com/screenshots/csms/token-detail.png)

The detail page has these tabs:

- **Details** - token value, type, assigned driver, **Sessions at Once**, creation date, and active status. Edit and Delete actions live here. The page header shows the label under the token value; edit it here.
- **Sessions** - charging sessions whose OCPP Authorize matched this specific token (filtered by `charging_sessions.token_id`, not driver id).
- **History** - paginated `token_audit_log` showing every lifecycle event (created, updated, activated, deactivated, revoked, deleted, imported) with the actor name (operator or driver, linked to their detail page) and free-text notes.
- **Authorize Log** - paginated `authorize_attempts` filtered to this token, with the outcome and the reason in plain words. The code stands beside it, for example **Already Charging** (`concurrent_tx`) or **Not Allowed Here** (`not_at_this_location`). See [Authorize Log](https://www.evtivity.com/docs/csms/token-authorization#authorize-log). Useful for forensic triage when a driver reports a swipe was rejected.

## Token Statuses

| Status | Description |
|--------|-------------|
| Active | Token can be used to authenticate and start sessions |
| Revoked | Token was deactivated and is rejected as Blocked |
| Inactive | Token is turned off without a recorded deactivation time and is rejected as Blocked |
| Expired | Token is active but past its expiry and is rejected as Expired |

Toggle a token between active and inactive from the detail page. Deactivated tokens are rejected by the OCPP authorize handler. For a deactivated token, the **Details** tab shows when it was deactivated, by whom (Operator, Driver, System or Fleet), and the reason. You can enter or change the **Deactivation Reason** of an inactive token.

### Expiry

Set **Expires** on the token's edit form, or leave it empty for a token that does not expire. After that time stations refuse the token as Expired. A token on a local authorization list carries its expiry to the station.

### Reactivation by Drivers

A driver can turn an RFID card back on in the portal only when the driver turned it off. An RFID card the operator deactivated stays off until an operator reactivates it. The portal shows it as deactivated by the operator.

### Deactivated Drivers

When a driver is deactivated, the driver's tokens are deactivated. When you make the driver active again, you choose which of these tokens to reactivate. See [Reactivate a Driver](https://www.evtivity.com/docs/csms/driver-remove#reactivate-a-driver). A token you leave out can be reactivated later on its own page. While the driver is inactive, you cannot create a token for the driver, reactivate one of the driver's tokens, or assign an active token to the driver. The CSMS also refuses an active token of an inactive driver at authorization.

### Driver Self-Service

Under **Settings** > **Integrations & Features** > **RFID Cards**, turn off **Drivers Manage Their RFID Cards** to manage every driver RFID card yourself. Drivers then see their RFID cards in the portal and the mobile app but cannot add, rename, deactivate, reactivate or remove one. Deactivate a lost RFID card for the driver on this page.

## Notifications

| Event | When it fires |
|-------|---------------|
| `token.Added` | A new RFID card is registered (operator dashboard, driver portal, or CSV import) |
| `token.Removed` | Operator hard-deletes a token |
| `token.Deactivated` | Operator or driver toggles an RFID card to inactive, or removes it from the portal (which is a soft-delete) |
| `token.Reactivated` | A previously deactivated RFID card is toggled back to active. Distinct template from `token.Added` so the driver does not read "card added" when it's the same physical RFID card returning. |

All these events respect per-driver notification preferences and dispatch through the standard email/SMS channels.
