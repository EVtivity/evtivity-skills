Generated from https://www.evtivity.com/docs/configuration/passwords-and-sessions. Do not edit.

# Passwords and Sessions

What a password must contain, how long a session lasts and what ends it.

This page lists the password rules and session lifetimes of operators and drivers, and what ends a session.

## Password Policy

One password policy applies to operators and drivers. Admins set it in [Settings > Security > Passwords and Sessions](https://www.evtivity.com/docs/csms/settings-security#passwords-and-sessions). By default a password needs at least 12 characters, an uppercase letter, a lowercase letter and a number. A special character (a printable ASCII character that is not a letter, digit or space) can also be required. The minimum length ranges from 8 to 64, and a new password is at most 128 characters.

- The API checks the policy on every route that sets a new password. A password that misses a rule answers 400 `WEAK_PASSWORD`, and the `missing` list of the body names the rules it misses (`minLength`, `uppercase`, `lowercase`, `number`, `symbol`, `maxLength`). A password under 8 or over 128 characters answers 400 `VALIDATION_ERROR`.
- Sign-in never checks the policy, so a stricter policy locks nobody out. It applies the next time someone sets a password.
- `GET /v1/security/public` (no sign-in) returns the policy in effect as `passwordPolicy` (`minLength`, `requireUppercase`, `requireLowercase`, `requireNumber`, `requireSymbol`), so a client can list the rules.
- `PUT /v1/security/password-policy` sets the five policy fields, and `PUT /v1/security/sessions` sets the four session lifetimes below. Both take every field, need `settings.security:write` and access to all sites. `GET /v1/security/settings` (`settings.security:read`) returns the values in effect as `passwordPolicy` and `sessionLifetimes`.

## Session Management

- Access tokens are short-lived JWTs. Their lifetime is the sign-in check interval: 60 minutes by default, from 5 to 1440, set separately for operators (`operatorAccessMinutes`) and drivers (`driverAccessMinutes`). The access cookie lives as long as the token.
- Refresh tokens keep a session signed in without storing credentials. Their lifetime is the inactivity timeout: 30 days by default, from 1 to 90 for operators (`operatorRefreshDays`) and from 1 to 365 for drivers (`driverRefreshDays`). Each rotation starts a new lifetime, so a session ends after that long without use. The refresh cookie and the stored refresh token have the same lifetime.
- A lifetime change applies to tokens issued after it. A refresh issues both tokens with the current values, so an active session takes on the new lifetimes at its next renewal. A session no one uses keeps its old expiry.
- Token rotation: each refresh token is single-use. Using a refresh token issues a new access token and a new refresh token.
- Rotation is enforced atomically. Two concurrent refresh attempts with the same token race on `UPDATE refresh_tokens SET revoked_at = NOW() WHERE id = X AND revoked_at IS NULL RETURNING id`; only one caller's update returns a row. The loser receives `401 INVALID_REFRESH_TOKEN` rather than silently minting a parallel session.
- Signing out ends the operator session at once. A password change, an MFA change, a role or permission change, and deactivation end every session of the user at once.
- Deactivating or deleting an operator also revokes the user's API keys and emailed links. A password reset link works once.
- Operator accounts created through SSO have no password. They cannot sign in with a password, reset it, or change it. A password reset or invitation sent by an operator for such a user returns 409 `USER_SSO_MANAGED`.
- A replayed (already-revoked) refresh token is rejected on the SELECT (`WHERE revoked_at IS NULL`) and returns `401 INVALID_REFRESH_TOKEN`. The legitimate session, having rotated to a new token, continues until natural expiry.
- Logging out revokes the current refresh token immediately and clears the auth cookies. The portal and CSMS frontends both await the logout response before clearing local state so a tab-close race cannot leave the revocation un-applied.
