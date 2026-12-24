# Roaming, certificates, reports

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/roaming-partners.md`, `references/plug-and-charge.md`, `references/reports.md`, `references/nevi-compliance.md`.

- Roaming: enable it and set country code, party ID and business name in Settings > Integrations & Features. Roaming > Partners > Create Partner, share the registration token or click **Register**. Roaming > Locations: toggle **Published** per site (`references/roaming-locations.md`). API only: credit a CDR with `POST /v1/ocpi/cdrs/credit` (`references/roaming-cdrs.md`), pull a module with `POST /v1/ocpi/partners/<id>/sync/<locations|tariffs|cdrs>`. Confirm: partner status `Connected`.
- Plug and Charge: Settings > Integrations & Features > Plug & Charge, pick Hubject, Manual or Local, **Test Connection**. While off, Certificates is hidden (routes 403).
- Reports > Generate: Revenue, Utilization, Energy, Station Health, Sessions, Sustainability, Driver Activity or NEVI Compliance as CSV, PDF or XLSX, or on a schedule. Both take Site and Station filters (not NEVI), and Sessions and Driver Activity a Driver filter (`drivers:read`): `references/report-periods.md`. CO2 needs a carbon region per site (`references/site-carbon-region.md`). NEVI needs 97% uptime, is always XLSX, excluded downtime per station: `GET /v1/nevi/excluded-downtime`.
