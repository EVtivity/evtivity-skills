# EVtivity API routes: Tokens

Generated from EVtivity CSMS v0.1.57-beta.2 (https://github.com/EVtivity/evtivity-csms, commit fb0a24d3a882) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/tokens/filter-options` | tokens:read | Get distinct token types for filtering |
| GET | `/v1/tokens` | tokens:read | List all tokens with pagination |
| POST | `/v1/tokens` | tokens:write | Create a new token |
| GET | `/v1/tokens/export` | tokens:read | Export tokens as CSV |
| POST | `/v1/tokens/import` | tokens:write | Import tokens from parsed CSV rows |
| POST | `/v1/tokens/bulk-active` | tokens:write | Bulk activate or deactivate tokens |
| GET | `/v1/tokens/{id}/sessions` | tokens:read | List charging sessions authorized by this token |
| GET | `/v1/tokens/{id}` | tokens:read | Get a token by ID |
| PATCH | `/v1/tokens/{id}` | tokens:write | Update a token by ID |
| DELETE | `/v1/tokens/{id}` | tokens:write | Delete a token by ID |
| POST | `/v1/tokens/{id}/prepaid-money` | tokens:write | Add money to the prepaid balance of an RFID card |
| GET | `/v1/authorize-attempts` | tokens:read | List Authorize attempts (success and failure) for forensic triage |
| GET | `/v1/tokens/{id}/neighbors` | tokens:read | Get previous and next entity IDs in default list order |
