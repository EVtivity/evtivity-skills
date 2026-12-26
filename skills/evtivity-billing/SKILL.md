---
name: evtivity-billing
description: "EVtivity money: tariffs, pricing groups, tax, Stripe, Stripe Connect, Adyen, test provider, holds, refunds, guest payments, payment terminals, invoices, credit notes, e-invoices, fleet billing, finance. Use to set a price, accept cards, refund, invoice or debug a failed payment. Not for the card form in the portal (evtivity-portal)."
license: MIT
compatibility: Needs a running EVtivity CSMS (v0.1.38 or later for Adyen and the provider-neutral payment API). API examples use curl and jq. Stripe or Adyen setup needs an account with that provider. Provider webhooks need a public HTTPS URL for the API.
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.1"
  evtivity-commit: "4a9c51b3cbf90e187bdc4656dc3d460d890168a1"
---

# EVtivity billing and payments

Not for: the driver's card form in the portal (use evtivity-portal), creating drivers, fleets and RFID cards (use evtivity-csms), webhooks for other systems and the MCP server (use evtivity-integrations), environment variables in general (use evtivity-configuration).

The website docs are the source of truth. Read the reference for a step before you act on it.

## Safety rules

- Ask the user before any call that moves money or changes live payment behavior: capture, refund, retry capture, pre-authorize, ad hoc payment, telling EVtivity whether a payment was taken, changing `payments.provider`, saving provider keys, creating or replacing webhooks, creating payout accounts, changing the company currency or tax basis.
- Never print, log, commit or echo secret keys (`sk_...`, `rk_...`, `whsec_...`, Adyen API key, HMAC key, webhook password). Ask the user to enter them in the dashboard.
- `GET /v1/settings/stripe` and `GET /v1/settings/adyen` never return stored secrets: each secret field is `null`, and its `*Configured` flag says whether it is stored.
- Stay in Stripe test mode, the Adyen test environment, or the test provider until the user says to go live.
- Ask before you issue a credit note, record, release, refund or reverse a payment, bill a session, or change a tariff that is in use. Issued invoices and recorded payments never change afterwards.

## API basics

```bash
export EVTIVITY_API=http://localhost:7102      # Docker Compose default
export EVTIVITY_TOKEN=<API key>                  # see evtivity-api, keep it out of logs
auth=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')
```

Path `{id}` values are internal ids from list responses (`sta_...`, `sit_...`), not the OCPP identity. Errors return `{ error, code }`: branch on `code`.

| Task | Route | Permission |
|---|---|---|
| Provider, pre-auth amount, platform fee, test provider mode | `GET`, `PUT /v1/settings/payments` | `payments:read`, `payments:write` |
| Stripe keys, test, webhooks | `PUT /v1/settings/stripe`, `POST /v1/settings/stripe/test`, `POST /v1/settings/stripe/webhook` | `payments:write` |
| Adyen settings, test, webhook | `PUT /v1/settings/adyen`, `POST /v1/settings/adyen/test`, `POST /v1/settings/adyen/webhook` | `payments:write` |
| Site payment config | `GET`, `PUT`, `DELETE /v1/sites/{id}/payment-config` | `payments:read`, `payments:write` |
| Payout account | `GET`, `POST /v1/sites/{id}/payout-account`, `/refresh`, `/invite` | `payments:read`, `payments:write` |
| Session payment | `GET /v1/sessions/{id}/payment`, `POST /v1/sessions/{id}/pre-authorize`, `/capture`, `/refund` | `payments:read`, `payments:write` |
| Retry a failed top-up | `POST /v1/payments/{id}/retry-capture` | `payments:write` |
| Payment records, reconciliation | `GET /v1/payments`, `GET /v1/payments/reconciliation`, `POST /v1/payments/reconciliation/run` | `payments:read`, `payments:write` |
| Support case or reservation fee refund | `POST /v1/support-cases/{id}/refund`, `POST /v1/reservations/{id}/fee-payments/{paymentId}/refund` | `support:write`, `payments:write` |
| Company currency, tax basis, price display | `PUT /v1/settings/{key}` | `settings.system:write` |

## Check the current payment state (`references/payment-providers.md`)

```bash
curl -s "$EVTIVITY_API/v1/settings/payments" -H "Authorization: Bearer $EVTIVITY_TOKEN" | jq
curl -s "$EVTIVITY_API/v1/settings/stripe" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
  | jq 'with_entries(select(.key | test("secret|Secret") | not))'
```

Read `provider` (`none`, `stripe`, `adyen` or `simulated`), `preAuthAmountCents`, `platformFeePercent`, and `providers[]` (`configured`, `selectable`, `reason`).

Rules for every provider:

- Saving a provider's keys never selects it. Select it in Settings > Payment > General > **Provider for New Payments**.
- Provider pinning: a saved card and every hold, capture, top-up, refund and fee stays with the provider that created it. Keep the old provider's credentials until its payments are settled.
- With `none`, sessions start without a hold and guests charge without paying.

## Open the file for the task

Read only the one you need. Each names the documentation pages behind it.

| Task | File |
|---|---|
| Pricing groups, tariffs, tax rate, assignment | `references/workflow-pricing.md` |
| Invoices, credit notes, recorded payments | `references/workflow-invoices-and-payments.md` |
| Development, demo or automated tests without real money | `references/workflow-test-provider.md` |
| Production card payments with Stripe: keys, webhooks, going live | `references/workflow-stripe.md` |
| Production on one Adyen merchant account, without payouts per site | `references/workflow-adyen.md` |
| Hold amount, platform fee, company currency, tax basis, price display | `references/workflow-currency-and-prices.md` |
| Site payment config, payouts to site hosts (Stripe Connect) | `references/workflow-site-payouts.md` |
| Holds, capture, top-ups, refunds, reconciliation | `references/workflow-holds-and-refunds.md` |
| Guest checkout, QR code, prepaid balance | `references/workflow-guest-and-prepaid.md` |
| Payment terminals | `references/workflow-payment-terminals.md` |
| Payments that need attention, a payment without an answer | `references/workflow-payments-need-attention.md` |
| Payments are set up and something failed | `references/workflow-failed-payment.md` |

## In the dashboard

| Task | Reference | Dashboard page | Permission |
|---|---|---|---|
| Payment states, finance cards, Finance Manager | `references/finance.md`, `references/finance-manager.md` | Dashboard (Finance) | `invoices:read`, all sites |
| Invoice list, Record Payment, Mark Paid | `references/invoices.md`, `references/invoice-payment.md` | Invoices | `invoices:read`, pay `payments:write` |
| Credit note for an invoice | `references/invoice-credit-note.md` | Invoices > invoice | `creditNotes:write` |
| Record, assign, release, refund, reverse a payment | `references/payment-record.md`, `references/payment-assign.md`, `references/payment-refund.md` | Payments | `payments:write`, assign also `invoices:read` |
| Payments that wait for a decision | `references/payments-need-attention.md`, `references/payment-request-answer.md` | Payments > Only Payments That Need Attention | `payments:write` |
| Refund a session | `references/session-refund.md` | Session > Payment | `payments:write` |
| Sessions marked Check Billing | `references/session-check-billing.md`, `references/session-energy-and-time.md` | Sessions > Status filter | `sessions:write`, refund `payments:write` |
| Money limits of a fleet or RFID card | `references/fleet-money-limits.md` | Fleets > fleet > Billing | `fleets:write`, credit also `payments:write` |
| Bill session after a failed end | `references/session-manual-billing.md` | Session > Details | `sessions:write` + `payments:write` |
| Charge on account, fleet invoices, monthly run | `references/fleet-billing-setup.md`, `references/fleet-invoices.md` | Fleets > fleet | `fleets:write`, invoices `invoices:write` |
| Pricing groups, tariffs, holidays | `references/pricing-create.md`, `references/tariff-restrictions.md` | Pricing | `pricing:write` |
| Invoice templates and numbering | `references/invoice-template-edit.md`, `references/invoice-numbering.md` | Settings > Payment > Invoices > Invoice Templates | `settings.invoiceTemplates:write` |
| E-invoices, reverse charge | `references/e-invoicing-setup.md`, `references/e-invoicing-reverse-charge.md` | Fleets > fleet > Billing Profile, invoice page | `fleets:write`, download `invoices:read` |

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
