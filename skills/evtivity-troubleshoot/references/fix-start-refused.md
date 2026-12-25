# A start is refused

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/start-problems.md` (each message a driver sees).

Read the code or message first: the portal, the app and `response` of the API name it. For an RFID card, open the station's **Authorize Log** tab.

| Code or message | Cause | Fix |
|---|---|---|
| `FLEET_CREDIT_LIMIT_REACHED`, station gets `NoCredit` (OCPP 1.6: `Blocked`) | Too little of the fleet's credit limit is left for the session fee and the first kWh | Record the payment of an open invoice, or raise the limit on the fleet's **Billing** tab (ask first) |
| `FLEET_USAGE_LIMIT_REACHED` | A monthly limit of the fleet or of the member is reached | Raise the limit, or wait for the next month |
| An RFID card of a fleet is refused while others work | Its **Monthly Limit** is reached | Raise the limit of that RFID card |
| `PAYMENT_METHOD_REQUIRED`, or a notice that a payment method is missing | The driver has to pay and has no usable credit card | The driver adds one in the portal or app |
| `EVSE_IN_USE` | A session runs there, or another start is open | Use another connector. The session is stuck: `references/fix-sessions.md` |
| `QR_SCAN_REQUIRED` | The station holds the connector for a driver who scanned a dynamic QR code | Wait, at most 5 minutes |
| `STATION_UNAVAILABLE` | Disabled, firmware install or fault | `statusReason` of `GET /v1/stations/{id}` |

- A limit refuses a start before it is used up: what is left must cover the session fee and the first kWh at that connector, and the first kWh of every car that just started. So a connector with a lower price can still start.
- Running cars that stop together while money seems to be left are normal: they stop when less than the next kWh is left.
- A raised limit applies at once, also to running sessions.

The rules with an example: `../evtivity-csms/references/fleet-money-limits.md`. Limits: `../evtivity-csms/references/fleet-limits.md`, `../evtivity-csms/references/fleet-usage-limits.md`, `../evtivity-csms/references/fleet-rfid-card-limits.md`.
