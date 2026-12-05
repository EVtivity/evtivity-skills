Generated from https://www.evtivity.com/docs/portal/account. Do not edit.

# Account Settings

Manage your avatar, personal info, security, notification preferences, favorites, legal documents, and your data.

## Overview

The Account page is the fourth tab in the Portal bottom navigation. It lists a row for each account-related setting. Each row opens its own page.

![Account page](https://www.evtivity.com/screenshots/portal/account.png)

## Avatar

Your avatar shows at the top of the Account page and in the portal header. Without an avatar, your initials show. Tap your avatar on the Account page, or open **Personal Info**, and tap **Edit Avatar** next to your avatar to open the avatar editor. You have one avatar at a time: saving a generated avatar replaces an uploaded image, and the other way around. The operator sees your avatar in the CSMS.

To create an avatar:

1. Tap **Create**.
2. Pick the hair or headwear, glasses, eyebrows, eyes, mouth, facial hair, clothes, colors, background and direction, or tap **Random** for a new random avatar. **Hair or Headwear**, **Glasses** and **Facial Hair** start with a **None** option.
3. Tap **Save**.

To upload an image:

1. Tap **Upload**.
2. Tap **Choose Image** and pick a JPEG, PNG or WebP image smaller than 1 MB. The image is cropped to a centered square, scaled to at most 512 x 512 pixels and saved as soon as it uploads.

**Upload** shows only when the operator has set up file storage. Creating an avatar always works.

To remove your avatar, tap **Remove Avatar** and confirm. An uploaded image is deleted, and your initials show instead. An operator with the permission can also set or remove your avatar.

![Avatar editor](https://www.evtivity.com/screenshots/portal/account-avatar.png)

## Personal Info

The Personal Info page holds your profile and display settings.

1. Tap **Personal Info**.
2. Edit any of the following fields:
   - **First name** and **Last name**
   - **Email** (shown only: ask the operator to change it)
   - **Phone** (used for SMS notifications and MFA)
   - **Language** (English, Deutsch, Español, 简体中文, or 繁體中文)
   - **Timezone** (affects how timestamps are displayed)
   - **Theme** (Default, Soft, or High Contrast, see [Themes](https://www.evtivity.com/docs/csms/profile#themes))
   - **Mode** (Light or Dark)
   - **Distance Unit** (miles or km, affects vehicle range estimates and session summaries)
   - **Show prices** (**Operator default**, **Including tax (gross)**, or **Excluding tax (net)**)
3. Tap **Save** to apply changes. All fields persist in one request, and the language bundle reloads in place if you switched it.

![Theme field on Personal Info](https://www.evtivity.com/screenshots/portal/account-personal-theme.png)

![Portal home in the Soft theme](https://www.evtivity.com/screenshots/portal/home-theme-soft.png)

![Portal home in the High Contrast theme](https://www.evtivity.com/screenshots/portal/home-theme-high-contrast.png)

When your account has a second factor, a new phone number needs a proof first: a code of your method or one of your passkeys. When you sign in with SMS codes, also tap **Send Code to New Number** and enter the code from the text message under **Code Sent to the New Number**. The number is saved only once confirmed. The mobile app cannot change the number of such an account and tells you to use the portal.

### Billing Address

The **Billing Address** section on the Personal Info page holds the address printed on the invoices your fleet addresses to you. See [Invoices](https://www.evtivity.com/docs/portal/invoices).

1. Tap **Personal Info**.
2. In **Billing Address**, enter **Name on Invoice**, **Street**, **City**, **State or Region**, **Postal Code**, and **Country**. Leave **Name on Invoice** empty to use your first and last name.
3. Tap **Save** in the section.

When your fleet invoices your sessions to you and you have no billing address yet, the section shows "Your fleet invoices your sessions to you. Add your billing address so it appears on your invoices." Without an address, your invoices show your name and email. The operator can also edit the address, and the mobile app shows the same one.

### E-Invoices

The **E-Invoices** section on the Personal Info page sends you each invoice also as an e-invoice: a PDF with the invoice data inside, which accounting software can read (ZUGFeRD / Factur-X).

1. Tap **Personal Info**.
2. In **E-Invoices**, check **Send me e-invoices**. The setting saves at once.

It applies to invoices issued from now on, your own invoices and the invoices your fleet addresses to you. Download the e-invoice with **Download E-Invoice** on the invoice page. Your invoice email does not change. The e-invoice needs your billing address with its country. See [Billing Address](#billing-address).

### Show prices

**Show prices** sets how the Portal shows charger prices and session costs:

- **Including tax (gross)** shows prices with tax added.
- **Excluding tax (net)** shows prices before tax.
- **Operator default** follows the operator's setting and names it, for example "Operator default (Including tax (gross))". New accounts start here.

You pay the same amount either way. The choice changes only how prices are shown. The same choice applies in the mobile app, because it is saved on your account.

While your operator has fleet management turned off, the Billing Address section is hidden.

## Security

The Security section lets you change your password and manage MFA, passkeys and security keys, and recovery codes.

### Change Password

1. Tap **Security**.
2. Enter your current password.
3. Enter your new password.
4. Tap **Change password**.

### Multi-Factor Authentication

The Security section shows your current MFA status, your passkeys and security keys, and how many recovery codes are left. See [Multi-Factor Authentication](https://www.evtivity.com/docs/portal/registration#multi-factor-authentication-mfa) for setup, recovery codes and disabling MFA, and [Passkeys and Security Keys](https://www.evtivity.com/docs/portal/registration#passkeys-and-security-keys) for passkeys.

## Notification Preferences

Choose which notifications you get on each channel.

![Notification preferences](https://www.evtivity.com/screenshots/portal/notification-preferences.png)

1. Tap **Notifications**.
2. Each group has a table: **Charging Sessions**, **Payments**, **Reservations**, **Invoices**, **Support Cases**, **RFID Cards**, **Maintenance**, **Station Watch**, **Prepaid Balance** and **Fleet Billing**. Each row is one notification, with one checkbox per channel.
3. Check or uncheck a notification for **Email** or **SMS**. The top row, **All Notifications**, turns every notification of a channel on or off. It shows a mixed state when only some are on.
4. Tap **Save** to apply changes.

The portal shows the channels your operator has set up. When the operator has set up none, a note says so. Push notifications are set in the mobile app.

A checkbox with a lock is **Required by your operator**. It stays checked, and the notification is always sent on that channel. Account and security messages, such as password resets and sign-in codes, are always sent and have no row. The operator decides which notifications exist and which are required. See [How It Decides](https://www.evtivity.com/docs/csms/notifications#how-it-decides).

Language, timezone, theme, mode, and distance unit live under **Personal Info**, not here.

While your operator has fleet management turned off, the notifications about fleet RFID cards, member invoices, fleet billing and the fleet credit limit are not listed and are not sent.

## Fleet Invitations

While you have open fleet invitations, tap **Fleet Invitations** to accept or decline them. See [Fleet Invitations](https://www.evtivity.com/docs/portal/fleet-invitations).

## Invoices

Tap **Invoices** to see your invoices and credit notes and download them as PDFs. See [Invoices](https://www.evtivity.com/docs/portal/invoices).

## Legal Information

Tap **Legal Information** to read the current legal documents of your charging provider and see your answer to each. See [Legal Documents](https://www.evtivity.com/docs/portal/legal-documents#legal-information).

## Your Data and Account

Tap **Your Data and Account** to download a copy of your data or delete your account. See [Your Data and Account](https://www.evtivity.com/docs/portal/your-data).

## Favorites

Save frequently used stations for quick access.

![Favorites page](https://www.evtivity.com/screenshots/portal/favorites.png)

### Add a Favorite

1. Navigate to a station detail page (via search or QR code).
2. Tap **Add to Favorites** above the Report Issue button.
3. A filled star icon appears next to the station ID.

### View Favorites

Tap the star icon in the Portal header (left of the notification bell) to open the Favorites page. The page lists your saved stations with EVSE counts.

### Remove a Favorite

On the Favorites page, tap the remove button on the station you want to unfavorite.

## Notification Bell

The bell icon in the Portal header shows your unread notification count. Tap it to open the notification drawer, which slides up from the bottom of the screen and displays your notification history. Opening the drawer marks all notifications as read.

The unread count refreshes every 60 seconds.

## Sign Out

At the bottom of the Account page, tap **Sign out** to log out of the Portal.

## Notes

- Each row on the Account page opens its own page. Tap the back arrow to return.
- Payment Methods and Support sections link to their respective full pages. Support shows only while the operator has Support turned on.
- Language changes take effect immediately across the entire Portal.
