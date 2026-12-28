# EVtivity API routes: Stations

Generated from EVtivity CSMS v0.1.57-beta.2 (https://github.com/EVtivity/evtivity-csms, commit fb0a24d3a882) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/lookups/stations` | stations:search | Search station names for a picker |
| GET | `/v1/lookups/stations/{id}` | stations:search | Read the station ID of one station for a picker |
| GET | `/v1/stations` | stations:read | List all stations |
| POST | `/v1/stations` | stations:write | Create a new station |
| GET | `/v1/stations/{id}` | stations:read | Get a station by ID |
| PATCH | `/v1/stations/{id}` | stations:write | Update a station |
| DELETE | `/v1/stations/{id}` | stations:write | Block a station (the same as POST /v1/stations/{id}/block) |
| POST | `/v1/stations/{id}/ai-insights/suppress` | stations:write | Suppress the AI insights of a station |
| POST | `/v1/stations/{id}/ai-insights/resume` | stations:write | Resume the AI insights of a station |
| POST | `/v1/stations/{id}/configurations/refresh` | stations:write | Refresh station configurations from the station via OCPP |
| POST | `/v1/stations/{id}/block` | stations:write | Block a station |
| DELETE | `/v1/stations/{id}/permanent` | stations:write | Delete a station that never connected |
| GET | `/v1/stations/{id}/connectors` | stations:read | List EVSEs and connectors for a station |
| POST | `/v1/stations/{id}/evses` | stations:write | Add an EVSE with connectors to a station |
| PATCH | `/v1/stations/{id}/evses/{evseId}` | stations:write | Update connectors on an EVSE |
| DELETE | `/v1/stations/{id}/evses/{evseId}` | stations:write | Delete an EVSE and all its connectors |
| POST | `/v1/stations/{id}/evses/{evseId}/refresh-status` |  | Force the station to re-report this EVSE's connector status |
| POST | `/v1/stations/{id}/evses/{evseId}/stop-active-session` |  | Force-stop the active charging session on this EVSE |
| POST | `/v1/stations/{id}/evses/{evseId}/connectors` | stations:write | Add a connector to an EVSE |
| DELETE | `/v1/stations/{id}/evses/{evseId}/connectors/{connectorId}` | stations:write | Delete a connector from an EVSE |
| POST | `/v1/stations/{id}/evses/{evseId}/retire` | stations:write | Retire an EVSE |
| POST | `/v1/stations/{id}/evses/{evseId}/restore` | stations:write | Restore a retired EVSE |
| POST | `/v1/stations/{id}/evses/{evseId}/connectors/{connectorId}/retire` | stations:write | Retire a connector |
| POST | `/v1/stations/{id}/evses/{evseId}/connectors/{connectorId}/restore` | stations:write | Restore a retired connector |
| GET | `/v1/stations/{id}/meter-values` | stations:read | Get meter value time series for a station |
| GET | `/v1/stations/{id}/energy-history` | stations:read | Get daily energy delivery history for a station |
| GET | `/v1/stations/{id}/revenue-history` | stations:read | Get daily revenue history for a station |
| GET | `/v1/stations/{id}/uptime-history` | stations:read | Get daily uptime percentage history for a station |
| GET | `/v1/stations/{id}/popular-times` | stations:read | Get average session count by day-of-week and hour for a station |
| GET | `/v1/stations/{id}/metrics` | stations:read | Get performance metrics for a station |
| GET | `/v1/stations/{id}/sessions` | stations:read | List charging sessions for a station |
| GET | `/v1/stations/{id}/ocpp-logs` | stations:read | Get OCPP message logs for a station |
| POST | `/v1/stations/{id}/credentials` | stations:write | Set or update station Basic Auth password |
| POST | `/v1/stations/{id}/rotate-credentials` | stations:write | Rotate station Basic Auth password via OCPP |
| POST | `/v1/stations/{id}/confirm-real-station` | stations:write | Confirm that a real station uses a simulator-flagged station identity |
| GET | `/v1/stations/{id}/security-logs` | stations:read | Get security event logs for a station |
| GET | `/v1/stations/{id}/certificates` | stations:read | List certificates for a station |
| POST | `/v1/stations/{id}/certificates/install` |  | Install a certificate on a station |
| POST | `/v1/stations/{id}/certificates/delete` |  | Delete a certificate from a station |
| POST | `/v1/stations/{id}/certificates/query` |  | Query installed certificate IDs from a station |
| GET | `/v1/stations/{id}/pricing-groups` | stations:read | Get the pricing group for a station |
| POST | `/v1/stations/{id}/pricing-groups` | stations:write | Assign a pricing group to a station |
| DELETE | `/v1/stations/{id}/pricing-groups/{pricingGroupId}` | stations:write | Remove a pricing group from a station |
| POST | `/v1/stations/{id}/approve` | stations:write | Approve a pending station |
| POST | `/v1/stations/{id}/unblock` | stations:write | Unblock a station (sets status to pending) |
| POST | `/v1/stations/{id}/reject` | stations:write | Reject a pending station |
| GET | `/v1/stations/{id}/security-events` | stations:read | List security events for a station |
| GET | `/v1/stations/{id}/faults` | stations:read | Get the last fault of a station and of each of its EVSEs |
| GET | `/v1/stations/{id}/events` | stations:read | List OCPP events for a station |
| GET | `/v1/stations/{id}/variables` | stations:read | List reported variables for a station |
| GET | `/v1/stations/{id}/firmware-history` | stations:read | List firmware update history for a station |
| GET | `/v1/stations/{id}/charging-profiles` | smartCharging:read | List charging profiles for a station |
| POST | `/v1/stations/{id}/charging-profiles/refresh` | smartCharging:write | Refresh charging profiles from the station via OCPP GetChargingProfiles |
| POST | `/v1/stations/{id}/charging-profiles/composite` | smartCharging:write | Get composite charging schedule from the station |
| POST | `/v1/stations/{id}/charging-profiles/clear` | smartCharging:write | Clear charging profiles from the station |
| POST | `/v1/stations/{id}/charging-profiles/push` | smartCharging:write | Push a charging profile template to this station |
| POST | `/v1/stations/{id}/configurations/push` |  | Push a configuration template to this station |
| GET | `/v1/stations/{id}/ev-charging-needs` | stations:read | List EV charging needs for a station |
| GET | `/v1/stations/{id}/ev-charging-schedules` | stations:read | List the charging schedules EVs reported for a station |
| GET | `/v1/stations/{id}/monitoring-rules` | stations:read | List variable monitoring rules for a station |
| POST | `/v1/stations/{id}/monitoring-rules` |  | Create a variable monitoring rule and send SetVariableMonitoring |
| DELETE | `/v1/stations/{id}/monitoring-rules/{ruleId}` |  | Clear a variable monitoring rule and send ClearVariableMonitoring |
| GET | `/v1/stations/{id}/event-alerts` | stations:read | List event alerts for a station |
| POST | `/v1/stations/{id}/event-alerts/{alertId}/acknowledge` | stations:write | Acknowledge an event alert |
| GET | `/v1/stations/{id}/standalone-meter-values` | stations:read | List standalone meter values for a station |
| GET | `/v1/stations/{id}/units` | stations:read | List the units of a station |
| POST | `/v1/stations/{id}/units` | stations:write | Create a station unit |
| PATCH | `/v1/stations/{id}/units/{unitId}` | stations:write | Update a station unit |
| DELETE | `/v1/stations/{id}/units/{unitId}` | stations:write | Delete a station unit |
| PUT | `/v1/stations/{id}/evses/{evseId}/unit` | stations:write | Move an EVSE into a unit |
| GET | `/v1/stations/{id}/sim` | stations:read | Get a station's SIM |
| GET | `/v1/stations/{id}/sim/timeline` | stations:read | Get a station's connectivity timeline |
| POST | `/v1/stations/{id}/sim/refresh` |  | Refresh a station's SIM data |
| POST | `/v1/stations/{id}/sim/network-reset` | stations:write | Reset a station's SIM network |
| POST | `/v1/stations/{id}/sim/attachment/confirm` | stations:write | Confirm a station's SIM attachment |
| DELETE | `/v1/stations/{id}/sim/attachment` | stations:write | Detach a station's SIM |
| GET | `/v1/stations/{id}/web-payments` | stations:read | Get the dynamic QR code payment configuration of a station |
| PUT | `/v1/stations/{id}/web-payments` | stations:write | Enable dynamic QR code payments on a station |
| DELETE | `/v1/stations/{id}/web-payments` | stations:write | Disable dynamic QR code payments on a station |
| GET | `/v1/stations/{id}/web-payments/support` | stations:read | Check whether a station supports dynamic QR codes |
| GET | `/v1/stations/{id}/images` | stations:read | List all images for a station |
| POST | `/v1/stations/{id}/images` | stations:write | Confirm an uploaded station image |
| POST | `/v1/stations/{id}/images/upload-url` | stations:write | Get a presigned S3 upload URL for a station image |
| PATCH | `/v1/stations/{id}/images/{imageId}` | stations:write | Update station image metadata |
| DELETE | `/v1/stations/{id}/images/{imageId}` | stations:write | Delete a station image |
| GET | `/v1/stations/{id}/images/{imageId}/download-url` | stations:read | Get a presigned download URL for a station image |
| PATCH | `/v1/stations/{id}/images/reorder` | stations:write | Reorder station images |
| POST | `/v1/stations/{id}/images/{imageId}/set-main` | stations:write | Set an image as the main station image |
| GET | `/v1/local-controllers` | stations:read | List local controllers |
| POST | `/v1/local-controllers` | stations:write | Register a local controller before its first connection |
| GET | `/v1/local-controllers/{id}` | stations:read | Get a local controller with its members, delegated panel and certificate |
| PATCH | `/v1/local-controllers/{id}` | stations:write | Update a local controller |
| DELETE | `/v1/local-controllers/{id}` | stations:write | Delete a local controller without members or a delegated panel |
| POST | `/v1/local-controllers/{id}/members` | stations:write | Connect a station through the local controller |
| POST | `/v1/local-controllers/{id}/members/{stationId}/remove` | stations:write | Connect a member station directly to the CSMS again |
| POST | `/v1/local-controllers/flagged-stations/{stationId}/clear` | stations:write | Clear the Local Controller flag of a station |
| POST | `/v1/local-controllers/{id}/member-list/send` | stations:write | Send the local controller its member list again |
| POST | `/v1/local-controllers/{id}/certificate-requests/{csrId}/sign` | stations:write | Sign the local controller server certificate request |
| POST | `/v1/local-controllers/{id}/certificate/replace` | stations:write | Ask the local controller for a new server certificate |
| PUT | `/v1/local-controllers/{id}/functions` | stations:write | Set the local controller functions |
| PUT | `/v1/local-controllers/{id}/station-certificate-organization` | stations:write | Set the local controller station certificate organization |
| POST | `/v1/local-controllers/{id}/held-messages/retry` | stations:write | Ask the local controller to send its held messages again |
| POST | `/v1/local-controllers/{id}/firmware-update` | stations:write | Update the local controller software |
| POST | `/v1/local-controllers/{id}/setup-code` | stations:write | Create the setup code of a local controller |
| DELETE | `/v1/local-controllers/{id}/setup-code` | stations:write | Revoke the open setup code of a local controller |
| POST | `/v1/local-controllers/{id}/members/install-ca` | stations:write | Install the Local Controller CA certificate on every member |
| GET | `/v1/local-controllers/{id}/eligible-stations` | stations:read | Stations of the controller site that can join it |
| GET | `/v1/local-controllers/dashboard` | stations:read | Local controller figures for the Dashboard |
| POST | `/v1/local-controller-setup` | public | Exchange a local controller setup code for its settings |
| GET | `/v1/stations/{id}/neighbors` | stations:read | Get previous and next entity IDs in default list order |
| GET | `/v1/local-controllers/{id}/neighbors` | stations:read | Get previous and next entity IDs in default list order |
| GET | `/v1/config-templates/{id}/neighbors` | settings.stationConfig:read | Get previous and next entity IDs in default list order |
| GET | `/v1/smart-charging/templates/{id}/neighbors` | smartCharging:read | Get previous and next entity IDs in default list order |
| GET | `/v1/firmware-campaigns/{id}/neighbors` | settings.firmware:read | Get previous and next entity IDs in default list order |
