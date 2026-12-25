Generated from https://www.evtivity.com/docs/configuration/multi-factor-authentication. Do not edit.

# Two-Factor Authentication

Set up codes, passkeys and recovery codes, and require two-factor authentication for operators and drivers.

Operators and drivers can protect their sign-in with a second factor:

| Method | Description |
|---|---|
| Email | One-time code sent to the account's email address |
| TOTP | Time-based one-time password from an authenticator app |
| SMS | One-time code sent by text message through Twilio |
| Passkey or security key | A passkey on a phone, computer or password manager, or a FIDO2 security key such as a YubiKey |
| Recovery code | One of ten single-use codes, for when the other factor is lost |

An account has one code method (email, TOTP or SMS) and up to 20 passkeys and security keys. An admin switches each method on or off for everyone in Settings > Security > Two-Factor Authentication (see [two-factor settings](https://www.evtivity.com/docs/csms/settings-security#two-factor-authentication)). Operators set up their factors on their [Profile](https://www.evtivity.com/docs/csms/profile-mfa), drivers in the portal under [Account > Security](https://www.evtivity.com/docs/portal/mfa).

![Two-Factor Authentication tab of the security settings with the methods an admin switches on or off](https://www.evtivity.com/screenshots/csms/settings-security-mfa.png)

## Required Two-Factor Authentication

An admin can require two-factor authentication for operators in Settings > Security > Two-Factor Authentication > **Require Two-Factor Authentication**: **Off**, **All Operators**, or **Selected Roles** (the roles under **Roles That Must Use Two-Factor Authentication**). **Require Two-Factor Authentication for Drivers** does the same for every driver. Both settings are off by default, so no one has to use two-factor authentication unless an admin turns one on.

- A covered account without two-factor authentication gets no session after the password step. The CSMS or the portal opens **Set Up Two-Factor Authentication**, and the account is signed in once the setup is confirmed. SSO users, including users that SSO creates on their first sign-in, set up two-factor authentication the same way.
- A covered account that is already signed in without two-factor authentication keeps its session until its access token expires. That is the sign-in check interval in [Session Management](https://www.evtivity.com/docs/configuration/passwords-and-sessions#session-management): 60 minutes by default, set separately for operators and drivers. At that renewal the session ends, and the account sets up two-factor authentication when it signs in again. API keys keep working.
- A covered account cannot turn two-factor authentication off or remove its last passkey (409 `MFA_REQUIRED_BY_POLICY`). An admin can still reset its two-factor authentication. The account then sets up two-factor authentication again at its next sign-in.
- Requiring two-factor authentication needs email codes or the authenticator app switched on. Sometimes no method can be set up for an account, for example SMS only and no phone number. The sign-in then fails with 403 `MFA_SETUP_UNAVAILABLE` and never starts a session without two-factor authentication.
- When the two-factor settings cannot be read, every required two-factor check fails closed: an account without two-factor authentication cannot sign in or renew its session, and no one can turn two-factor authentication off or remove the last passkey (503 `MFA_POLICY_UNAVAILABLE`). Accounts with two-factor authentication sign in as usual.

The mobile app signs in with a code of the driver's method or a recovery code. It cannot use a passkey, and it cannot set up two-factor authentication during sign-in. A driver who must set it up first is sent to the portal (403 `MFA_ENROLLMENT_REQUIRED`).

## In This Section

- [How Two-Factor Sign-In Works](https://www.evtivity.com/docs/configuration/mfa-sign-in): How the second factor is checked at sign-in, and when an account locks.
- [When a Two-Factor Method Is Off](https://www.evtivity.com/docs/configuration/mfa-method-off): What happens to the accounts that use a method you switch off.
- [Passkeys and Security Keys](https://www.evtivity.com/docs/configuration/passkeys): How passkeys and security keys work for operators and drivers, and which domain they belong to.
- [Confirm Security Changes](https://www.evtivity.com/docs/configuration/mfa-security-changes): Which proof an account needs before it changes how it signs in, and how SSO accounts give it.

## Recovery Codes

Turning two-factor authentication on, with a code method or a first passkey, creates ten recovery codes. Each signs in once in place of the second factor.

- The codes show only once. Copy them or download them as a text file, and store them somewhere safe. The server keeps only their hashes.
- At the verification step, choose **Use a Recovery Code**. The reply says how many codes are left. An account that has no other factor left then sets up a method before it is signed in.
- Regenerating the codes replaces all of them. It needs a code of the account's method or a passkey.
- Turning two-factor authentication off and an admin's two-factor reset delete the codes.
- An account that turned two-factor authentication on before recovery codes existed has none until it generates them on its Profile or Account > Security page.

## TOTP Configuration

- Algorithm: SHA1
- Digits: 6
- Period: 30 seconds
- Window tolerance: 1 step (±30s)
- Each code is accepted once
- QR code generated server-side for authenticator app setup
- Secret stored encrypted at rest (`totp_secret_enc`) and decrypted only at verification time

## Next Steps

- [Security Settings](https://www.evtivity.com/docs/csms/settings-security) to switch methods on or off and to require two-factor authentication
- [Profile](https://www.evtivity.com/docs/csms/profile) to set up your own second factor
- [Registration and Authentication](https://www.evtivity.com/docs/portal/registration) for what drivers see when they set up two-factor authentication
