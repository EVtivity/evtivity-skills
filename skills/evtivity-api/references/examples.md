# Examples

Part of the evtivity-api skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Set once: `H=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')` and use `curl -s "${H[@]}" ...` in bash.

List stations (online, with OCPP identity and protocol), then one station and its connectors:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations?isOnline=true&limit=100" \
  | jq '.total, (.data[] | {id, stationId, ocppProtocol, status})'
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456"
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456/connectors"
```

List sessions and one session's meter values:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/sessions?status=active&limit=100" \
  | jq '.data[] | {id, stationName, transactionId, energyDeliveredWh}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/sessions?status=completed&page=1&limit=50"
curl -s "${H[@]}" "$EVTIVITY_API/v1/sessions/<sessionId>/meter-values"
```

Start a session remotely (confirm first). OCPP 2.1 needs an `idToken` and a `remoteStartId`. OCPP 1.6 needs an `idTag`:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v21/RequestStartTransaction" \
  -d '{"stationId":"CS-001","evseId":1,"remoteStartId":1001,"idToken":{"idToken":"RFID-0001","type":"ISO14443"}}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v16/RemoteStartTransaction" \
  -d '{"stationId":"CS-016","connectorId":1,"idTag":"RFID-0001"}'
```

Stop a session (confirm first): `RequestStopTransaction` with the string `transactionId` (2.1), `RemoteStopTransaction` with the integer `transactionId` (1.6), or stop whatever runs on an EVSE:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v21/RequestStopTransaction" \
  -d '{"stationId":"CS-001","transactionId":"<transactionId>"}'
curl -s "${H[@]}" -X POST "$EVTIVITY_API/v1/stations/sta_abc123def456/evses/1/stop-active-session"
```

Set a tariff. Prices are decimal strings in the company currency, `taxRate` a decimal fraction:

```bash
GROUP=$(curl -s "${H[@]}" "$EVTIVITY_API/v1/pricing-groups" -d '{"name":"Public AC"}' | jq -r .id)
curl -s "${H[@]}" "$EVTIVITY_API/v1/pricing-groups/$GROUP/tariffs" \
  -d '{"name":"Standard","pricePerKwh":"0.45","pricePerSession":"1.00","idleFeePricePerMinute":"0.40","taxRate":"0.08","isActive":true,"isDefault":true}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456/pricing-groups" -d "{\"pricingGroupId\":\"$GROUP\"}"
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456/active-tariff"
```

Generate and download a report. Types: `revenue`, `energy`, `sessions`, `utilization`, `stationHealth`, `sustainability`, `driverActivity`, `tariffUsage`, `nevi`, and the finance exports `invoices`, `outstandingInvoices`, `invoiceRevenue`, `invoiceTax`, `invoicePdfs`, `receivedPayments`, `refunds` (all sites only, `csv` or `xlsx`, `invoicePdfs` a `zip` of at most 2000 PDFs). Formats: `csv`, `pdf`, `xlsx` (NEVI is always `xlsx`). `GET /v1/reports/types` lists each type's formats. Filters: `dateFrom`, `dateTo` and `siteId` (most types), `stationId` and `status` (some), `year` and `quarter` (NEVI, required, else 400 `VALIDATION_ERROR`). The worker generates reports, so a report stays `pending` until it runs:

```bash
REPORT=$(curl -s "${H[@]}" "$EVTIVITY_API/v1/reports/generate" \
  -d '{"name":"September revenue","reportType":"revenue","format":"csv","filters":{"dateFrom":"2026-09-01","dateTo":"2026-09-30"}}' | jq -r .id)
curl -s "${H[@]}" "$EVTIVITY_API/v1/reports/$REPORT" | jq -r .status   # pending, generating, completed, failed
curl -s "${H[@]}" -o revenue.csv "$EVTIVITY_API/v1/reports/$REPORT/download"
```

Dashboard numbers without a file: `GET /v1/dashboard/stats`, `GET /v1/dashboard/financial-stats`. The invoice and payment figures of the Dashboard finance cards are the routes of the Finance tag (`invoices:read`, all sites).

Record money that arrived outside EVtivity and assign it to invoices with the routes of the Received Payments tag (confirm with the user first: a payment is never deleted, only reversed). They need `payments:write`, plus `invoices:read` to assign, and `drivers:read` or `fleets:read` to name a payer driver or fleet (403 `INSUFFICIENT_PERMISSIONS`). Every write takes a new UUID as `requestId`: reuse it on a retry with the same body, and a repeat returns the first result with 200 instead of recording the money twice. The same `requestId` with a different body is 409 `PAYMENT_REQUEST_ID_REUSED`: create a new one for a new payment. The currency must be the company currency or a supported one (400 `PAYMENT_CURRENCY_UNSUPPORTED`). Assigning a payment that names a payer to an invoice billed to another driver or fleet is 409 `PAYMENT_PAYER_MISMATCH`: check the invoice with the user, then resend with `confirmOtherPayer: true` (the audit log records it). Money not assigned stays on the payment to assign later. 409 `INVOICE_PAYMENT_EXCEEDS_OUTSTANDING` or `PAYMENT_ALLOCATION_EXCEEDS_REMAINDER` means an amount is too high, 400 `PAYMENT_CURRENCY_MISMATCH` a currency other than the invoice's, 409 `PROVIDER_PAYMENT_LOCKED` a card payment that only the payment provider changes.

List overdue invoices, oldest due date first:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/invoices?paymentState=overdue&sort=dueAt&order=asc" | jq '.data[] | {invoiceNumber, outstandingCents, dueAt}'
```

Bill a session the CSMS could not end (status `faulted`, stopped reason `EndRequestFailed`). Needs `sessions:write` and `payments:write`. It charges the driver's saved card or debits the prepaid balance, so confirm with the user first. 409 `SESSION_REBILL_NOT_ELIGIBLE`, `SESSION_REBILL_PAYMENT_PENDING` or `SESSION_REBILL_IN_PROGRESS` means it cannot be billed now:

```bash
curl -s "${H[@]}" -X POST "$EVTIVITY_API/v1/sessions/<sessionId>/rebill"
```
