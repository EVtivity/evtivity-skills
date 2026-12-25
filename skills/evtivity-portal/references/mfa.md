Generated from https://www.evtivity.com/docs/portal/mfa. Do not edit.

# Two-Factor Authentication and Passkeys

Protect your account with a second sign-in step, a passkey or a security key, and keep your recovery codes.

On this page you add a second step to your sign-in, or a passkey, so a stolen password alone does not open your account.

## Before You Start

- You are signed in to the Portal. See [Sign In](https://www.evtivity.com/docs/portal/sign-in).
- Have your password ready, or your second factor if you already use one. Every change asks for it.

## Two-Factor Authentication

Two-factor authentication (MFA) adds a second step to your sign-in. You can use one code method (email, authenticator app or SMS) plus passkeys and security keys. The operator controls which methods are enabled system-wide.

Set it up and manage it in **Account** > **Security**, under **Two-Factor Authentication**.

![Account Security page](https://www.evtivity.com/screenshots/portal/account-security.png)

Every change asks you to confirm it is you first:

- Without a second factor, enter your current password.
- With a second factor, use it: a code of your method, sent when the field opens, or one of your passkeys.

A wrong code keeps the setup open: enter it again. The page can ask you once more to confirm that it is you.

### Email Codes

1. Go to **Account** and tap **Security**.
2. Confirm it is you.
3. Under **Select method**, select **Email** and tap **Set Up**.
4. A 6-digit code is sent to the shortened email address the page names.
5. Enter the code and tap **Verify**.

When no code arrives, tap **Resend Code**. On your next sign-in, a code is sent by email after your password.

### Authenticator App (TOTP)

1. Go to **Account** and tap **Security**.
2. Confirm it is you.
3. Under **Select method**, select **Authenticator App** and tap **Set Up**.
4. Scan the QR code with an authenticator app (Google Authenticator, Authy, or similar).
5. Enter the 6-digit code from the app and tap **Verify**.

On your next sign-in, enter the current code from the app.

### SMS Codes

1. Go to **Account** and tap **Security**.
2. Confirm it is you.
3. Under **Select method**, select **SMS** and tap **Set Up**.
4. A 6-digit code is sent to the shortened phone number the page names.
5. Enter the code and tap **Verify**.

On your next sign-in, a code is sent by SMS after your password.

**SMS** is offered only when your profile has a phone number. While SMS codes are on, you cannot remove the phone number from your profile. Turn off two-factor authentication first.

### Recovery Codes

Turning two-factor authentication on shows ten recovery codes once. Each code signs you in once when you lose your second factor.

1. Tap **Copy Codes**, or save them as a text file with **Download Codes**.
2. Store them somewhere safe, then tap **Done**. They are not shown again.

On the verification step after your password, tap **Use a Recovery Code** to use one. **Account** > **Security** shows how many codes are left. **Regenerate Recovery Codes** replaces every code after you confirm with a code of your method or a passkey.

### Turn Off Two-Factor Authentication

1. Go to **Account** and tap **Security**.
2. Tap **Turn Off Two-Factor Authentication**.
3. Confirm it is you with a factor you have or a recovery code. Your password alone is not enough.

Turning it off also removes your passkeys and recovery codes and signs you out on your other devices.

When the operator requires two-factor authentication for drivers, the portal asks you to set it up right after you enter your password. You are signed in once the setup is done. You cannot turn it off while it is required. The mobile app cannot do this setup: it tells you to finish in the portal.

After 5 wrong passwords or codes in a row, sign-in is locked for 30 seconds. Each further wrong try doubles the wait, up to 15 minutes.

When the operator switches off the method you use, the sign-in says "Signing in with ... was switched off." Sign in with a recovery code, then set up another method. Without a recovery code, contact support to have your two-factor sign-in reset.

To switch methods (for example from SMS to authenticator app), turn off two-factor authentication first and then set up the new method. Setting up a method while one is on is refused with `MFA_ALREADY_ENABLED`.

## Passkeys and Security Keys

A passkey (on your phone, computer or password manager) or a FIDO2 security key, such as a YubiKey, can be your second factor. It can also be your whole sign-in when the operator allows passkey sign-in. Passkeys appear only when your browser supports them on a secure page (HTTPS).

- **Add a passkey**: in **Account** > **Security**, tap **Add a Passkey or Security Key**, confirm it is you, tap **Continue**, then follow your browser's prompt and give the passkey a name. The first passkey turns two-factor authentication on, signs you out on your other devices and shows your recovery codes once.
- **Sign in with a passkey**: on the sign-in page, tap **Sign In with a Passkey**, or pick a passkey from the email field's suggestions.
- **Second factor**: after your password, tap **Use a Passkey or Security Key** on the verification step.
- **Rename or remove**: in **Account** > **Security**. Removing a passkey asks you to confirm with a factor you have or a recovery code, never your password alone, and signs you out on your other devices. Removing your last factor turns two-factor authentication off and deletes your recovery codes. While the operator requires two-factor authentication, your only passkey cannot be removed.

The mobile app does not support passkeys. It takes a code of your method or a recovery code. If a passkey is your only factor, set up an authenticator app, email or SMS codes in the portal to use the app.

## Notes

- Verification codes expire after 5 minutes.
- Authenticator app codes change every 30 seconds.
- The operator can enable or disable each method from the CSMS Settings page.
- A code goes only to the channel of your method: an email code by email, an SMS code by SMS.
- You get a security notice by email for every change to your sign-in methods, a recovery code used and a phone number change. When you sign in with SMS codes, you also get it by text message.

## Next Steps

- [Sign In](https://www.evtivity.com/docs/portal/sign-in): sign in or set a new password.
- [Personal Info](https://www.evtivity.com/docs/portal/personal-info): change your profile, your billing address and how prices show.
- [Your Data and Account](https://www.evtivity.com/docs/portal/your-data): download your data or delete your account.
