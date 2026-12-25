Generated from https://www.evtivity.com/docs/mobile-app/guide/payments. Do not edit.

# Payments

Add a card with Stripe, Adyen, or the test provider, confirm it with your bank, set a default, manage your saved payment methods, and view your invoices.

You pay for charging with a credit card you save in the app. Your operator's payment provider (Stripe or Adyen) stores it, so your full card number is never stored by the app or the operator. You manage your credit cards under **Account &gt; Payment Methods**.

![Payment Methods screen](https://www.evtivity.com/screenshots/mobile/payment-methods.png)

Each saved credit card shows the brand, the last four digits, and a **Default** badge on the one in use.

## Before You Start

- You are signed in to the app. See [Getting Started](https://www.evtivity.com/docs/mobile-app/guide/getting-started).
- Your operator has set up a payment provider. Without one, no credit card can be added.
- Have your credit or debit card ready.

## Add a Credit Card

1. Open the **Account** tab and tap **Payment Methods**.
2. Tap **Add a Credit Card**.
3. Enter your credit card number, expiry, and security code in the provider's secure card form.
4. Save. The app shows "Credit card saved" and the credit card appears in your list.

### Credit Card Verification (3D Secure)

Your bank can ask you to confirm the credit card:

- **Stripe**: the verification opens inside the card sheet.
- **Adyen**: the app opens your bank's page. Confirm the card there, and you return to the app, which finishes saving the card.

If the bank refuses the credit card or the verification fails, it is not saved. The app gives the reason and what to do, for example "There is not enough money on this credit card. Use another one."

### Test Mode

When the operator runs the test payment provider, no real card is charged and the app does not say so. The card form asks for the card number, the expiration date and the CVC, and accepts only the numbers of the test cards. Any other card is declined and its number is not sent. A card that requires authentication asks you to **Confirm the Credit Card** with **Approve** or **Fail authentication**.

### Older App Versions

If your app version does not support the operator's payment provider, the screen shows a message instead of the card form:

- "Update the app to add a credit card with this payment provider."
- "This app build cannot add a credit card with this payment provider. Install the latest version of the app."

Install the latest version from your app store. Cards you saved earlier keep working for charging in every version.

## Set a Default Credit Card

The default credit card is the one used when you start a session. To change it, tap **Set default** on another one. The **Default** badge moves to it.

## Remove a Credit Card

Tap **Remove** on a credit card to delete it. If you remove your only one, add another before you start your next session.

## Pay Through Your Fleet

If your fleet bills your charging on account, your fleet pays these sessions, so you can charge without a saved credit card. The Payment Methods screen then shows a note above your credit cards: "Your charging is billed to (your fleet). You need no payment method to charge."

![The Payment Methods screen with the fleet billing note](https://www.evtivity.com/screenshots/mobile/payment-methods-fleet.png)

When you start a session, the station shows **Billed to** and your fleet in place of a credit card, with "Your fleet pays for this session. You need no payment method." See [Start and stop a charge](https://www.evtivity.com/docs/mobile-app/guide/start-and-stop-a-charge).

![A station billed to the fleet](https://www.evtivity.com/screenshots/mobile/station-detail-fleet.png)

Each session billed to your fleet shows its billing state in [Activity](https://www.evtivity.com/docs/mobile-app/guide/activity-and-statements): Not invoiced yet, Invoiced to the fleet, or Paid by the fleet.

If you are opted out of your fleet's account billing, the note does not show and you pay with a credit card like any other driver.

## Invoiced to You by Your Fleet

Some fleets invoice each member for their own sessions instead of paying the sessions themselves. You still charge without a credit card. The station shows "Billed to you via" and your fleet, and your sessions show the state Not invoiced yet, Invoiced to you, or Paid. The note on the Payment Methods screen then reads "Your charging is invoiced to you monthly via (your fleet). You need no payment method to charge."

Once a month you receive your invoice by email with the PDF attached and as a push notification. Tap the notification to open the invoice. A credit note or a reminder for an overdue invoice arrives the same way. These messages are always sent, whatever your notification settings.

## Invoices

Open the **Account** tab and tap **Invoices** to see your invoices and credit notes. Your monthly member invoices show the fleet they come through. Invoices the operator issued to you directly show too. Tap an invoice to see its period, dates, bill-to block, items and total. Tap **Download PDF** to open the PDF in the share sheet, where you can save or send it. See [Invoices](https://www.evtivity.com/docs/portal/invoices) for what each field means.

## Billing Address

Your member invoices print your billing address. Add it on the billing address screen in the **Account** tab: **Name on Invoice**, **Street**, **City**, **State or Region**, **Postal Code** and **Country**. Leave **Name on Invoice** empty to use your first and last name. When your fleet invoices you and the address is empty, the app asks you to add it. Without an address, your invoices show your name and email. The driver portal shows and edits the same address.

Older versions of the app show only "Billed to" and your fleet for these sessions and have no invoices list. You still receive each invoice by email.

> **Note:**
>
> When the operator has not set up payments, the screen shows "Payments are not set up for this operator."

## Next Steps

- [Start and Stop a Charge](https://www.evtivity.com/docs/mobile-app/guide/start-and-stop-a-charge): start, watch and stop a session.
- [Activity and Statements](https://www.evtivity.com/docs/mobile-app/guide/activity-and-statements): see past sessions and monthly statements.
- [Account and Settings](https://www.evtivity.com/docs/mobile-app/guide/account-and-settings): change your profile, security and notifications.
