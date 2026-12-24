# Test payment provider, no real money

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/test-payment-provider.md`.

1. `PAYMENTS_ALLOW_SIMULATED` must be `true` on the API, OCPP server and worker. Docker Compose sets it. Helm uses `payments.allowSimulatedProvider`, default `false`. Never in production. If it is off, `simulated` is missing from `providers[]`.
2. Select it (confirm first):

   ```bash
   curl -s -X PUT "$EVTIVITY_API/v1/settings/payments" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
     -H 'Content-Type: application/json' -d '{"provider":"simulated","simulated":{"resultMode":"sync"}}' | jq .provider
   ```

3. `sync` behaves like Stripe. `async` confirms captures, cancels and refunds later through signed events, like Adyen. The worker must run for those events.
4. Pay with the test cards on the page. Each card number has a fixed outcome. Run a session on a simulated station (evtivity-simulator).
