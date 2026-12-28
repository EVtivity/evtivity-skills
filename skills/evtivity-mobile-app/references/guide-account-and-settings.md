Generated from https://www.evtivity.com/docs/mobile-app/guide/account-and-settings. Do not edit.

# Account and Settings

Manage your profile, security, notification channels, language, units, legal information, and your data.

## Overview

The Account tab holds your profile, security, payment methods, RFID cards, vehicles, favorites, support, legal documents, your data, and app information. It shows your avatar, name, email, and the date you joined.

![Account tab with a row for each setting and Sign Out](https://www.evtivity.com/screenshots/mobile/account.png)

## Avatar

Your avatar shows at the top of the Account hub. Without one, your initials show. Tap it to open the **Avatar** screen. You have one avatar at a time, and the driver portal and the operator see the same one.

- **Create** - pick the hair or headwear, glasses, eyebrows, eyes, mouth, facial hair, clothes, colors, background and direction, or tap **Random**. Hair or headwear, glasses and facial hair start with an option for none (**No Hair or Headwear**, **No Glasses**, **No Facial Hair**). Tap **Save** to keep it.
- **Upload** - tap **Choose Image** and pick a photo from your library. Crop it to a square in the picker. The image must be a JPEG, PNG or WebP smaller than 1 MB. It is saved as soon as it uploads, scaled to at most 512 x 512 pixels. **Upload** shows only when the operator has set up file storage.
- **Remove Avatar** - deletes an uploaded image and shows your initials again.

An operator with the permission can also set or remove your avatar in the CSMS.

## Personal Info

![Personal info screen](https://www.evtivity.com/screenshots/mobile/personal.png)

Tap **Personal Info** to edit your first and last name and your phone number. You cannot change your email here. With two-factor authentication on, the app tells you to change the phone number in the driver portal, where you confirm the change. A phone number without a country code takes the code of the operator's country. Set your preferences below:

| Setting | What it does |
|---|---|
| **Language** | The app changes its language when you save. |
| **Theme** | **Default**, **Soft** or **High Contrast**, with a description of the selected one. See [Themes](https://www.evtivity.com/docs/csms/profile-appearance#themes). The app follows the light or dark setting of your phone. |
| **Distance unit** | Miles or kilometers. Search, Nearby and the estimated range use this unit, in the driver portal too. |
| **Timezone** | Used for session and statement times. |
| **Show prices** | **Including tax (gross)**, **Excluding tax (net)**, or the operator default. It shows charger prices and session costs with or without tax. You pay the same amount either way. The choice is saved on your account, so the driver portal uses it too. |

Save your changes. Only edited fields are saved.

## Home Screen

Tap **Home Screen** to choose the 2 to 4 shortcuts the home screen shows. Touch and hold a shortcut to reorder. The driver portal has its own setting.

## Invoices and Billing Address

Tap **Invoices** to see your invoices and credit notes and share their PDFs. When your fleet invoices you for your sessions, add your billing address so it prints on your invoices. See [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments#invoices).

While your operator has fleet management turned off, the Billing Address row is hidden and member invoices name no fleet.

## Security

![Security screen with the password change and two-factor authentication](https://www.evtivity.com/screenshots/mobile/security.png)

Tap **Security** to protect your account. Here you can:

- Change your password. The new password must differ from the current one.
- Set up two-factor authentication with an authenticator app, email or SMS, and save your recovery codes. This needs your password. When no code arrives, tap **Resend Verification Code**. The app says where it went. To turn it off, use the driver portal, because the app cannot send the code.
- Turn on **Lock the App**, so the app opens only with your face, fingerprint or the screen lock of your phone. See [Lock the App](https://www.evtivity.com/docs/mobile-app/guide/getting-started#lock-the-app).

## Notifications

![Notifications screen with an Email and a Push switch per notification](https://www.evtivity.com/screenshots/mobile/notification-preferences.png)

Tap **Notifications** to choose which notifications you get on each channel: **Email**, **SMS** and **Push**. They are listed in groups, with one switch per notification and channel. The top row, **All Notifications**, turns every notification of a channel on or off.

The app shows email and SMS only when the operator has set them up. A row with a lock is **Required by your operator** and is always sent on that channel. Account and security messages, such as password resets and verification codes, are always sent. See [How It Decides](https://www.evtivity.com/docs/csms/notifications-driver-choice#how-it-decides).

These choices control delivery. The bell in the header always keeps a copy in the app. See [Support](https://www.evtivity.com/docs/mobile-app/guide/support) for the notification inbox.

While your operator has fleet management turned off, the notifications about fleet RFID cards, member invoices, fleet billing and the fleet credit limit are not listed and are not sent.

## Legal Information

![Legal Information screen](https://www.evtivity.com/screenshots/mobile/legal-information.png)

Tap **Legal Information** to read the legal documents of your operator at any time, in the operator's order. Each document shows its current version and date, your answer (for example "You accepted version 2 on 2026-12-05", or **Not answered**), and **Read the full text**. Tap **Hide the full text** to close it again. A document without text in your language shows the English text.

## Your Data and Account

![Your Data and Account screen](https://www.evtivity.com/screenshots/mobile/account-data.png)

Tap **Your Data and Account** to download your data or delete your account. Both also show on the **Review the Legal Documents** screen, so you can use them without accepting.

- **Download My Data** - saves a copy of your data as a JSON file and opens the share sheet, so you can save or send it. The app deletes the file from your phone when the share sheet closes. It holds the same data as the portal download, with RFID card values masked to their last 4 characters. You can download it 3 times in 10 minutes. Every download sends you a security notice by email. See [Download My Data](https://www.evtivity.com/docs/portal/your-data#download-my-data).
- **Delete Account** - deletes your account and your personal data. It cannot be undone. Under **Confirm With**, confirm with **Authenticator App**, **Email Code**, **Text Message Code**, **Recovery Code**, or **Password**, then tap **Delete My Account**. While your account has a second factor, your password alone is not enough. The app cannot confirm an account that uses only a passkey. It then shows "Your account is confirmed with a passkey, which this app cannot use. Delete your account in the driver portal." The app signs you out and shows **Account Deleted**.

A charging session in progress, an open payment, an unpaid invoice or charges that are not settled yet stop the deletion, and the app says which one. When your RFID cards hold prepaid credit, the dialog warns that it is lost and not refunded. Open reservations are cancelled without a fee. See [Delete Account](https://www.evtivity.com/docs/portal/your-data#delete-account) for what is removed and what is kept.

## About

![About screen with the app and CSMS versions and the operator contact](https://www.evtivity.com/screenshots/mobile/about.png)

Tap **About** for the app and CSMS version numbers, the Terms of Service and Privacy Policy links, and your operator contact details: address, email, and phone.

## Sign Out

Tap **Sign Out** at the bottom of the Account tab to sign out of the app. You need your email and password, plus a verification code or recovery code when two-factor authentication is on, to sign back in.

## Next Steps

- [Getting Started](https://www.evtivity.com/docs/mobile-app/guide/getting-started): create an account and sign in.
- [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments): save a credit card and see your invoices.
- [Support](https://www.evtivity.com/docs/mobile-app/guide/support): chat with the operator.
