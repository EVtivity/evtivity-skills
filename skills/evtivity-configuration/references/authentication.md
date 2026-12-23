Generated from https://www.evtivity.com/docs/configuration/authentication. Do not edit.

# Authentication

Operator and driver authentication, API keys, RBAC, MFA, and security features.

## Auth Systems

EVtivity has two separate authentication systems:

| System | Token Contents | Transport | Use Case |
|---|---|---|---|
| Operator | `userId`, `roleId` | `csms_token` HTTP-only cookie (or `Authorization` Bearer for API keys) | CSMS dashboard access |
| Driver | `driverId`, `type: 'driver'` | `portal_token` HTTP-only cookie | Driver portal access |

Both realms share one JWT signing key but the server rejects driver tokens on operator routes and operator tokens on driver routes by inspecting the payload shape. A stolen driver JWT cannot be replayed against an operator endpoint and vice versa.

## In This Section

- [Multi-Factor Authentication](https://www.evtivity.com/docs/configuration/multi-factor-authentication): Set up codes, passkeys and recovery codes, and require MFA for operators and drivers.

## Operator Login

Operators authenticate with email and password. If MFA is enabled, a second factor is required after password verification.

The server sets the JWT in the `csms_token` HTTP-only cookie and a paired `csms_refresh` cookie for refresh-token rotation. The response body also includes the access token for backward compatibility with integration tests and Bearer-only clients.

## Driver Login

Drivers authenticate with email and password. SMS is available as an MFA second factor, not as a primary login method. Driver JWTs land in the `portal_token` HTTP-only cookie (path `/v1/portal`), with a `portal_refresh` cookie for rotation and a `portal_csrf` cookie for double-submit CSRF protection.

## API Keys

API keys provide programmatic access to the REST API.

- Created per user through the CSMS settings UI.
- Sent as a Bearer token in the `Authorization` header. Each key can send 60 requests a minute. Over the limit, the API returns `API_KEY_RATE_LIMITED`.
- Inherits the creating user's role and permissions.
- Supports optional permission scoping to restrict access below the creator's level.
- Creating a key, or widening the permissions of a key, from a signed-in session needs a fresh proof, the same as adding a sign-in method: a code of your current second factor or a passkey, else your current password. An SSO account without a second factor signs in again with SSO. A request made with an API key needs no proof.
- Cannot change the account of the user: profile, password, MFA, notification preferences, and personal AI configuration. These answer 403 `SESSION_REQUIRED`.
- Revoked when the user is deactivated or deleted.

## Role-Based Access Control

EVtivity uses 98 granular permissions in `resource:action` format (e.g., `stations:write`, `sessions:read`): 74 page permissions and 24 settings permissions.

Route middleware enforces permissions:

```typescript
authorize('stations:write')
```

Write permission implies read. A user with `stations:write` can also read station data. The `sites:search` and `stations:search` permissions allow only the site and station search of the pickers, and read or write implies them.

Each user holds any subset of the 98 permissions. The system ships with five roles (Admin, Operator, Viewer, Fleet Manager, Finance Manager). A user's role sets their default permissions, and you can then customize the permissions of each user.

## Security Notices

Operators and drivers get an email when the security of their account changes. An account that signs in with SMS codes also gets a text message. A notice goes out when:

- A sign-in method or passkey is added or removed.
- Two-factor authentication is turned on or off.
- An administrator resets the account's MFA.
- Recovery codes are regenerated, or a recovery code is used.
- The phone number changes. The notice also goes to the previous number.
- An administrator changes the email address. The notice goes to the previous address.
- An operator creates an API key.

Each notice tells the user what to do if they did not make the change. These notices are always on. Edit their templates under **Notifications > System Events**, in the **Account Security** group. When drivers turn off two-factor authentication themselves, they get the `driver.MfaDisabled` notice.

## ReCAPTCHA

EVtivity uses Google reCAPTCHA v3 for bot protection.

- Invisible to users (no checkbox or challenge).
- Score-based with a configurable threshold (default 0.5).
- Enable and configure in Settings > Security.
- The site key, secret key, and threshold are dashboard settings, not environment variables. The secret key is stored encrypted.
- Turn it on when anyone can sign up in the driver portal. It protects the portal sign-in, sign-up, forgot password and reset password forms, and the guest charging start. The mobile apps prove themselves with device attestation instead.
- While it is off, those forms are protected only by IP rate limits, and Settings > Security shows a warning.

### Driver Sign-Up Limits

These limits apply whether reCAPTCHA is on or off, on top of the IP rate limits:

- The account verification link goes to the driver's email address only, never by SMS.
- A driver gets at most one verification email a minute and five in 24 hours, the sign-up email included. Over the limit, the API returns `VERIFICATION_RESEND_LIMITED`.
- A phone number can be used for at most three portal registrations in 24 hours. Over the limit, the API returns `PHONE_REGISTRATION_LIMITED`. Several drivers can share a phone number.

## CSRF Protection

Token-based CSRF protection is active on all mutating requests (POST, PUT, PATCH, DELETE) for cookie-based authentication. This applies to the CSMS dashboard and the driver portal, which both use HTTP-only cookies for auth.

API key and Bearer token authentication are not subject to CSRF protection.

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
