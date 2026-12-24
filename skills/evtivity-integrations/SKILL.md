---
name: evtivity-integrations
description: "Set up EVtivity payments and integrations: Stripe, Stripe Connect, Adyen, test provider, holds, refunds, guest payments, currency, payment webhooks, energy management, SIM providers, the MCP server for AI agents. Use to accept cards, refund, test payments, connect an AI agent, or debug a failed payment. Not for tariffs and prices (evtivity-csms)."
license: MIT
compatibility: Needs a running EVtivity CSMS (v0.1.38 or later for Adyen and the provider-neutral payment API). API examples use curl and jq. Stripe or Adyen setup needs an account with that provider. Provider webhooks need a public HTTPS URL for the API.
metadata:
  evtivity-version: "0.1.56"
  evtivity-release: "v0.1.56"
  evtivity-commit: "bc9e5310c4eb12cc5b2128bdbdd870575f4036d4"
  evtivity-docs-section: integrations
---

# EVtivity integrations

Not for: pricing groups, tariffs and tax rates (use evtivity-csms), the driver's card form in the portal (use evtivity-portal), environment variables in general (use evtivity-configuration).

The pages of the Integrations docs section are the source of truth. Read the reference for a step before you act on it.

## Safety rules

- Ask the user before any call that moves money or changes live payment behavior: capture, refund, retry capture, pre-authorize, ad hoc payment, changing `payments.provider`, saving provider keys, creating or replacing webhooks, creating payout accounts, changing the company currency or tax basis.
- Never print, log, commit or echo secret keys (`sk_...`, `rk_...`, `whsec_...`, Adyen API key, HMAC key, webhook password). Ask the user to enter them in the dashboard.
- `GET /v1/settings/stripe` and `GET /v1/settings/adyen` never return stored secrets: each secret field is `null`, and its `*Configured` flag says whether it is stored.
- Stay in Stripe test mode, the Adyen test environment, or the test provider until the user says to go live.
- Ask before pushing load management or charging profile changes to live stations. They cap the power drivers get.

## API basics

```bash
export EVTIVITY_API=http://localhost:7102      # Docker Compose default
export EVTIVITY_TOKEN=<API key>                  # see evtivity-api, keep it out of logs
```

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
| Load management | `GET`, `PUT /v1/sites/{id}/load-management` | `loadManagement:read`, `loadManagement:write` |

## Workflow

### Check the current payment state (`references/payment-providers.md`)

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

### Open the file for the task

Read only the one you need. Each names the documentation pages behind it.

| Task | File |
|---|---|
| Development, demo or automated tests without real money | `references/workflow-test-provider.md` |
| Production card payments with Stripe: keys, webhooks, going live | `references/workflow-stripe.md` |
| Production on one Adyen merchant account, without payouts per site | `references/workflow-adyen.md` |
| Hold amount, platform fee, company currency, tax basis, price display | `references/workflow-currency-and-prices.md` |
| Site payment config, payouts to site hosts (Stripe Connect) | `references/workflow-site-payouts.md` |
| Holds, capture, top-ups, refunds, reconciliation | `references/workflow-holds-and-refunds.md` |
| Guest checkout, QR code, prepaid balance | `references/workflow-guest-and-prepaid.md` |
| Webhooks and event streams for other systems | `references/workflow-webhooks.md` |
| Site power limits, charging profiles, carbon reporting | `references/workflow-energy-management.md` |
| Connect an AI agent (MCP server) | `references/workflow-mcp-server.md` |
| SIM providers | `references/workflow-sim-providers.md` |
| Payment terminals | `references/workflow-payment-terminals.md` |
| Bus depot systems | `references/workflow-bus-depots.md` |
| Payments are set up and something failed | `references/workflow-failed-payment.md` |

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
