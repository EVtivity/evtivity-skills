# Energy management

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/load-management-setup.md`, `references/smart-charging-templates.md`.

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
