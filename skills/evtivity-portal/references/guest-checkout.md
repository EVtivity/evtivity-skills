Generated from https://www.evtivity.com/docs/portal/guest-checkout. Do not edit.

# Pay as a Guest

Pay with a credit card or a wallet at a charger, without an account.

On this page you pay at a charger with a credit card or a wallet, without an account.

## Before You Start

- The charger takes guest payment. Its page then shows **Pay with card**. Otherwise it shows **Sign In** and **Register**, and you charge with an account. See [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging).
- Have your credit or debit card ready.
- You have an email address for the receipt.

## Card Checkout

When the tariff requires payment:

1. Tap **Pay with card** on the guest landing page.
2. The **Guest Checkout** page opens with the card form of the operator's payment provider (Stripe or Adyen). Card data goes straight to the provider.
3. Enter your credit or debit card number, expiration date, and CVC.
4. Enter your email address in **Email (for receipt)**. It is required.
5. The pre-authorization amount is displayed above the button: "A hold of ... will be placed on your card. You will only be charged for the energy used."
6. Tap **Start Charging** to authorize the hold and begin the session.

![Guest Checkout page with the email field, the payment form in test mode, the hold amount and Start Charging](https://www.evtivity.com/screenshots/portal/guest-checkout.png)

The picture shows test mode. On a real charger, the card form of the operator's payment provider takes the place of the test card.

The system places a pre-authorization hold on your credit card. The final charge is captured when the session ends based on actual energy consumed and time elapsed. If the final amount is less than the hold, the difference is released. A guest has no saved credit card, so a cost above the hold is not charged. When the station's QR code sets a maximum cost below the hold, that maximum is the limit instead: the session stops there and you are charged no more than it.

If the credit card is refused, the session does not start and the page shows the reason, for example "Your card was declined. Try a different card." Try another credit card.

### Apple Pay and Google Pay

With Stripe, the checkout can show Apple Pay and Google Pay buttons above the card form. They show when your device and browser offer them and the operator registered the portal domain with Stripe (see [Stripe](https://www.evtivity.com/docs/integrations/stripe)). Enter your email first, then tap the button and confirm in the wallet sheet. The wallet places the same hold as a credit card.

If the operator changed the payout setup of the site while the page was open, the page shows "The payment setup of this charger changed. The payment form was reloaded. Please pay again." No money is held. Pay again in the new form.

### Start Protection

Every guest start, free or paid, is checked before the station is asked to start:

- **reCAPTCHA**: when the operator turns reCAPTCHA on, the guest start needs a passing reCAPTCHA score, as the sign-in pages do.
- **Starts per address**: one client IP address can start at most **Guest Starts per IP per Hour** guest sessions in an hour (default 30).
- **Declined cards per address**: after **Declined Cards per IP per Hour** declined cards from one IP address in an hour (default 5), that address can place no new payment hold.

Over a limit, the start returns `RATE_LIMITED`. The operator sets both limits under Settings > Integrations & Features > Guest Charging, where 0 means no limit. They apply only when the server knows the guest's real IP address: behind a load balancer or ingress, set `TRUST_PROXY` (see [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables)). When the API is reached directly on a public address, they apply as is.

### Card Verification (3D Secure)

With Adyen, your bank can ask you to confirm the payment. The page shows "Complete the verification from your bank to continue." and opens your bank's page. After you confirm, the browser returns to the Card Verification page (`/payments/return`), which finishes the verification, starts the session, and opens the session tracking page. If the credit card is refused or the verification fails, the session does not start, no money stays held, and the page shows the reason with **View charging session**.

With Stripe, guest checkout has no verification step: a credit card that requires 3D Secure is declined, so use another one.

### Test Mode

When the operator runs the test payment provider, the checkout shows "Test mode, no real money. Pick a test card." and a **Test card** list instead of card fields. See [Test Payment Provider](https://www.evtivity.com/docs/integrations/test-payment-provider).

## Legal Documents

When your charging provider asks drivers to accept or acknowledge legal documents, the guest start shows one unchecked checkbox that covers every document you must answer. The checkbox shows on the **Guest Checkout** page before you pay, and on the charger page before a free start. Its text depends on the documents:

- Only documents to accept: "I accept the legal documents linked below."
- Only documents to read: "I have read the legal documents linked below."
- Both: "I accept the documents to accept and have read the documents to read, linked below." The links are listed under **To Accept:** and **To Read:**.

Each link opens the document. Check the box before you tap **Start Charging**. Without it, the page says "Accept the legal documents to start charging." The versions you accepted are recorded with the guest session. When the provider publishes a new version while the page is open, the checkbox clears and shows the new version.

## Next Steps

- [Guest Session Page](https://www.evtivity.com/docs/portal/guest-session): follow your session and get the receipt.
- [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging): charge without an account.
- [Legal Documents](https://www.evtivity.com/docs/portal/legal-documents): answer the documents of your charging provider.
