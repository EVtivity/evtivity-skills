Generated from https://www.evtivity.com/docs/integrations/stripe-connect. Do not edit.

# Stripe Connect

Pay out each site to the Stripe account of its site host and keep a platform fee.

Each site can pay out to the Stripe account of its site host, for example a property owner. The site host's account is a connected account (`acct_...`) under your platform account.

| Account | Owner | Role |
|---|---|---|
| Platform account | The operator running EVtivity | Creates every charge with the platform keys. Keeps the platform fee. |
| Connected account | The site host | Receives the payout for sessions at its site |

For a site with a connected account, EVtivity makes a destination charge. The PaymentIntent sets `on_behalf_of` and `transfer_data.destination`, so the site host's name appears on the driver's card statement and Stripe pays the amount minus the platform fee to the site host. A site without a connected account pays into the platform account.

## Before You Start

- You need `payments:write` and `sites:write` to change a payout account.
- The Stripe keys are saved in EVtivity. See [Stripe](https://www.evtivity.com/docs/integrations/stripe).

## Enable Connect

1. In the Stripe Dashboard, open [Connect](https://dashboard.stripe.com/connect) and complete the platform onboarding. When Stripe asks for your business model, choose a marketplace: your platform collects the payments and pays out the site hosts.
2. Complete the [platform profile](https://dashboard.stripe.com/settings/connect/platform-profile), including the loss responsibilities. EVtivity creates site host accounts where your platform collects fees and covers losses. Stripe refuses those accounts until you acknowledge the responsibilities, and EVtivity then shows Stripe's message, which names this page.
3. Add your business name, icon, and brand color in the Connect [branding settings](https://dashboard.stripe.com/settings/connect/stripe-dashboard/branding). Stripe-hosted onboarding shows them.
4. Create the [webhooks](https://www.evtivity.com/docs/integrations/stripe-webhooks), so EVtivity receives `account.updated`.
5. Before going live, [activate your Stripe account](https://dashboard.stripe.com/account/onboarding), switch the Dashboard to live mode, and repeat steps 1 to 4 there. Connected accounts created in test mode do not exist in live mode.

## Onboard a Site Host from EVtivity

The site host needs no EVtivity login. You create the Stripe account from the site, then send the site host an EVtivity link that opens Stripe's own onboarding.

1. Give the site a country, and a contact name and email if you want EVtivity to send the link (Sites > the site > Details).
2. In Settings > Payment > Site Configurations, select the site. In the **Payout Account** card, click **Create Stripe account**. The dialog asks for the **Contact email**, which Stripe requires and which is prefilled with the site contact email, and an optional two-letter **Country code** (empty uses the site's country). EVtivity creates an Express account with the site name, the email, and the country, and stores its ID on the site at once. The company payment settings still apply at a site that had no payment settings of its own.
3. Send the onboarding link:
   - **Email site contact** sends the link to the site's contact email, or
   - **Copy onboarding link** copies it, so you can send it yourself.
4. The site host opens the link. The EVtivity page creates a fresh Stripe onboarding link and redirects to Stripe, where the site host enters business details, identity, and the bank account for payouts.
5. Stripe returns the site host to EVtivity, which shows whether the account is ready, still being verified, or needs more information. **Continue Setup** opens Stripe again.
6. When the status is `active`, turn on **Use own payment settings for** the site in the list of Site Configurations. Payments at the site then go to this account. While the switch is off, the money goes to your platform account and the card shows **Not Used**.

The EVtivity link is valid for 7 days and can be opened many times. Each visit asks Stripe for a new onboarding link, because a Stripe link expires after a few minutes and works once. Never send a Stripe onboarding link itself. Creating a new EVtivity link revokes the previous one. The link stops working when the site's account ID changes, or when a status refresh in the CSMS finds the account active. While the account is active, the card hides **Copy onboarding link** and **Email site contact**.

## Payout Account Status

The card shows the account's status, its capabilities (`card_payments` and `transfers`), the number of requirements due, and when Stripe was last checked. The last column holds while the site uses its own payment settings.

| Status | Meaning | Payments at the site |
|---|---|---|
| `onboarding` | The site host has not finished onboarding | Refused |
| `action_required` | Stripe needs more information now or past due | Refused |
| `pending` | Details are submitted and Stripe is verifying them | Refused |
| `active` | `card_payments` and `transfers` are both active | Accepted |
| `disabled` | Stripe rejected or closed the account, or your platform cannot access it. The card shows the reason. | Refused |

EVtivity refreshes the status in three ways: the `account.updated` webhook, the **Refresh** button and the site host's return from Stripe, and a daily job at 05:00 that checks every site account.

While the site uses its own payment settings and the status is not `active`, EVtivity refuses the credit card hold at the site. The money of the site host is then never paid into the platform account. The session does not start, the driver gets the pre-authorization failed notification, and guest checkout and reservation fees at the site fail the same way. A site whose status is unknown, for example right after you enter an account ID, is checked with Stripe on its first payment. The card warns you when the site uses its own payment settings and its account is not active.

## Enter an Existing Account ID

A site host already onboarded in Stripe, for example through the Stripe Dashboard, keeps working:

1. Copy the `acct_...` ID from the [Connected accounts](https://dashboard.stripe.com/connect/accounts) page.
2. In Settings > Payment > Site Configurations, select the site, enter the ID in **Connected Account ID**, and click **Save**. EVtivity checks the account with Stripe and shows its status in the card. At a site without payment settings of its own, this first save also turns on **Use own payment settings for** the site. At every other site, check that the switch is on.

The account needs the `card_payments` and `transfers` capabilities. In the Stripe Dashboard, open the account and check the **Capabilities** section.

## Test Connect

1. Use test mode keys and create the site host account from EVtivity, or enter an account created in test mode.
2. Complete Stripe's test onboarding with [test data](https://docs.stripe.com/connect/testing), for example `000-000` as the SMS code, `110000000` as the routing number, and `000123456789` as the account number.
3. Check that the card shows `active`, turn on **Use own payment settings for** the site, then run a small session at the site.
4. In the Stripe Dashboard, confirm that the payment went to the connected account and that the platform fee appears as an application fee.

Stripe references: [Connect webhooks](https://docs.stripe.com/connect/webhooks), [Accounts v2](https://docs.stripe.com/connect/accounts-v2), [Stripe-hosted onboarding](https://docs.stripe.com/connect/hosted-onboarding), [Account capabilities](https://docs.stripe.com/connect/account-capabilities), [Destination charges](https://docs.stripe.com/connect/destination-charges).

## Next Steps

- [How Payments Work with Stripe](https://www.evtivity.com/docs/integrations/stripe-payments) for the platform fee and what happens to a hold
- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments) for the payout and fee fields of a site
