Generated from https://www.evtivity.com/docs/portal/your-data. Do not edit.

# Your Data and Account

Download a copy of your data and delete your driver account in the portal.

On this page you download a copy of your data or delete your account.

## Before You Start

- You are signed in to the Portal. See [Sign In](https://www.evtivity.com/docs/portal/sign-in).
- To delete your account, have your password ready, or your second factor if you use one.

## Overview

Open **Account** > **Your Data and Account**. The page has two actions: **Download My Data** and **Delete Account**. Both also show on the [Review the Legal Documents](https://www.evtivity.com/docs/portal/legal-documents#review-the-legal-documents) step, so you can use them without accepting the legal documents.

![Your Data and Account page](https://www.evtivity.com/screenshots/portal/account-data.png)

## Download My Data

Tap **Download My Data**. The portal saves a JSON file named `driver-data-<date>.json`. It holds:

- Your account: name, email, phone, language and other profile settings. It never holds your password or two-factor secrets.
- Your vehicles.
- Your RFID cards. Each card value is masked to its last 4 characters.
- Your charging sessions, with the station and site.
- Your invoices and credit notes.
- Your saved payment methods: the provider, card brand and last four digits.
- Your notification preferences.
- Your answers to the legal documents.
- Your support cases and their messages.

Each list holds the newest entries, up to 10,000 sessions, 10,000 invoices, 1,000 support cases and 20,000 support messages, with at most 8 MiB of support message text. The file marks a list that was cut at its limit.

You can download your data 3 times in 10 minutes. A web client that downloads the file with the portal sign-in cookie must send a POST request, because a GET request with the cookie is refused.

Every download sends you a security notice by email with the time, and also by text message while you sign in with text message codes.

## Delete Account

Deleting your account removes your personal data. It cannot be undone. Download your data first if you want a copy.

1. Tap **Delete Account**.
2. Read **Delete Your Account?**. It lists what is removed and what is kept. When your RFID cards hold prepaid credit, the dialog warns: "Your RFID cards hold ... of prepaid credit. It is lost when you delete your account and is not refunded."
3. Under **Confirm With**, pick how you confirm that it is you, and enter the password or code. See [Confirm It Is You](#confirm-it-is-you).
4. Tap **Delete My Account**.

The portal signs you out, shows "Your account was deleted." and opens the sign-in page. A confirmation goes to the email address your account had.

### Confirm It Is You

The dialog offers the proofs your account has:

- With a second factor: **Authenticator App**, **Email Code**, **Text Message Code**, **Passkey or Security Key**, or **Recovery Code**. Your password alone is not enough.
- Without a second factor: **Password**.

An email or text message code is sent as soon as you pick it. Tap **Send a New Code** for another one. Wrong proofs count toward the sign-in lockout. You can try to delete the account 5 times a minute.

### When Deletion Is Refused

The dialog shows "Your account cannot be deleted right now:" with the reason:

- "A charging session is in progress. Stop it first."
- "A payment is still open. Try again once it is settled."
- "You have an unpaid invoice. Pay it first."
- "Some charges are not settled yet. Contact support to settle them." This covers three cases: sessions billed to your fleet membership that are not invoiced yet, a payment that failed, and a session whose final payment could not be taken.

The reasons are checked before your proof is used, so a one-time code is not used up by a refused deletion.

### What Is Removed and What Is Kept

Removed:

- Your name, email address, phone number and billing address.
- Your password, two-factor methods, passkeys and recovery codes.
- Your vehicles, saved payment methods, avatar and notification preferences.
- The text and recipient of the notices sent to you, and your name and email address in notices to others.
- Your email address in fleet invitations.

Your RFID cards stop working, and you are signed out on every device, the mobile app included. Your open reservations are cancelled without a fee. Prepaid credit on your RFID cards is lost and is not refunded.

Kept without your personal data, as the law requires: your charging sessions, invoices, credit notes and payment records. Your answers to the legal documents are kept as evidence, without the IP address and browser.

## Next Steps

- [Legal Documents](https://www.evtivity.com/docs/portal/legal-documents)
- [Account Settings](https://www.evtivity.com/docs/portal/account)
