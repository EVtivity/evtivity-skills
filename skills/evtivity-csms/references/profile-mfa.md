Generated from https://www.evtivity.com/docs/csms/profile-mfa. Do not edit.

# Set Up Two-Factor Authentication

Add a code method, a passkey or a security key to your account, and keep your recovery codes.

The **Two-Factor Authentication** tab shows whether your account uses a second factor and lets you add, change or remove one. The methods offered are the ones an admin switched on in Settings > Security > Two-Factor Authentication (see [two-factor settings](https://www.evtivity.com/docs/csms/settings-security#two-factor-authentication)).

## Before You Start

- Open your profile: click your name or email at the top right, then **Profile**.
- Have your current password, or a second factor you already use, at hand to confirm it is you.
- For a passkey or security key, open the CSMS over HTTPS or on localhost.

![Two-Factor Authentication tab of the profile](https://www.evtivity.com/screenshots/csms/profile-mfa.png)

## Set Up a Code Method

1. Open the **Two-Factor Authentication** tab.
2. Confirm it is you. Without a second factor, enter your current password. With a passkey, choose it under **Confirm With** and click **Verify with a Passkey**. An SSO account without a password clicks **Sign In Again with SSO** and comes back to the page.
3. Under **Select method**, pick **Email**, **Authenticator App** or **SMS**, and click **Set Up**.
4. For the authenticator app, scan the QR code. For email or SMS, check for the code.
5. Enter the 6-digit code and click **Verify**.

The first factor turns two-factor authentication on and shows your recovery codes once.

An account has one code method. To switch methods, turn two-factor authentication off and set up the new method.

## Passkeys and Security Keys

The **Passkeys and Security Keys** card lists your passkeys and security keys with their name, type, created date and last use. A passkey lives on your phone, computer or password manager. A security key is a physical FIDO2 key, such as a YubiKey. Passkeys work only over HTTPS or on localhost. Elsewhere the card says so and offers no option.

To add one:

1. Click **Add a Passkey or Security Key**.
2. Confirm it is you, as for a code method.
3. Click **Continue** and follow the browser prompt: use your fingerprint, face or screen lock, or insert and touch your security key.
4. Enter a name you recognize and click **Save**, or click **Keep This Name**.

A first passkey on an account without two-factor authentication turns two-factor authentication on, signs out your other sessions and shows your recovery codes once. You can register up to 20.

**Rename** changes the name. **Remove** asks you to confirm with a factor you have or a recovery code, never your password alone. Removing your only factor turns two-factor authentication off and deletes your recovery codes. When your organization requires two-factor authentication for your role, your only passkey cannot be removed: add another factor first.

When an admin turns on Passkey Sign-In, **Sign In with a Passkey** on the sign-in page signs you in with the passkey alone. At the verification step after your password, **Use a Passkey or Security Key** uses it as the second factor.

## Recovery Codes

Recovery codes sign you in when you lose your second factor. Each code works once.

![Recovery codes shown once on the profile](https://www.evtivity.com/screenshots/csms/profile-recovery-codes.png)

1. Copy the codes with **Copy Codes**, or save them as a text file with **Download Codes**.
2. Store them somewhere safe, then click **Done**. They are not shown again.

The card shows how many codes are left. **Regenerate Recovery Codes** replaces every code: confirm it is you with a code of your method or a passkey. When you have no codes, the card says so and offers to generate them. At the verification step after your password, **Use a Recovery Code** takes one.

## Turn Two-Factor Authentication Off

1. Click **Turn Off Two-Factor Authentication**.
2. Confirm it is you with a factor you have or a recovery code. Your password alone is not enough.
3. Confirm.

Turning two-factor authentication off also removes your passkeys and recovery codes and signs out your other sessions. When your organization requires two-factor authentication for your role, the tab says so and two-factor authentication cannot be turned off. To change your method then, ask an admin to reset your two-factor authentication.

## Next Steps

- [Profile](https://www.evtivity.com/docs/csms/profile)
- [Security Settings](https://www.evtivity.com/docs/csms/settings-security)
- [How Two-Factor Sign-In Works](https://www.evtivity.com/docs/configuration/mfa-sign-in)
