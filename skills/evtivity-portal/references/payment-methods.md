Generated from https://www.evtivity.com/docs/portal/payment-methods. Do not edit.

# Payment Methods

Add, verify, manage, and remove credit or debit cards for EV charging payments, with Stripe, Adyen, or the test provider.

You need a payment method to charge at stations with a paid tariff when you are signed in. The operator's payment provider (Stripe or Adyen) stores your credit cards. EVtivity keeps only the card brand, the last 4 digits, and the provider's card reference, never the full card number.

## Before You Start

- You are signed in to the Portal. See [Sign In](https://www.evtivity.com/docs/portal/sign-in).
- Your operator has set up a payment provider. Without one, no credit card can be added.
- Have your credit or debit card ready.

## View Payment Methods

1. Open the Portal and tap the **Account** tab.
2. Tap **Payment Methods**.

The page lists all saved credit cards with:

- Card brand (Visa, Mastercard, Amex, etc.)
- Last 4 digits
- Default indicator

![Payment methods page with a Visa credit card marked as default](https://www.evtivity.com/screenshots/portal/payment-methods.png)

![Payment methods of a driver billed on account](https://www.evtivity.com/screenshots/portal/payment-methods-account-billing.png)

## Add a Credit Card

1. On the Payment Methods page, tap **Create Payment Method**.
2. Enter your credit card number, expiration date, and CVC in the card form. The form comes from the payment provider, so the card data goes straight to the provider.
3. Tap **Add Credit Card**.

![Payment Methods page with the empty card form above a saved credit card](https://www.evtivity.com/screenshots/portal/payment-methods-add-card.png)

If this is your first credit card, it is automatically set as your default payment method.

### Credit Card Verification (3D Secure)

Your bank can ask you to confirm the credit card:

- **Stripe**: the bank's verification opens over the page. Confirm the card there, and the card is saved.
- **Adyen**: the page shows "Complete the verification from your bank to continue." and opens your bank's page. After you confirm, the browser returns to the Card Verification page (`/payments/return`). It shows "Finishing the verification with your bank...", then takes you back to Payment Methods with the message "Credit card saved.". If the verification cannot finish, the page shows the reason and **Back to payment methods**.

If the bank refuses the card, or the verification fails, the card is not saved. The page shows the reason, for example "Your card was declined. Try a different card." or "Authentication failed. The card was not saved." If the Card Verification page says the link is incomplete, start again from the card form.

### Test Mode

When the operator runs the test payment provider, no real money moves and the page does not say so. The card form looks like a real one and accepts only the numbers of the test cards. Any other card is declined and its number is not sent. Each test card has a fixed outcome. A card that requires authentication shows a challenge with **Approve** and **Fail**. See [Test Payment Provider](https://www.evtivity.com/docs/integrations/test-payment-provider).

When the operator has not selected a payment provider, the page shows "Payment processing is not available at this time." and no card can be added.

## Set Default Payment Method

1. On the Payment Methods page, find the card you want to use as default.
2. Tap **Set as default**.

The default payment method is used automatically when you start a charging session. You can select a different credit card at the time of charging if needed.

## Remove a Credit Card

1. On the Payment Methods page, find the card you want to remove.
2. Tap **Remove**.
3. Confirm the removal.

If you remove your default credit card and have others saved, your oldest remaining credit card becomes the default. A credit card held for an active session cannot be removed.

## Notes

- You need at least one payment method to start charging at stations with non-free tariffs.
- If your fleet bills your sessions on account, the page notes that your charging is billed to the fleet and you need no payment method to charge.
- Pre-authorization holds are placed on your credit card when a session starts. The final amount is captured when the session ends. Starting a session on a saved credit card asks for no CVC and no verification.
- Failed payment captures are logged but do not block session completion. The operator may follow up separately.

## Next Steps

- [Start a Charging Session](https://www.evtivity.com/docs/portal/charging): start a charging session.
- [Account Settings](https://www.evtivity.com/docs/portal/account): find every setting of your account.
- [Sessions and Receipts](https://www.evtivity.com/docs/portal/sessions): read the receipt of a session.
