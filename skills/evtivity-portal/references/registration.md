Generated from https://www.evtivity.com/docs/portal/registration. Do not edit.

# Registration and Authentication

Create a driver account, verify your email, log in, reset your password, and set up two-factor authentication.

On this page you create your driver account and confirm your email address. You need the account to charge while signed in, and for your session history and payment methods.

## Before You Start

- You have an email address you can open. The verification link goes there.
- Your charging provider allows self-registration. Otherwise you need its [invitation](#accept-an-invitation).

## Create an Account

1. Open the Portal and tap **Create One** on the login screen. The link shows only while your charging provider allows self-registration.
2. Fill in the registration form:
   - **First name** and **Last name**
   - **Email** (used for login and notifications). When the address looks mistyped, the form asks, for example, "Did you mean anna@gmail.com?" You can keep what you entered
   - **Password**. By default it needs at least 12 characters, an uppercase letter, a lowercase letter, and a number. Your charging provider can change these rules. The form lists the rules in effect under the field and checks them as you type.
   - **Phone (optional)** (used for SMS notifications and sign-in codes)
   - **Avatar (optional)**: tap **Edit Avatar** to create a generated avatar. Uploading a photo is possible after you sign in, from [Account > Personal Info](https://www.evtivity.com/docs/portal/personal-info#avatar).
3. Check the legal document boxes: one box for each document your charging provider asks you to answer, in the provider's order. A document you must accept reads "I accept the ...", for example "I accept the **Terms of Service**". A document you must acknowledge reads "I have read the ...", for example "I have read the **Privacy Policy**". The document names open the documents in a new tab. Without such documents, no box shows. See [Legal Documents](https://www.evtivity.com/docs/portal/legal-documents).
4. Tap **Create Account**.

![Registration form with the password rules and the legal document boxes](https://www.evtivity.com/screenshots/portal/register.png)

The portal then asks you to check your inbox. Open the verification link, then sign in. If the email address already has an account, the portal shows the same message. The email then tells you that someone tried to register with your address, with links to sign in and to reset your password. Nothing on the existing account changes.

A phone number without a country code takes the code of the operator's country. The field shows the number with its country code once you leave it, for example +49 30 1234567. An invalid number is named under the field before anything is sent. A phone number can be used for at most three new accounts in 24 hours.

The operator can turn off **Allow Driver Sign-Up** in Settings > Integrations & Features > Driver Sign-Up (`portal.registrationEnabled`). The login screen then shows no **Create One** link, and opening `/register` takes you to the login screen. The API refuses a registration with `PORTAL_REGISTRATION_DISABLED`. The mobile app behaves the same. In that case, the operator creates your account and sends you an invitation. See [Accept an Invitation](#accept-an-invitation).

## Accept an Invitation

If your charging provider created your driver account, you receive an email invitation instead of signing up.

1. Open the invitation email and click the **Set Your Password** link.
2. Enter a password that meets the rules listed under the field (by default at least 12 characters, with an uppercase letter, a lowercase letter, and a number) and confirm it.
3. Tap **Set Password**, then sign in with your email and new password.

![Accept an invitation](https://www.evtivity.com/screenshots/portal/activate.png)

Your existing charging sessions, RFID cards, payment methods, and invoices are already on the account. The link works once and expires after 7 days. If it has expired or was already used, ask your charging provider to send a new invitation. Setting the password also confirms your email address.

## Verify Your Email

After registration, the system sends a verification email to the address you provided.

1. Open the verification email from your charging provider. The link is valid for 24 hours.
2. Click the verification link.
3. The page shows "Email verified. Redirecting...", then opens the Portal home page, or the sign-in page when you are signed out.

You cannot start authenticated charging sessions until your email is verified. You can sign out from this screen.

When you sign in before you verify and owe an answer to a legal document, the portal first shows **Review the Legal Documents**, then **Verify Your Email**. See [Review the Legal Documents](https://www.evtivity.com/docs/portal/legal-documents#review-the-legal-documents).

The verification link is sent by email only, never by SMS.

If the email does not arrive, tap **Resend verification email** on the **Verify Your Email** screen. Each request sends a new link and replaces the previous one. You can request one email a minute and five emails in 24 hours, the first one included. Over the limit, the screen explains the limit and keeps the button disabled until you can request again.

### Correct a Mistyped Email Address

1. Sign in with the address and password you registered with. The **Verify Your Email** screen shows.
2. Tap **Wrong email address? Correct it**.
3. Enter the right address and your password.
4. Tap **Send Link**.
5. Open the email sent to the new address and click the link.

The new address replaces the old one when you open the link. Until then, you sign in with the old address. Links sent to the old address stop working. When the operator entered your address, you cannot change it here: ask the operator.

![Verify Your Email screen](https://www.evtivity.com/screenshots/portal/verify-email.png)

## Next Steps

- [Sign In](https://www.evtivity.com/docs/portal/sign-in): sign in or set a new password.
- [Payment Methods](https://www.evtivity.com/docs/portal/payment-methods): save a credit card.
- [Start a Charging Session](https://www.evtivity.com/docs/portal/charging): start a charging session.
