Generated from https://www.evtivity.com/docs/csms/token-sessions-at-once. Do not edit.

# Sessions at Once

How many vehicles one RFID card can charge at the same time, and where to change it.

An RFID card runs one charging session at a time unless you allow more. To let one RFID card charge several vehicles at the same time, for example a pool RFID card shared by a team, raise the limit:

- For every RFID card: set **Sessions at Once per RFID Card** under **Settings** > **Integrations & Features** > **RFID Cards** (default 1). See [RFID Cards](https://www.evtivity.com/docs/csms/settings-integrations#rfid-cards).
- For one RFID card: set **Sessions at Once** when you create the token, or on the **Details** tab with **Edit**. The RFID card's value replaces the company setting. Leave it empty to use the company setting.

Enter a whole number from 1 to 100. The **Details** tab shows the RFID card's value, or, when the RFID card has none, the company setting with its value, such as **Company setting (2)**. Changing it needs `tokens:write`, and also `fleetCards:write` for a fleet RFID card. Drivers cannot change it in the portal or the mobile app.

- A prepaid RFID card always runs one session at a time. Its **Details** tab shows **1 (prepaid RFID card)**.
- An Autocharge vehicle runs one session at a time.
- A start past the limit is refused with `ConcurrentTx`, and the Authorize Log records the outcome `concurrent_tx`.
- A station that starts a session from its local authorization list or while offline is not checked against the limit. On OCPP 2.1 a postpaid RFID card can therefore run more sessions than its value. This happens when it is authorized at several stations before they start, or when a station starts it from its local list.
- Every session is billed to the RFID card's driver, or to the fleet account for a fleet RFID card.

## Next Steps

- [Create, Import and Delete Tokens](https://www.evtivity.com/docs/csms/token-create)
- [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits)
- [How a Token Is Authorized](https://www.evtivity.com/docs/csms/token-authorization)
