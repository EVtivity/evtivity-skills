# Smart charging and load management

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/smart-charging-templates.md`, `references/load-management-setup.md`.

- Smart charging: Settings > Smart Charging > Create. Pick a purpose, Absolute or Recurring, stack level, periods and a target filter. Check **Matching Stations**, then **Push to Stations**.
- Load management: Site > Load Mgmt. Add panels and circuits, assign stations to circuits, add unmanaged loads. Toggle **Enable Load Management**, pick Equal Share or Priority Based (1 to 10, default 5). Stations without a circuit are not managed. Priority and minimum power per station: `references/load-management-stations.md`. To find out which limit method a station follows, run the Charging Limit Check (`references/load-management-limit-check.md`).

Confirm: push history per station (Accepted, Rejected, Failed), the Load Mgmt power bar and allocation history, Station > Smart Charging > View Composite Schedule (`references/smart-charging-stations.md`).
