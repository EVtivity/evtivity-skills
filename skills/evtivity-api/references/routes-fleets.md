# EVtivity API routes: Fleets

Generated from EVtivity CSMS v0.1.53-beta.11 (https://github.com/EVtivity/evtivity-csms, commit 13a9b6cc6ded) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/fleets` | fleets:read | List fleets |
| POST | `/v1/fleets` | fleets:write | Create a fleet |
| GET | `/v1/fleets/{id}` | fleets:read | Get a fleet by ID |
| PATCH | `/v1/fleets/{id}` | fleets:write | Update a fleet |
| DELETE | `/v1/fleets/{id}` | fleets:write | Delete a fleet |
| PATCH | `/v1/fleets/{id}/billing` | fleets:write | Change charge on account and the invoice recipient of a fleet |
| PATCH | `/v1/fleets/{id}/billing-profile` | fleets:read | Update the fleet billing profile |
| GET | `/v1/fleets/{id}/credit-limit` | fleets:read | Get a fleet's credit limit and exposure |
| PATCH | `/v1/fleets/{id}/credit-limit` | fleets:write | Set a fleet's credit limit |
| GET | `/v1/fleets/{id}/drivers` | fleets:read | List drivers in a fleet |
| POST | `/v1/fleets/{id}/drivers` | fleets:write | Add a driver to a fleet |
| PATCH | `/v1/fleets/{id}/drivers/{driverId}` | fleets:write | Set a member's opt-out of charge on account |
| DELETE | `/v1/fleets/{id}/drivers/{driverId}` | fleets:read | Remove a driver from a fleet |
| GET | `/v1/fleets/{id}/stations` | fleets:read | List stations in a fleet |
| POST | `/v1/fleets/{id}/stations` | fleets:write | Add a station to a fleet |
| DELETE | `/v1/fleets/{id}/stations/{stationId}` | fleets:write | Remove a station from a fleet |
| GET | `/v1/fleets/{id}/vehicles` | fleets:read | List vehicles in a fleet |
| GET | `/v1/fleets/{id}/vehicles/available` | fleets:read | Search vehicles not in fleet |
| GET | `/v1/fleets/{id}/sessions` | fleets:read | List charging sessions for a fleet |
| GET | `/v1/fleets/{id}/sessions/export` | fleets:read | Export the charging sessions of a fleet as CSV |
| GET | `/v1/fleets/{id}/sessions/{sessionId}` | fleets:read | Get a session of a fleet |
| GET | `/v1/fleets/{id}/metrics` | fleets:read | Get fleet metrics |
| GET | `/v1/fleets/{id}/energy-history` | fleets:read | Get fleet energy delivery history |
| GET | `/v1/fleets/{id}/pricing-groups` | fleets:read | Get the pricing group for a fleet |
| POST | `/v1/fleets/{id}/pricing-groups` | fleets:write | Add a pricing group to a fleet |
| DELETE | `/v1/fleets/{id}/pricing-groups/{pricingGroupId}` | fleets:write | Remove a pricing group from a fleet |
| GET | `/v1/fleets/{id}/cards` | fleets:read | List the RFID cards of a fleet |
| POST | `/v1/fleets/{id}/cards` | fleets:read | Add an RFID card to a fleet |
| GET | `/v1/fleets/{id}/cards/{tokenId}/history` | fleets:read | List the history of an RFID card of a fleet |
| GET | `/v1/fleets/{id}/card-sites` | fleets:read | List the sites a fleet RFID card may be limited to |
| POST | `/v1/fleets/{id}/cards/import` | fleets:read | Import RFID cards to a fleet from a CSV file |
| PATCH | `/v1/fleets/{id}/cards/{tokenId}` | fleets:read | Change an RFID card of a fleet |
| DELETE | `/v1/fleets/{id}/cards/{tokenId}` | fleets:read | Deactivate an RFID card of a fleet |
| GET | `/v1/fleets/{id}/usage-limits` | fleets:read | Get a fleet's usage limits and their use |
| PATCH | `/v1/fleets/{id}/usage-limits` | fleets:read | Set a fleet's usage limits |
| GET | `/v1/fleets/{id}/managers` | fleets:read | List the fleet users of a fleet |
| GET | `/v1/fleets/{id}/invitations` | fleets:read | List the invitations of a fleet |
| POST | `/v1/fleets/{id}/invitations` | fleets:read | Invite a driver to a fleet by email |
| DELETE | `/v1/fleets/{id}/invitations/{invitationId}` | fleets:read | Revoke a fleet invitation |
| GET | `/v1/fleets/dashboard-sessions` | fleets:read | List the newest charging sessions of the fleets for the Dashboard |
| GET | `/v1/fleets/metrics-summary` | fleets:read | Get the fleet summary of the Dashboard |
| GET | `/v1/fleets/{id}/departure-schedules` | fleets:read | List departure schedules of a fleet |
| POST | `/v1/fleets/{id}/departure-schedules` | fleets:write | Create a departure schedule |
| PATCH | `/v1/departure-schedules/{id}` | fleets:write | Update a departure schedule |
| DELETE | `/v1/departure-schedules/{id}` | fleets:write | Delete a departure schedule |
| GET | `/v1/fleets/{id}/departures` | fleets:read | List departures of a fleet |
| POST | `/v1/fleets/{id}/departures` | fleets:write | Create a departure |
| PATCH | `/v1/departures/{id}` | fleets:write | Update a departure |
| POST | `/v1/departures/{id}/cancel` | fleets:write | Cancel a departure |
| POST | `/v1/fleets/{id}/departures/import` | fleets:write | Import departures from CSV |
| GET | `/v1/fleets/{id}/billing/unbilled` | payments:read | Preview the fleet invoice of a period |
| GET | `/v1/fleets/{id}/invoices` | payments:read | List a fleet's invoices and credit notes |
| POST | `/v1/fleets/{id}/invoices` | payments:write | Generate the fleet invoice of a period |
| POST | `/v1/fleets/{id}/member-invoices` | payments:write | Generate one driver's member invoice of a period |
| POST | `/v1/fleets/{id}/billing-recipient` | payments:write | Move drivers' unbilled sessions between the fleet invoice and member invoices |
| POST | `/v1/fleets/{id}/member-invoices/batch` | payments:write | Generate the member invoices of a period for every driver |
| GET | `/v1/fleets/{fleetId}/reservations` | reservations:read | List fleet reservations |
| POST | `/v1/fleets/{fleetId}/reservations` | reservations:write | Create bulk reservations for a fleet |
| DELETE | `/v1/fleet-reservations/{id}` | reservations:write | Cancel all reservations in a fleet reservation |
| GET | `/v1/fleets/{id}/neighbors` | fleets:read | Get previous and next entity IDs in default list order |
