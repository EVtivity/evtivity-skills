# Firmware and station configurations

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/firmware-updates.md`, `references/station-configuration-templates.md`.

- Firmware: Settings > Firmware Campaign > Create (name, HTTPS firmware URL, version, optional signing certificate and signature, set both or neither: `references/signed-firmware-updates.md`). Start Campaign sends UpdateFirmware to online stations. A failed install marks the station faulted until the next install or **Enable Station**.
- Configuration templates are bound to one OCPP version: 1.6 keys (ChangeConfiguration), 2.1 component and variable (SetVariables, also pushed to OCPP 2.0.1 stations). Push, then the CSMS refreshes and checks drift. Station > Configurations > **Refresh from Station** reads the live values (`references/station-configurations.md`).
