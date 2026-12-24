Generated from https://www.evtivity.com/docs/integrations/stripe-wallets. Do not edit.

# Apple Pay and Google Pay

Register your portal domain in Stripe so guests can pay with Apple Pay and Google Pay.

With Stripe, the guest checkout shows Apple Pay and Google Pay buttons above the card form, on devices and browsers that offer them. A wallet payment places the same pre-authorization hold as a card. Wallets work only with Stripe and only in the guest checkout.

Stripe shows the buttons only on a domain registered in your Stripe account ([Register domains for payment methods](https://docs.stripe.com/payments/payment-methods/pmd-registration)). EVtivity registers the host name of the driver portal address: the **Driver Portal URL** of Settings > Company Info, else `PORTAL_URL`.

![Webhooks card and Apple Pay and Google Pay card on the Stripe tab](https://www.evtivity.com/screenshots/csms/settings-payment-stripe.png)

## Before You Start

- You need `settings.payment:write`.
- Stripe is the payment provider. See [Stripe](https://www.evtivity.com/docs/integrations/stripe).
- Drivers reach the portal at a public `https` address.

## Register the Portal Domain

1. Set the **Driver Portal URL** (or `PORTAL_URL`) to the public `https` address of the driver portal. Stripe cannot verify an `http` address, `localhost`, an IP address, or a name without a dot.
2. Save the Stripe keys.
3. In Settings > Payment > Stripe, find the **Apple Pay and Google Pay** card. It shows the portal domain.
4. Click **Register Domain**. EVtivity registers the domain in your Stripe account and shows the status of Apple Pay and Google Pay. Stripe checks the domain in the background, so a wallet can show **Inactive** at first, with Stripe's reason.
5. Click **Check Again** to have Stripe check the domain again. A disabled registration is turned back on.

Register the domain in test mode and in live mode: Stripe asks for a registration in each ([Express Checkout Element](https://docs.stripe.com/elements/express-checkout-element)). With Stripe Connect, EVtivity registers the domain on your platform account only. Payments to a site host's payout account are destination charges, which use the platform's registration.

A restricted key needs **Payment Method Domains** set to Read to show the status and to Write to register the domain ([Restricted API keys](https://docs.stripe.com/keys/restricted-api-keys)).

| Answer | Cause | Fix |
|---|---|---|
| 400 `VALIDATION_ERROR` | The portal address is not a public `https` address | Set the **Driver Portal URL** or `PORTAL_URL` to the public portal address |
| 400 `PAYMENT_PROVIDER_NOT_CONFIGURED` | No Stripe keys stored | Save the keys |
| 400 `PAYMENT_PROVIDER_PERMISSION_MISSING` | The restricted key cannot read or write Payment Method Domains | Grant Payment Method Domains read and write access |
| 400 `PAYMENT_PROVIDER_CONNECTION_FAILED` | Stripe refused the request. The message is Stripe's. | Fix the cause Stripe names |

If you serve the portal behind your own Content Security Policy, allow the Stripe.js origins Stripe lists ([Content Security Policy](https://docs.stripe.com/security/guide#content-security-policy)). The EVtivity portal image and the Helm chart already allow them.

## Next Steps

- [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging) for the checkout a guest sees
- [How Payments Work with Stripe](https://www.evtivity.com/docs/integrations/stripe-payments) for what happens to the hold after the payment
