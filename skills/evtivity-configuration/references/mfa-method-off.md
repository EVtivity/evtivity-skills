Generated from https://www.evtivity.com/docs/configuration/mfa-method-off. Do not edit.

# When a Two-Factor Method Is Off

What happens to the accounts that use a sign-in method you switch off, and how to help somebody who is locked out.

This page explains what happens when an administrator switches off a two-factor method that accounts still use.

## Before the Switch Applies

Switching a method off in **Settings** > **Security** > **Two-Factor Authentication** refuses new setups of it with 403 `MFA_METHOD_DISABLED`. When accounts have only that method, the save first shows how many operators and drivers that affects, and asks you to confirm. You cannot switch off the only method of your own account, so one administrator always keeps a way in.

Example: 3 operators and 120 drivers use only SMS codes. You turn **SMS Code** off, and the page names both numbers. After **Switch Off and Save**, signed-in users keep working. Each of the 123 sets up another method at the next sign-in.

## What Happens at Sign-In

- An account that has another usable factor, such as recovery codes or a passkey, signs in with that factor. A code of the switched-off method returns 403 `MFA_METHOD_DISABLED`. The two-factor step opens on the passkey prompt when the account has a passkey, passkeys are switched on, and the browser supports passkeys on a secure page (HTTPS or localhost). Otherwise, when the account has recovery codes left, it opens on the recovery code input. The input shows `Your administrator switched off <method>. Sign in with a recovery code. If you have none, ask an administrator to reset your two-factor sign-in.` When the account has a passkey but the page cannot use one, the two-factor step shows a note that says why: passkeys need a secure page (HTTPS or localhost), or the browser does not support passkeys. With recovery codes left, the note sits above the recovery code input. An account whose other usable factor is only a passkey, with no recovery codes left, sees only that note and **Back to Sign In**. It signs in with its passkey from HTTPS or localhost in a browser that supports passkeys. A code of the switched-off method still returns 403 `MFA_METHOD_DISABLED`.
- An account that signs in with a recovery code and has no other factor sets up an allowed method before the session starts.
- An account whose only factor is the switched-off method proves it once more, then sets up an allowed method before the session starts. The mobile app cannot set up a method: a driver whose only factor is switched off gets 403 `MFA_ENROLLMENT_REQUIRED` there, and the app shows "Your sign-in method was turned off. Set up another one in the driver portal, then sign in here again."
- When no method can be set up at all, the account signs in after proving its factor.

## Help Somebody Who Is Locked Out

When somebody can use neither the old method nor a recovery code, an administrator resets the two-factor sign-in. For an operator, use **Reset Two-Factor Sign-In** on the **Security** tab of the [user page](https://www.evtivity.com/docs/csms/user-security). For a driver, use it on the driver page.

## Next Steps

- [Security Settings](https://www.evtivity.com/docs/csms/settings-security#two-factor-authentication) to switch methods on or off
- [How Two-Factor Sign-In Works](https://www.evtivity.com/docs/configuration/mfa-sign-in)
