# EVtivity mode: a controller managed by the EVtivity CSMS

Part of the evtivity-local-controller skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/local-controllers.md`, `references/local-controller-evtivity-mode.md`.

- Off by default: Settings > Integrations & Features > Station > **Enable Local Controllers**. While off, every `/v1/local-controllers` route answers `400 LOCAL_CONTROLLER_DISABLED` (`references/local-controller-turn-on.md`).
- Register the controller before it connects (`POST /v1/local-controllers`). A controller is left out of every station list. Its own station page opens from the controller page (`references/local-controller-register.md`).
- Connect it: a controller of version 0.1.57 or later on security profile 2 takes a one-time setup code (valid 24 hours). It needs `OCPP_STATION_TLS_URL` and the **CSMS Root CA** card in Settings, then **Create Setup Code** on the controller page and **EVtivity CSMS** on the controller admin page (`references/local-controller-setup-code.md`). Earlier versions and profile 3 use the bootstrap file (`references/local-controller-evtivity-mode.md`).
- A member joins from the controller's Members tab or the station page (Connect Through Local Controller). It must be at the controller's site, on security profile 2 or 3. OCPP 1.6 and offline stations need the address entered by hand (`references/local-controller-members.md`).
- A delegated panel refuses Departure Aware and every manual limit on members and the controller (`400 CHARGING_PROFILE_LOAD_MANAGED`): `references/local-controller-delegate-panel.md`, `references/local-controller-power-sharing.md`.
- Held transaction messages: fix the cause first, then Retry Held Messages. The controller's admin page (**Refused Messages**) exports them and deletes exported ones. A deleted message never reaches the CSMS (`references/local-controller-held-messages.md`).
