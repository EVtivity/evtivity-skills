# Monitor sessions

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/sessions.md`, cost and tabs `references/session-page.md`.

- List: `GET /v1/sessions?status=active&stationId=...&siteId=...` (`sessions:read`). Detail: `GET /v1/sessions/{id}`, events: `/transaction-events`, meter values: `/meter-values`.
- `status=check_billing` lists sessions whose station sent a wrong reading or time: `../evtivity-billing/references/session-check-billing.md`. `status=uncollected` lists ended sessions nobody can be billed for.
- Idle detection order: 2.1 chargingState `SuspendedEV`, zero `Power.Active.Import`, 1.6 `SuspendedEV`, flat energy. A pause by the station or a fault is never idle. Idle fees start after the grace period in settings (`references/session-idle-time.md`).
- Cost: `sessionFee`, `pricePerKwh`, `pricePerMinute`, `idleFeePricePerMinute`, `taxRate` (decimal fraction). With split billing, a segment closes each time the tariff changes, and each segment is taxed at its tariff rate.
- Live updates reach the dashboard by Server-Sent Events.
