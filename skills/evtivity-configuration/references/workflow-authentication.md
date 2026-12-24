# Authentication and access

Part of the evtivity-configuration skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/authentication.md`.

- Two realms. Operators get the `csms_token` and `csms_refresh` cookies. Drivers get `portal_token`, `portal_refresh` and `portal_csrf` (path `/v1/portal/`). A token from one realm is rejected on the other realm's routes.
- API keys: created per user in the dashboard, sent as `Authorization: Bearer <key>`. A key inherits its creator's role and can be scoped down. Endpoint details: evtivity-api.
- RBAC: permissions use `resource:action` (for example `stations:write`). Write implies read. Default roles are Admin, Operator and Viewer. Manage roles in the dashboard (evtivity-csms).
- MFA: email, TOTP or SMS through Twilio, plus passkeys and FIDO2 security keys (HTTPS or localhost only: elsewhere, or in a browser without passkey support, the apps offer no passkey option and, where an account depends on one, a note says why) and ten single-use recovery codes. An admin switches methods on in Settings > Security > MFA and can require MFA for all operators, selected roles or every driver. Each user sets up their own factors: operators on the Profile, drivers in the portal. SMS needs Twilio, email needs SMTP. A code is single-use. Five failed attempts return `MFA_CHALLENGE_EXHAUSTED`. Pages: `references/multi-factor-authentication.md` (required MFA, recovery codes), `references/mfa-sign-in.md` (sign-in, lockout).
- Security changes need a fresh proof (`references/mfa-security-changes.md`): adding a factor takes a factor the account holds, else the password. Removing a passkey or turning MFA off takes a factor or a recovery code, never the password alone. While required MFA covers an account, it cannot turn MFA off (409 `MFA_REQUIRED_BY_POLICY`). When the MFA settings cannot be read, accounts without MFA cannot sign in (503 `MFA_POLICY_UNAVAILABLE`).
- Passkey relying party ID (`references/passkeys.md`): `WEBAUTHN_RP_ID`, else the CSMS and portal hosts. Never a parent domain with subdomains you do not control. Changing it later makes registered passkeys unusable.
- reCAPTCHA v3: invisible and score-based. Turn it on and enter the site key and secret key in Settings > Security. Turning it on for a host that is not on the site key's domain list blocks every sign-in (fix: evtivity-troubleshoot).
- Password policy (`references/passwords-and-sessions.md`): one policy for operators and drivers in Settings > Security > Passwords and Sessions. Minimum length 8 to 64 (default 12), uppercase, lowercase and number required by default, symbol optional, at most 128 characters. It applies the next time someone sets a password. Sign-in never checks it.
- Sessions: access tokens last 60 minutes and refresh tokens 30 days by default. An admin sets both, separately for operators and drivers, in the same tab. Refresh tokens rotate on every use, and each rotation starts a new lifetime. A reused refresh token returns `401 INVALID_REFRESH_TOKEN`.
- Auth endpoints have their own rate limit: `AUTH_RATE_LIMIT_MAX` per `AUTH_RATE_LIMIT_WINDOW`.
