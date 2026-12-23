# EVtivity API routes: Finance

Generated from EVtivity CSMS v0.1.56-beta.1 (https://github.com/EVtivity/evtivity-csms, commit d52171f285d1) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/finance/summary` | invoices:read | Finance summary |
| GET | `/v1/finance/session-revenue` | payments:read | Session revenue of a period |
| GET | `/v1/finance/revenue` | invoices:read | Finance revenue by month or billing period |
| GET | `/v1/finance/outstanding-by-age` | invoices:read | Outstanding invoices by age |
| GET | `/v1/finance/payments-to-assign` | payments:read | Received payments with money to assign |
| GET | `/v1/finance/refunds` | payments:read | Refund history |
| GET | `/v1/finance/payments` | payments:read | Every payment in one list |
