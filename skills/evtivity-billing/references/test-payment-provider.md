Generated from https://www.evtivity.com/docs/integrations/test-payment-provider. Do not edit.

# Test Payment Provider

The simulated payment provider for development, demos, and automated tests. How to enable it with PAYMENTS_ALLOW_SIMULATED, its test cards, sync and async modes, and how its events reach the webhook pipeline.

The test (simulated) provider is for development, demos, and automated tests. It makes no network calls and moves no money. It runs through the same payment flows as Stripe: holds, captures with top-ups, cancels, refunds, reservation fees, and retries.

## Enabling It

The `PAYMENTS_ALLOW_SIMULATED` environment variable of the API, OCPP server, and worker decides whether the test provider exists. It is an environment variable, not a dashboard setting, so an operator cannot turn on a payment path that moves no money.

| Deployment | Setting | Default |
|---|---|---|
| Node process | `PAYMENTS_ALLOW_SIMULATED` | `true` when `NODE_ENV` is `development` or `test`, otherwise `false` |
| Docker Compose | `PAYMENTS_ALLOW_SIMULATED` | `true` |
| Helm | `payments.allowSimulatedProvider` | `false` |
| CDK | `payments.allowSimulatedProvider` | `false`. Refused in the `prod` environment. |

Set the same value on all three services. Demo data requires it, because demo drivers have test cards. Helm and CDK refuse to deploy demo data without it. Never enable it in production.

To make it the active provider, select **Test provider** in Settings > Payment > General > **Provider for New Payments**. When the test provider is off, it is not listed, and cards or payments made with the test provider are treated as not configured.

## Test Cards

The test provider accepts only these card numbers. The outcome is fixed per card, so a test gives the same result every time and in every process.

| Credit card number | Outcome |
|---|---|
| `4242424242424242` | Approved (Visa) |
| `4111111111111111` | Approved (Visa) |
| `5555555555554444` | Approved (Mastercard) |
| `4000000000000002` | Declined when saved or charged: card declined |
| `4000000000009995` | Declined when saved or charged: insufficient funds |
| `4000000000000341` | Saves, then every charge is declined |
| `4000002500003155` | Requires authentication: a challenge when the driver is present, declined off-session |
| `4917610000000000` | Requires authentication (3DS2), same as above |
| `4000000000000606` | Authorizes 50% of the amount |
| `4000000000000408` | Capture fails |
| `4000000000000309` | Hold adjustment declined |
| `4000000000000507` | Refund fails |
| `4000000000000259` | Disputed 30 seconds after capture |

Any other number is refused. Cards seeded by the demo data have no fixed outcome. They fail at random at the **Random Failure Rate** (default 0.2, so 20% of the time) to exercise error handling.

## Test Card Forms

Where the test provider is active, the card forms accept only the test cards above:

- **Portal**, Payment Methods and guest checkout, and the **mobile app**: an empty form with the card number, the expiration date and the CVC, like a real one. Nothing on the screen says that it is a test. Type the number of a test card, any date in the future and any 3 digits. A number that is not a test card is declined on the device and never sent.
- **Dashboard**, a driver's payment methods: the notice "Test mode, no real money. Pick a test card." and a **Test credit card** select with each card's outcome, for an operator who adds a card for a driver.

A guest types the card at checkout:

![Guest Checkout page with the email field, the card form, the hold amount and Start Charging](https://www.evtivity.com/screenshots/portal/guest-checkout.png)

A signed-in driver adds the card to the account first:

![Payment Methods page with the empty card form above a saved credit card](https://www.evtivity.com/screenshots/portal/payment-methods-add-card.png)

Then the driver picks the saved card on the station page:

![Station page with the price, the selected port, a saved credit card as the payment method and Start Charging](https://www.evtivity.com/screenshots/portal/charger-detail-payment.png)

A card that requires authentication opens a challenge, as a bank would with 3-D Secure: **Approve** saves the card, and **Fail** (in the app **Fail authentication**) refuses it, so the card is not saved.

## Settings

Settings > Payment > General shows a **Test Provider** card where the test provider is enabled:

| Field | Setting | Default | Description |
|---|---|---|---|
| **Result Mode** | `simulated.resultMode` | `sync` | **Synchronous** or **Asynchronous**, see below |
| **Async Result Delay (seconds)** | `simulated.asyncDelaySeconds` | `3` | Delay of asynchronous results, 0 to 3600 |
| **Random Failure Rate** | `simulated.randomFailureRate` | `0.2` | Share of payments that fail for cards without a test scenario, 0 to 1 |

Set them in the dashboard. The CSMS refuses values outside these ranges.

## Events

The test provider signs its events like a real provider and sends them through the same webhook pipeline as Stripe and Adyen, without an HTTP route:

1. The API or OCPP server adds the signed event to the worker's `payment-webhooks` job queue with the provider's delay, for example 30 seconds for the dispute of card `4000000000000259`.
2. When the delay ends, the worker verifies the signature, records the event once, and applies it, as it would a Stripe or Adyen webhook.

So the worker must run for test provider events to arrive. A repeated event is recorded once. An event with a bad signature is logged as an error and not retried.

## Sync and Async Modes

The test provider has two modes:

- **Sync** (default): captures, cancels, and refunds return their result at once, and a cost above the hold is a top-up charge, as with Stripe.
- **Async**: captures, cancels, refunds, and hold adjustments return pending and confirm later through a signed event, and a cost above the hold raises the hold, as with Adyen.

Both modes are allowed in every deployment where the test provider is enabled. Use the async mode to rehearse Adyen behavior without an Adyen account: payments show the same awaiting confirmation states, and the worker must run to confirm them.

See [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers) for how the active provider is chosen.
