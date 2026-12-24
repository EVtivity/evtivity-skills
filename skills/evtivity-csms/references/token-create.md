Generated from https://www.evtivity.com/docs/csms/token-create. Do not edit.

# Create, Import and Delete Tokens

Add an RFID card or another token, import many from a CSV file, and delete a token.

At the end the driver can start a session with the new token.

## Before You Start

- You have the `tokens:write` permission.
- To link a token to a driver, you also have `drivers:write`, and the driver is active.

## Create a Token

1. Navigate to **Tokens** in the sidebar.
2. Click **Create Token**.
3. Enter the **Token**. For an RFID card, this is the RFID card UID.
4. Choose the **Type**.
5. Optionally enter a **Label**, at most 100 characters, such as "Pool RFID card, fleet 3". The driver sees the label in the portal and the app and can change it. A token moved to another driver loses its label, except a fleet RFID card.
6. Optionally select the **Driver** to assign the token to.
7. Optionally enter **Sessions at Once**, how many charging sessions the RFID card may run at the same time. Leave it empty to use the company setting. See [Sessions at Once](https://www.evtivity.com/docs/csms/token-sessions-at-once).
8. Click **Create**.

![Create Token form with the token, type, label, driver and Sessions at Once](https://www.evtivity.com/screenshots/csms/tokens-create.png)

Drivers can also add RFID cards themselves through the portal's Account page.

## Delete a Token

Operator delete from the dashboard is a hard delete - the `driver_tokens` row is removed. To preserve historical session linkage and the audit trail, the system blocks deletion when an active charging session still references the token: `DELETE /v1/tokens/:id` returns `409 TOKEN_IN_USE` until the session ends. Cancel or finish the session, then retry. The token of a Plug & Charge contract cannot be changed or deleted here (`409 PNC_CONTRACT_TOKEN_LOCKED`).

Driver-side removal from the portal is a soft delete - the row stays with `is_active = false` and `revoked_reason = "Removed by driver"`. The token can be re-added later by the same driver without losing its historical link to past sessions.

## Import and Export

**Export CSV** downloads the tokens the list shows, with the same search and filters, in the columns `idToken`, `tokenType`, `driverEmail`, `isActive`, `expiresAt` and `label`. **Import CSV** reads the same columns. A row with a problem is listed as an error, and the other rows are imported. Examples are an unknown token type, an unknown or inactive driver, or a token that already exists.

## Next Steps

- [Token Page and Statuses](https://www.evtivity.com/docs/csms/token-page)
- [Sessions at Once](https://www.evtivity.com/docs/csms/token-sessions-at-once)
- [Using RFID Tokens](https://www.evtivity.com/docs/setup/using-rfid-tokens)
