Generated from https://www.evtivity.com/docs/configuration/mfa-security-changes. Do not edit.

# Confirm Security Changes

Which proof an account needs before it changes how it signs in, and how SSO accounts give it.

This page explains the proof an account gives before it changes its sign-in methods, phone number or API keys.

## Confirming Security Changes

A signed-in session alone cannot change how an account signs in. Each change asks for a fresh proof first.

Adding a passkey, setting up a code method, regenerating recovery codes, changing the phone number and creating an API key need:

- A factor the account holds: a code of its method, sent when the proof field opens, or one of its passkeys.
- The current password, when the account has no factor.
- A new SSO sign-in, for an SSO account without a password or factor. It counts for 10 minutes after the SSO sign-in.

An account can have none of these, such as an SSO account after SSO was turned off. It cannot add a factor or create an API key until an admin resets its password.

Removing a passkey and turning two-factor authentication off need a factor the account holds or one of its recovery codes. The password alone never removes a factor. Removing a passkey or turning two-factor authentication off signs out the account's other sessions.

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

## Next Steps

- [How Two-Factor Sign-In Works](https://www.evtivity.com/docs/configuration/mfa-sign-in) for how the factors are checked at sign-in
- [Users](https://www.evtivity.com/docs/csms/users) to reset the two-factor authentication or password of an operator
