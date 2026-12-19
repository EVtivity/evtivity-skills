# EVtivity API routes: NEVI

Generated from EVtivity CSMS v0.1.55-beta.1 (https://github.com/EVtivity/evtivity-csms, commit 2b32d85edfd2) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/nevi/station-data` |  | List NEVI station data for all stations |
| PUT | `/v1/nevi/station-data/{stationId}` |  | Create or update NEVI data for a station |
| GET | `/v1/nevi/excluded-downtime` |  | List excluded downtime records |
| POST | `/v1/nevi/excluded-downtime` |  | Create an excluded downtime record |
| PATCH | `/v1/nevi/excluded-downtime/{id}` |  | Update an excluded downtime record |
| DELETE | `/v1/nevi/excluded-downtime/{id}` |  | Delete an excluded downtime record |
