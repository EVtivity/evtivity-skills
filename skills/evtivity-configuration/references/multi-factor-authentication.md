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

An account has one code method (email, TOTP or SMS) and up to 20 passkeys and security keys. An admin switches each method on or off for everyone in Settings > Security > MFA (see [MFA settings](https://www.evtivity.com/docs/csms/settings-security#mfa)). Operators set up their factors on their [Profile](https://www.evtivity.com/docs/csms/profile-mfa), drivers in the portal under [Account > Security](https://www.evtivity.com/docs/portal/mfa#multi-factor-authentication-mfa).

![MFA tab of the security settings with the methods an admin switches on or off](https://www.evtivity.com/screenshots/csms/settings-security-mfa.png)

## Required MFA

An admin can require MFA for operators in Settings > Security > MFA > **Require MFA**: **Off**, **All Operators**, or **Selected Roles** (the roles under **Roles That Must Use MFA**). **Require MFA for Drivers** does the same for every driver. Both settings are off by default, so no one has to use MFA unless an admin turns one on.

- A covered account without MFA gets no session after the password step. The CSMS or the portal opens **Set Up Two-Factor Authentication**, and the account is signed in once the setup is confirmed. SSO users, including users that SSO creates on their first sign-in, set up MFA the same way.
- A covered account that is already signed in without MFA keeps its session until its access token expires. That is the sign-in check interval in [Session Management](https://www.evtivity.com/docs/configuration/passwords-and-sessions#session-management): 60 minutes by default, set separately for operators and drivers. At that renewal the session ends, and the account sets up MFA when it signs in again. API keys keep working.
- A covered account cannot turn MFA off or remove its last passkey (409 `MFA_REQUIRED_BY_POLICY`). An admin can still reset its MFA. The account then sets up MFA again at its next sign-in.
- Requiring MFA needs email codes or the authenticator app switched on. Sometimes no method can be set up for an account, for example SMS only and no phone number. The sign-in then fails with 403 `MFA_SETUP_UNAVAILABLE` and never starts a session without MFA.
- When the MFA settings cannot be read, every required MFA check fails closed: an account without MFA cannot sign in or renew its session, and no one can turn MFA off or remove the last passkey (503 `MFA_POLICY_UNAVAILABLE`). Accounts with MFA sign in as usual.

The mobile app cannot set up MFA during sign-in or use a passkey or a recovery code. It tells some drivers to finish in the portal (403 `MFA_ENROLLMENT_REQUIRED`): those who must set up MFA, and those whose only factors are a passkey or recovery codes.

## In This Section

- [How MFA Sign-In Works](https://www.evtivity.com/docs/configuration/mfa-sign-in): How the second factor is checked at sign-in, what happens when a method is off, and when an account locks.
- [Passkeys and Security Keys](https://www.evtivity.com/docs/configuration/passkeys): How passkeys and security keys work for operators and drivers, and which domain they belong to.
- [Confirm Security Changes](https://www.evtivity.com/docs/configuration/mfa-security-changes): Which proof an account needs before it changes how it signs in, and how SSO accounts give it.

## Recovery Codes

Turning MFA on, with a code method or a first passkey, creates ten recovery codes. Each signs in once in place of the second factor.

- The codes show only once. Copy them or download them as a text file, and store them somewhere safe. The server keeps only their hashes.
- At the verification step, choose **Use a Recovery Code**. The reply says how many codes are left.
- Regenerating the codes replaces all of them. It needs a code of the account's method or a passkey.
- Turning MFA off and an admin MFA reset delete the codes.
- An account that turned MFA on before recovery codes existed has none until it generates them on its Profile or Account > Security page.

## TOTP Configuration

- Algorithm: SHA1
- Digits: 6
- Period: 30 seconds
- Window tolerance: 1 step (±30s)
- Each code is accepted once
- QR code generated server-side for authenticator app setup
- Secret stored encrypted at rest (`totp_secret_enc`) and decrypted only at verification time

## Next Steps

- [Security Settings](https://www.evtivity.com/docs/csms/settings-security) to switch methods on or off and to require MFA
- [Profile](https://www.evtivity.com/docs/csms/profile) to set up your own second factor
- [Registration and Authentication](https://www.evtivity.com/docs/portal/registration) for what drivers see when they set up MFA
