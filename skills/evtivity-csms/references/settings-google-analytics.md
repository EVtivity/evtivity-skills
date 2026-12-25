Generated from https://www.evtivity.com/docs/csms/settings-google-analytics. Do not edit.

# Google Analytics

Connect Google Analytics to the driver portal and the CSMS, and see what Google receives.

At the end Google Analytics counts the page views of your driver portal, your CSMS, or both.

## Before You Start

- You have the `settings.system:write` permission and access to all sites.
- You have a Google Analytics 4 property with a web data stream. Its measurement ID starts with `G-`, such as `G-AB12CD34EF`.
- Use one data stream for the portal and another one for the CSMS, so that drivers and staff are counted apart.

## Connect Google Analytics

1. Open **Settings** > **Marketing**.
2. Enter the measurement ID of the portal under **Portal GTAG Measurement ID**.
3. Enter the measurement ID of the dashboard under **CSMS GTAG Measurement ID**. Leave a field empty to keep Google Analytics off in that app.
4. Click **Save**.

![Marketing settings with a measurement ID for the portal and one for the CSMS](https://www.evtivity.com/screenshots/csms/settings-marketing.png)

An ID of another Google product, such as `AW-` or `UA-`, is refused with a message at its field. An ID like that from an earlier save is not used, and the field says so.

## What You'll See

Open the portal in a private browser window and accept the question. The visit shows in the Realtime report of Google Analytics.

The portal asks each visitor first: "May we use Google Analytics to see how this site is used?" It loads Google Analytics only after **Accept**. Visitors change their choice later with **Usage Statistics Choice**. The CSMS does not ask your staff.

## What Google Receives

Google receives the name of the page, never its real address. Your station IDs, session IDs, search words and names stay out of it.

| Page a visitor opens | What Google receives |
|---|---|
| `/sessions/ses_a1b2c3d4e5f6` in the CSMS | `/sessions/:id` |
| `/charge/CS-001/1` in the portal | `/charge/:stationId/:evseId` |
| A password reset page or a guest session page | Nothing |

Google Analytics does not run on pages that open from a link with a secret code:

- Password reset, account activation and email confirmation.
- Fleet invitations, payout onboarding and the return from a payment.
- Guest session pages and the page a dynamic QR code opens.
- The setup of two-factor authentication at sign-in.

Example: a guest scans a dynamic QR code, pays and watches the session. Google counts the charger page and the checkout page. It does not count the guest session page.

## Figures That Are Missing

Some reports of Google Analytics stay empty, because the script cannot read the page:

- **Where visitors come from.** Google receives no campaign parameters and no address of the website that led to yours.
- **Clicks, searches, forms and scrolling.** Only page views are sent.
- **Single stations, sites or sessions.** All of them count under the same page name.
- **Advertising.** Google signals and ad personalization are off.

Use the [Dashboard](https://www.evtivity.com/docs/csms/dashboard) and [Reports](https://www.evtivity.com/docs/csms/reports) for figures per station, site or driver.

## Next Steps

- [Settings](https://www.evtivity.com/docs/csms/settings)
- [Set Up Your Company Branding](https://www.evtivity.com/docs/setup/branding-company)
