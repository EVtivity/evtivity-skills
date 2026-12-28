# EVtivity API routes: Received Payments

Generated from EVtivity CSMS v0.1.57-beta.2 (https://github.com/EVtivity/evtivity-csms, commit fb0a24d3a882) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/received-payments` | payments:read | List received payments |
| POST | `/v1/received-payments` | payments:write | Record a received payment |
| GET | `/v1/received-payments/{id}` | payments:read | Get a received payment |
| POST | `/v1/received-payments/{id}/allocations` | payments:write | Allocate a received payment to invoices |
| POST | `/v1/received-payments/{id}/allocations/{allocationId}/release` | payments:write | Release an allocation |
| POST | `/v1/received-payments/{id}/reverse` | payments:write | Reverse a received payment |
| POST | `/v1/received-payments/{id}/refund` | payments:write | Record a refund of unallocated money |
| GET | `/v1/invoices/{id}/payments` | invoices:read | List the payments of an invoice |
| GET | `/v1/invoices/{id}/refunds` | invoices:read | Refunds of the payments on an invoice |
| GET | `/v1/received-payments/{id}/neighbors` | payments:read | Get previous and next entity IDs in default list order |
