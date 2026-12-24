Generated from https://www.evtivity.com/docs/integrations/stripe-payments. Do not edit.

# How Payments Work with Stripe

How EVtivity places holds, charges a cost above the hold, handles 3D Secure and refunds with Stripe.

This page explains what EVtivity does with a hold, a platform fee, 3D Secure and a refund when Stripe is the payment provider.

## Pre-Authorization and Top-Ups

The hold is a PaymentIntent with manual capture. For a registered driver it is charged off-session to the saved card. The amount is the site's pre-auth amount when the site has an enabled payment configuration, otherwise the **Default Pre-Auth Amount** of the General tab. At session end, EVtivity captures at most the hold, because Stripe rejects a capture above it. A cost above the hold is charged as a separate off-session top-up on the same card and connected account.

## Platform Fee

The platform fee (`application_fee_amount`) is a percent of the net amount actually charged, tax excluded. Tax is owed to the tax authority, so the platform takes no fee on it. Example: a session charged 11.90 EUR at 19% tax has a net amount of 10.00 EUR, so a 10% platform fee is 1.00 EUR.

The fee is never set on the pre-authorization hold, because the final amount is not known yet. It is set when money is charged:

- **Capture** of the hold at session end, for the amount captured
- **Top-up** when the final cost exceeds the hold, for the extra amount
- **Reservation fees** charged to a saved card

Set the global fee in **Platform Fee %** on the General tab and a per-site fee in **Platform Fee % Override** under Site Configurations. Refunds of destination charges reverse the transfer and refund the application fee proportionally.

## 3D Secure

Guest checkout has no authentication step yet. A guest card that requires 3D Secure is declined (400 `PAYMENT_FAILED`) and its pending payment is cancelled. The guest can use another card.

## Refunds

Operators refund from the session's payment tab or from a support case. Full and partial refunds are supported, up to the captured amount minus earlier refunds. See [Support Cases](https://www.evtivity.com/docs/csms/support-cases).

## API Version

EVtivity uses the Stripe Node SDK 23, which pins Stripe API version `2026-09-30.endive`. EVtivity creates its webhook endpoints with the same version, so webhook events and API responses have the same shape. If you created an endpoint by hand with another version, set it to `2026-09-30.endive` in Workbench.

## Next Steps

- [Stripe](https://www.evtivity.com/docs/integrations/stripe) to set it up, step by step
- [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers) for the payment lifecycle and every payment status
