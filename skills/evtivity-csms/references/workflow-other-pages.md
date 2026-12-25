# More pages

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

- Free vend (`references/free-vend.md`): any token is accepted and payment is skipped. Turning it off does not revert station configuration: edit or remove its templates.
- Sessions and refunds (`references/session-page.md`, `../evtivity-billing/references/session-refund.md`): Refund from the Payment tab on captured payments (`POST /v1/sessions/<id>/refund`). A `faulted` session with stopped reason `EndRequestFailed` (Session End Failed alert) is not billed: Details > Billing > **Bill session** (`POST /v1/sessions/<id>/rebill`). Uncharged ones become **Manual billing** (collect outside the platform): `../evtivity-billing/references/session-manual-billing.md`. Payment provider detail: evtivity-billing.
- Access logs (`references/access-logs.md`, `references/audit-logs.md`): tabs CSMS, Portal, API, Workers. Each entity has a History tab, the global audit page is `/audit` (`GET /v1/audit`, `audit:read`). Retention: Settings > Data Retention (`references/settings-system.md`).
- Support cases (`references/support-cases.md`): public messages reach the driver, internal notes do not. Refund a linked session from the case (`POST /v1/support-cases/<id>/refund`, `references/support-case-refund.md`). AI Draft never sends (`references/ai-support-draft.md`).
- AI (`references/settings-ai.md`): off until turned on in Settings > AI. A change runs only after a signed-in user confirms it (API keys get `AI_CONFIRMATION_REQUIRES_SESSION`).
- Conformance testing (`../evtivity-conformance/references/conformance-testing.md`): Settings > Conformance > **Run Tests**. Command line runner and results: evtivity-conformance.
- SIMs (`references/sims.md`, `references/sims-attach.md`): shown while a SIM provider or station signal reads are on. Nothing is fetched before Confirm SIM. Deactivate SIM never changes the provider. Site-restricted users see only SIMs confirmed at their stations.
