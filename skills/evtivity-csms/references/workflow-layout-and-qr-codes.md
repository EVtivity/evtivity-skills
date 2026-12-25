# Site layout and QR codes

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/site-layout.md`, `references/station-qr-codes.md`.

## Site layout

- The **Layout** tab of a site shows the stations in 3D and as a plan. Until someone saves a layout, it is automatic (`references/site-layout-automatic.md`).
- Edit needs `sites:write`. Move chargers and power equipment, set rows and bays, change the site type: `references/site-layout-edit.md`. Parking, buildings, streets, signs, planting, floors: `references/site-layout-draw.md`. Keys, warnings and limits: `references/site-layout-tools.md`.
- A PDF or picture of the site under the drawing needs file storage: `references/site-layout-floor-plan.md`, `references/settings-storage.md`.
- The country of the site sets spot sizes, signs and sockets (`references/site-layout-countries.md`), so set it before you draw.
- The layout is a drawing. It changes no station, circuit or limit.

## QR codes

- Static and dynamic QR codes work side by side: a printed code keeps working at a station with dynamic QR codes. While another driver's scan holds the EVSE, a guest with the printed code waits.
- Dynamic QR codes need OCPP 2.1, a screen, firmware support and an online station. The **Driver Portal URL** (Settings > Company Info) must be an address phones can reach.
- One station: its **QR Codes** tab (`references/station-dynamic-qr-codes.md`). Many: site > **QR Codes** > **Dynamic**, select the stations, **Enable** or **Disable**, then read the result of each one and try failed stations again (`references/site-dynamic-qr-codes.md`).
- API: `PUT /v1/stations/{id}/web-payments` for one station.

Confirm: scan the code on the station's screen with a phone. The portal opens at the right connector.
