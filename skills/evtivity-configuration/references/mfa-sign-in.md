Generated from https://www.evtivity.com/docs/configuration/mfa-sign-in. Do not edit.

# How MFA Sign-In Works

How the second factor is checked at sign-in, what happens when a method is off, and when an account locks.

This page explains what happens between the password and the session when an account uses MFA.

## MFA Verification

When a user with MFA enabled submits correct credentials, the server returns a short-lived `mfaPending` JWT (3 minutes) instead of a session. The client posts the code plus the pending JWT to `/v1/auth/mfa/verify` (operator) or `/v1/portal/auth/mfa/verify` (driver). On success the server issues the real session JWT and refresh cookies. The verify routes also take a recovery code (`recoveryCode`) instead of a code, and a passkey or security key goes through `/v1/auth/webauthn/options` and `/verify` (operators) or `/v1/portal/auth/webauthn/options` and `/verify` (drivers). A password change, a password reset or a sign-out between the two steps ends the pending JWT: the API returns 401 `MFA_TOKEN_EXPIRED`.

The email/SMS challenge row stores `(user_id | driver_id, code_hash, expires_at, used_at)`. Verification requires three conditions: the supplied code matches `code_hash` under a constant-time compare, the challenge has not expired or been used, and the challenge's owner matches the principal in the `mfaPending` JWT. The owner check stops an attacker who has victim A's password but no inbox access. Such an attacker cannot complete the login as A with an MFA code from a challenge that belongs to their own account.

A challenge is single-use: a successful verify stamps `used_at`, and subsequent attempts return `MFA_CODE_INVALID`. Per-challenge rate limiting caps failed attempts at five before returning `MFA_CHALLENGE_EXHAUSTED` and forcing the user to request a new code. A code confirms only what it was sent for: a sign-in code never confirms a security change, an email code never confirms SMS, and an SMS code confirms only the number it went to.

Each operator and driver account gets at most 5 email or SMS codes in 15 minutes for signing in (sign-in, resend, forced password change and SSO). Codes asked for from a signed-in session have their own 5 in 15 minutes, so they never use up the sign-in codes. These are the codes for factor proofs, replacing recovery codes, MFA setup and phone changes. SMS codes to one phone number are also capped at 3 an hour:

- A setup or phone change code to a number counts the codes every account sent to that number in the last hour.
- A sign-in, resend or proof code to the account's own confirmed number counts the sign-in and proof codes other accounts sent to that number in the last hour. The account's own codes and other accounts' setup and phone change codes do not count against it.

Over a cap, a setup, resend, proof, recovery code replacement or phone change request returns 429 `MFA_RESEND_LIMITED`. A sign-in over the account cap sends no new code, and the newest code of its method that is still valid works. A sign-in over the phone number cap sends no code.

## Switched-Off Methods

Switching a method off in Settings refuses new setups of it with 403 `MFA_METHOD_DISABLED`. It also applies at sign-in:

- An account that has another usable factor, such as recovery codes or a passkey, signs in with that factor. A code of the switched-off method returns 403 `MFA_METHOD_DISABLED`. The MFA step opens on the passkey prompt when the account has a passkey, passkeys are switched on, and the browser supports passkeys on a secure page (HTTPS or localhost). Otherwise, when the account has recovery codes left, it opens on the recovery code input. The input shows `Your administrator switched off <method>. Sign in with a recovery code.` When the account has a passkey but the page cannot use one, the MFA step shows a note that says why: passkeys need a secure page (HTTPS or localhost), or the browser does not support passkeys. With recovery codes left, the note sits above the recovery code input. An account whose other usable factor is only a passkey, with no recovery codes left, sees only that note and **Back to Sign In**. It signs in with its passkey from HTTPS or localhost in a browser that supports passkeys. A code of the switched-off method still returns 403 `MFA_METHOD_DISABLED`.
- An account whose only factor is the switched-off method proves it once more, then sets up an allowed method before the session starts. The mobile app cannot set up a method: a driver whose only factor is switched off gets 403 `MFA_ENROLLMENT_REQUIRED` there, and the app shows `Your sign-in method was turned off. Set up another one in the driver portal at <portal URL>, then sign in here again.`
- When no method can be set up at all, the account signs in after proving its factor.

## Sign-In Lockout

Repeated failed operator and driver sign-ins lock the account for a growing delay, on top of the per-IP rate limits. The first lock comes after 5 failures in a row and lasts 30 seconds. Each further failure doubles it, up to 15 minutes. A successful sign-in resets the count. While the account is locked, a password sign-in answers as for a wrong password.

For example, the fifth failure in a row locks the account for 30 seconds, the sixth for 60 seconds, the seventh for 2 minutes and the eighth for 4 minutes. From the tenth failure on, each lock lasts 15 minutes.

Wrong MFA codes and recovery codes after the password step follow the same rule with their own count. While locked, the API returns 429 `MFA_LOCKED`. A passkey at the MFA step neither counts toward the lock nor waits for it, since its signature cannot be guessed.

Wrong codes entered from a signed-in session to confirm a security change count separately, so a stolen session cannot lock the owner's sign-in with them. A wrong current password counts toward the password sign-in lock wherever it is entered.

## Next Steps

- [Confirm Security Changes](https://www.evtivity.com/docs/configuration/mfa-security-changes) for the proof an account gives before it changes its factors
- [Security Settings](https://www.evtivity.com/docs/csms/settings-security) to choose the methods and the operators who must use MFA
