Generated from https://www.evtivity.com/docs/configuration/passwords-and-sessions. Do not edit.

# Passwords and Sessions

What a password must contain, how long a session lasts and what ends it.

This page lists the password rules and session lifetimes of operators and drivers, and what ends a session.

## Password Policy

One password policy applies to operators and drivers. Admins set it in [Settings > Security > Passwords and Sessions](https://www.evtivity.com/docs/csms/settings-security#passwords-and-sessions). By default a password needs at least 12 characters, an uppercase letter, a lowercase letter and a number. A special character (a printable ASCII character that is not a letter, digit or space) can also be required. The minimum length ranges from 8 to 64, and a new password is at most 128 characters.

- The API checks the policy on every route that sets a new password. A password that misses a rule answers 400 `WEAK_PASSWORD`, and the `missing` list of the body names the rules it misses (`minLength`, `uppercase`, `lowercase`, `number`, `symbol`, `maxLength`). A password under 8 or over 128 characters answers 400 `VALIDATION_ERROR`.
- Sign-in never checks the policy, so a stricter policy locks nobody out. It applies the next time someone sets a password.
- `GET /v1/security/public` (no sign-in) returns the policy in effect as `passwordPolicy` (`minLength`, `requireUppercase`, `requireLowercase`, `requireNumber`, `requireSymbol`), so a client can list the rules.
- `PUT /v1/security/password-policy` sets the five policy fields, and `PUT /v1/security/sessions` sets the four session lifetimes below. Both need `settings.security:write` and access to all sites. A field you leave out keeps its stored value, and an unknown field answers 400 `VALIDATION_ERROR`. The routes of two-factor authentication, single sign-on and reCAPTCHA follow the same rule. `GET /v1/security/settings` (`settings.security:read`) returns the values in effect as `passwordPolicy` and `sessionLifetimes`.

## Session Management

- Access tokens are short-lived JWTs. Their lifetime is the sign-in check interval: 60 minutes by default, from 5 to 1440, set separately for operators (`operatorAccessMinutes`) and drivers (`driverAccessMinutes`). The access cookie lives as long as the token.
- Refresh tokens keep a session signed in without storing credentials. Their lifetime is the inactivity timeout: 30 days by default, from 1 to 90 for operators (`operatorRefreshDays`) and from 1 to 365 for drivers (`driverRefreshDays`). Each rotation starts a new lifetime, so a session ends after that long without use. The refresh cookie and the stored refresh token have the same lifetime.
- A lifetime change applies to tokens issued after it. A refresh issues both tokens with the current values, so an active session takes on the new lifetimes at its next renewal. A session no one uses keeps its old expiry.
- Token rotation: using a refresh token issues a new access token and a new refresh token, and ends the old one. One sign-in has one valid refresh token at a time.
- Lost answers: when the answer of a renewal is lost, for example on a phone without signal, the client can renew again with the old token. This works as long as nobody used the new token. A driver has 24 hours for it, an operator the sign-in check interval plus 5 minutes. With the default interval of 60 minutes that is 65 minutes. Later that sign-in ends, and other devices stay signed in.
- Two tabs that renew within 30 seconds of each other are normal use. The one that comes too late gets `401 INVALID_REFRESH_TOKEN`, and nothing else happens.
- One account per browser: all tabs of a browser share one sign-in. When another person signs in in a second tab, the first tab loads again and shows the account signed in now. A change sent from an old tab is refused with 409 `SESSION_ACCOUNT_CHANGED`, so it never lands in the other account.
- Signing out ends the operator session at once. A password change, a two-factor change, a role or permission change, and deactivation end every session of the user at once.
- Deactivating or deleting an operator also revokes the user's API keys and emailed links. A password reset link works once.
- Operator accounts created through SSO have no password. They cannot sign in with a password, reset it, or change it. A password reset or invitation sent by an operator for such a user returns 409 `USER_SSO_MANAGED`.
- Stolen tokens: an old refresh token that is used after its successor means that two clients hold the same sign-in. The CSMS then ends every session of the account and writes the entry **Replaced sign-in token used again, all sign-ins ended** to the [audit log](https://www.evtivity.com/docs/csms/audit-logs). An old token of a sign-in that already ended is refused, and nothing else happens.
- Logging out ends every token of that sign-in immediately and clears the auth cookies. Other devices stay signed in. The portal and CSMS frontends both await the logout response before clearing local state so a tab-close race cannot leave the revocation un-applied.
