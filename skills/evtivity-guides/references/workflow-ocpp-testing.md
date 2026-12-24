# OCPP testing

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/ocpp-commands.md`.

- Conformance run: Settings > Conformance > Run Tests. A failure under 1 s is usually a field or status mismatch, a 10 s error a message that never came, 30 s or more a timer, power cycle or offline queue feature. Deeper testing: evtivity-conformance.
- Manual commands: the station OCPP Commands tab, or `/v1/ocpp/commands/{v16|v21}/<Action>`. Ask the user before Reset, ChangeAvailability or ClearCache.
- After a configuration change: refresh the station configuration, or `GET /v1/stations/{id}/config-drift`.
