Generated from https://www.evtivity.com/docs/configuration/multi-factor-authentication. Do not edit.

# Multi-Factor Authentication

Set up codes, passkeys and recovery codes, and require MFA for operators and drivers.

Operators and drivers can protect their sign-in with a second factor:

| Method | Description |
|---|---|
| Email | One-time code sent to the account's email address |
| TOTP | Time-based one-time password from an authenticator app |
| SMS | One-time code sent by text message through Twilio |
| Passkey or security key | A passkey on a phone, computer or password manager, or a FIDO2 security key such as a YubiKey |
| Recovery code | One of ten single-use codes, for when the other factor is lost |

An account has one code method (email, TOTP or SMS) and up to 20 passkeys and security keys. An admin switches each method on or off for everyone in Settings > Security > MFA (see [MFA settings](https://www.evtivity.com/docs/csms/settings-security#mfa)). Operators set up their factors on their [Profile](https://www.evtivity.com/docs/csms/profile#two-factor-authentication), drivers in the portal under [Account > Security](https://www.evtivity.com/docs/portal/registration#multi-factor-authentication-mfa).

## MFA Verification

When a user with MFA enabled submits correct credentials, the server returns a short-lived `mfaPending` JWT (3 minutes) instead of a session. The client posts the code plus the pending JWT to `/v1/auth/mfa/verify` (operator) or `/v1/portal/auth/mfa/verify` (driver). On success the server issues the real session JWT and refresh cookies. The verify routes also take a recovery code (`recoveryCode`) instead of a code, and a passkey or security key goes through `/v1/auth/webauthn/options` and `/verify` (operators) or `/v1/portal/auth/webauthn/options` and `/verify` (drivers). A password change, a password reset or a sign-out between the two steps ends the pending JWT: the API returns 401 `MFA_TOKEN_EXPIRED`.

The email/SMS challenge row stores `(user_id | driver_id, code_hash, expires_at, used_at)`. Verification requires three conditions: the supplied code matches `code_hash` under a constant-time compare, the challenge has not expired or been used, and the challenge's owner matches the principal in the `mfaPending` JWT. The owner check blocks an attacker who has victim A's password but no inbox access from completing login as A by submitting an MFA code from a challenge that belongs to their own account.

A challenge is single-use: a successful verify stamps `used_at`, and subsequent attempts return `MFA_CODE_INVALID`. Per-challenge rate limiting caps failed attempts at five before returning `MFA_CHALLENGE_EXHAUSTED` and forcing the user to request a new code. A code confirms only what it was sent for: a sign-in code never confirms a security change, an email code never confirms SMS, and an SMS code confirms only the number it went to.

Each operator and driver account gets at most 5 email or SMS codes in 15 minutes for signing in (sign-in, resend, forced password change and SSO). Codes asked for from a signed-in session (factor proofs, replacing recovery codes, MFA setup and phone changes) have their own 5 in 15 minutes, so they never use up the sign-in codes. SMS codes to one phone number are also capped at 3 an hour:

- A setup or phone change code to a number counts the codes every account sent to that number in the last hour.
- A sign-in, resend or proof code to the account's own confirmed number counts the sign-in and proof codes other accounts sent to that number in the last hour. The account's own codes and other accounts' setup and phone change codes do not count against it.

Over a cap, a setup, resend, proof, recovery code replacement or phone change request returns 429 `MFA_RESEND_LIMITED`. A sign-in over the account cap sends no new code, and the newest code of its method that is still valid works. A sign-in over the phone number cap sends no code.

## Switched-Off Methods

Switching a method off in Settings refuses new setups of it with 403 `MFA_METHOD_DISABLED`. It also applies at sign-in:

- An account that has another usable factor, such as recovery codes or a passkey, signs in with that factor. A code of the switched-off method returns 403 `MFA_METHOD_DISABLED`. The MFA step opens on the passkey prompt when the account has a passkey, passkeys are switched on, and the browser supports passkeys on a secure page (HTTPS or localhost). Otherwise, when the account has recovery codes left, it opens on the recovery code input, which shows `Your administrator switched off <method>. Sign in with a recovery code.` When the account has a passkey but the page cannot use one, the MFA step shows a note that says why: passkeys need a secure page (HTTPS or localhost), or the browser does not support passkeys. With recovery codes left, the note sits above the recovery code input. An account whose other usable factor is only a passkey, with no recovery codes left, sees only that note and **Back to Sign In**, and signs in with its passkey from HTTPS or localhost in a browser that supports passkeys. A code of the switched-off method still returns 403 `MFA_METHOD_DISABLED`.
- An account whose only factor is the switched-off method proves it once more, then sets up an allowed method before the session starts. The mobile app cannot set up a method: a driver whose only factor is switched off gets 403 `MFA_ENROLLMENT_REQUIRED` there, and the app shows `Your sign-in method was turned off. Set up another one in the driver portal at <portal URL>, then sign in here again.`
- When no method can be set up at all, the account signs in after proving its factor.

## Sign-In Lockout

Repeated failed operator and driver sign-ins lock the account for a growing delay, on top of the per-IP rate limits. The first lock comes after 5 failures in a row and lasts 30 seconds. Each further failure doubles it, up to 15 minutes. A successful sign-in resets the count. While the account is locked, a password sign-in answers as for a wrong password.

Wrong MFA codes and recovery codes after the password step follow the same rule with their own count. While locked, the API returns 429 `MFA_LOCKED`. A passkey at the MFA step neither counts toward the lock nor waits for it, since its signature cannot be guessed.

Wrong codes entered from a signed-in session to confirm a security change count separately, so a stolen session cannot lock the owner's sign-in with them. A wrong current password counts toward the password sign-in lock wherever it is entered.

## Required MFA

An admin can require MFA for operators in Settings > Security > MFA > **Require MFA**: **Off**, **All Operators**, or **Selected Roles** (the roles under **Roles That Must Use MFA**). **Require MFA for Drivers** does the same for every driver. Both settings are off by default, so no one has to use MFA unless an admin turns one on.

- A covered account without MFA gets no session after the password step. The CSMS or the portal opens **Set Up Two-Factor Authentication**, and the account is signed in once the setup is confirmed. SSO users, including users that SSO creates on their first sign-in, set up MFA the same way.
- A covered account that is already signed in without MFA keeps its session until its access token expires. That is the sign-in check interval in [Session Management](https://www.evtivity.com/docs/configuration/authentication#session-management): 60 minutes by default, set separately for operators and drivers. At that renewal the session ends, and the account sets up MFA when it signs in again. API keys keep working.
- A covered account cannot turn MFA off or remove its last passkey (409 `MFA_REQUIRED_BY_POLICY`). An admin can still reset its MFA. The account then sets up MFA again at its next sign-in.
- Requiring MFA needs email codes or the authenticator app switched on. When no method can be set up for an account, for example SMS only and no phone number, the sign-in fails with 403 `MFA_SETUP_UNAVAILABLE` and never starts a session without MFA.
- When the MFA settings cannot be read, every required MFA check fails closed: an account without MFA cannot sign in or renew its session, and no one can turn MFA off or remove the last passkey (503 `MFA_POLICY_UNAVAILABLE`). Accounts with MFA sign in as usual.

The mobile app cannot set up MFA during sign-in or use a passkey or a recovery code, so a driver who must set up MFA, or whose only factors are a passkey or recovery codes, is told to finish in the portal (403 `MFA_ENROLLMENT_REQUIRED`).

## Recovery Codes

Turning MFA on, with a code method or a first passkey, creates ten recovery codes. Each signs in once in place of the second factor.

- The codes show only once. Copy them or download them as a text file, and store them somewhere safe. The server keeps only their hashes.
- At the verification step, choose **Use a Recovery Code**. The reply says how many codes are left.
- Regenerating the codes replaces all of them. It needs a code of the account's method or a passkey.
- Turning MFA off and an admin MFA reset delete the codes.
- An account that turned MFA on before recovery codes existed has none until it generates them on its Profile or Account > Security page.

## Passkeys and Security Keys

Operators add passkeys and FIDO2 security keys on their Profile, drivers in the portal under Account > Security. A security key is a physical key, such as a YubiKey, that you plug in or hold near the device and touch when the browser asks. Passkeys need HTTPS on a domain, or `localhost`. On other pages, and in a browser without passkey support, the apps offer no passkey option. Wherever an account depends on a passkey, they show a note that says why it cannot be used (the page is not secure, or the browser does not support passkeys) and what to do instead: in the verification step at sign-in, in MFA setup, in the step that confirms it's you before a security change, and on the passkey cards (Profile for operators, Account > Security for drivers). The **Sign In with a Passkey** button on the sign-in page stays hidden without a note, since the password form is there. The portal offers no passkey option while `PORTAL_URL` is an IP address.

- A passkey works as the second factor after the password. When an admin turns on **Passkey Sign-In**, a passkey also signs in on its own and counts as both factors. Passkey sign-in needs user verification, such as a fingerprint, face or PIN, so a security key without a PIN works as a second factor only.
- The first passkey of an account without MFA turns MFA on, signs out the account's other sessions and shows the recovery codes once.
- Any FIDO2 authenticator is accepted. The server keeps only the public key.

The relying party ID is the host of `CSMS_URL` for operators and the host of `PORTAL_URL` for drivers. `WEBAUTHN_RP_ID` sets one ID for both apps:

- It must be the CSMS host or a parent domain of it, otherwise the API does not start.
- The portal uses it only when it is also the portal host or a parent domain of it. Otherwise the portal uses its own host.
- A passkey is bound to its relying party ID. Changing `WEBAUTHN_RP_ID` later makes every registered passkey unusable.

For example, `example.com` serves `csms.example.com` and `portal.example.com`. With `csms.example.com`, operators use `csms.example.com` and drivers use `portal.example.com`. A driver passkey never signs in an operator, and an operator passkey never signs in a driver.

Never set `WEBAUTHN_RP_ID` to a parent domain with subdomains that serve user content or that third parties run, for example a domain whose subdomains host customer sites, file uploads or a vendor service. A page on any subdomain of the relying party ID can ask the browser for a passkey sign-in for that ID, so such a subdomain could phish passkey assertions. Use the CSMS host itself, or a parent domain whose every subdomain you control.

## Confirming Security Changes

A signed-in session alone cannot change how an account signs in. Each change asks for a fresh proof first.

Adding a passkey, setting up a code method, regenerating recovery codes, changing the phone number and creating an API key need:

- A factor the account holds: a code of its method, sent when the proof field opens, or one of its passkeys.
- The current password, when the account has no factor.
- A new SSO sign-in, for an SSO account without a password or factor. It counts for 10 minutes after the SSO sign-in.

An account with none of these, such as an SSO account after SSO was turned off, cannot add a factor or create an API key until an admin resets its password.

Removing a passkey and turning MFA off need a factor the account holds or one of its recovery codes. The password alone never removes a factor. Removing a passkey or turning MFA off signs out the account's other sessions.

A missing proof, or a proof of another kind, returns 400 `VALIDATION_ERROR` with the accepted kinds in `proofKinds`. Each proof works once.

## Phone Number Changes

SMS codes go to the account's phone, so a stolen session must not move them.

- An account with a factor confirms a phone number change first.
- An account that signs in with SMS codes also confirms the new number with a code sent to it, through **Send Code to New Number**. The number is saved only once confirmed.
- The mobile app cannot send the proof, so it tells drivers to change the number in the portal.
- Phone numbers are stored in international format (E.164). A number without a country code is read as a North American number, and a number that does not parse returns 400 `VALIDATION_ERROR`.

Operators and drivers cannot change their own email address. An admin changes an operator's email on the Users page and a driver's email on the driver page. The previous address gets a notice.

## SSO Accounts

An SSO account without a password and without a second factor confirms a security change by signing in again with SSO. This applies to adding a first sign-in method or passkey and to creating an API key. The confirmation lasts 10 minutes after the SSO sign-in.

An SSO sign-in must finish in the browser that started it. The CSMS sets a short-lived binding cookie when the sign-in starts and accepts the identity provider's reply only from the browser that holds it. Otherwise the sign-in page shows that the reply did not match a sign-in started in this browser, and no session starts.

- Over HTTPS the cookie is `__Host-csms_sso_binding`, which no other subdomain can set. With `COOKIE_DOMAIN` set, it is `csms_sso_binding` on that domain, so every subdomain of `COOKIE_DOMAIN` must be one you trust.
- Over plain HTTP, such as local development, Chrome sends the cookie back only within two minutes of the start of the sign-in. Firefox and Safari have no such limit. An identity provider sign-in in Chrome that takes longer must be started again.

## TOTP Configuration

- Algorithm: SHA1
- Digits: 6
- Period: 30 seconds
- Window tolerance: 1 step (±30s)
- Each code is accepted once
- QR code generated server-side for authenticator app setup
- Secret stored encrypted at rest (`totp_secret_enc`) and decrypted only at verification time
