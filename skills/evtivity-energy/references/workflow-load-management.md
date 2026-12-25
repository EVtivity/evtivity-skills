# Set up load management

Part of the evtivity-energy skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/load-management-setup.md`, `references/load-management-stations.md`.

## Dashboard

- Load management: Site > Load Mgmt. Add panels and circuits, assign stations to circuits, add unmanaged loads. Toggle **Enable Load Management**, pick Equal Share or Priority Based (1 to 10, default 5). Stations without a circuit are not managed. Priority and minimum power per station: `references/load-management-stations.md`. A **Safety Margin (kW)** must be below the capacity of its panel or transformer. DC chargers draw an estimated 4 to 8 percent more than their limit, so panels that feed them at a **Continuous Load (%)** of 100 need one (`references/load-management-capacity.md`). To find out which limit method a station follows, run the Charging Limit Check (`references/load-management-limit-check.md`).

Confirm: the Load Mgmt power bar and allocation history, Station > Smart Charging > View Composite Schedule (`references/smart-charging-stations.md`).

**Above Its Limit** on a station is urgent: it draws more than the limit it accepted. Tell the user at once, stop the session or lower the power at the station, then run the Charging Limit Check when it is idle (`references/load-management-station-status.md`).

## API

1. Model the site: panels, circuits, unmanaged loads, and stations assigned to circuits.
2. Turn on load management with a strategy (confirm first):

   ```bash
   curl -s -X PUT "$EVTIVITY_API/v1/sites/$SITE_ID/load-management" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
     -H 'Content-Type: application/json' -d '{"strategy":"equal_share","isEnabled":true}'
   ```

   `priority_based` uses each station's priority (`references/load-management-stations.md`): `PATCH /v1/sites/{id}/stations/{stationId}/load-priority` `{"loadPriority":7}` (1 to 10).
3. The worker recalculates every 10 seconds and sends each changed limit as a charging profile. Check with `POST /v1/stations/{id}/charging-profiles/composite`.
4. Carbon tracking: `PUT /v1/sites/{id}/carbon-region` `{"regionCode":"<code>"}`. Codes: `GET /v1/carbon/factors`.

Confirm: `GET /v1/sites/$SITE_ID/load-management` and `/load-management/history`.
