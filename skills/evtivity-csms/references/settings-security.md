Generated from https://www.evtivity.com/docs/csms/settings-security. Do not edit.

# Security Settings

Set up reCAPTCHA, two-factor authentication, single sign-on, password rules, and sessions.

## Security

**Permission:** `settings.security:read` / `settings.security:write`

Each part of the security settings has its own sub-tab.

### ReCAPTCHA

Google reCAPTCHA v3 bot protection for login pages.

- **Enable reCAPTCHA v3** - toggle for reCAPTCHA on login forms.
- **Site Key** - reCAPTCHA v3 site key.
- **Secret Key** - reCAPTCHA v3 secret key (stored encrypted). Shows dots when already configured.
- **Score Threshold** - minimum score to pass (0-1, default 0.5). Higher values are stricter.

When enabled, login pages and guest charging starts require a passing reCAPTCHA score.

Saving with reCAPTCHA on first runs one real check with these keys in your browser. When the check fails, nothing is saved and the tab says why. See [Set Up reCAPTCHA](https://www.evtivity.com/docs/configuration/recaptcha) for the steps, the messages and the way back in when nobody can sign in.

While reCAPTCHA is off, the tab shows a warning: driver portal sign-up, sign-in and password reset are protected only by IP rate limits. Turn it on when anyone can register in the portal.

![Security settings, reCAPTCHA tab](https://www.evtivity.com/screenshots/csms/settings-security.png)

### Two-Factor Authentication

The sign-in methods operators and drivers can use, and who must use two-factor authentication. See [Two-Factor Authentication](https://www.evtivity.com/docs/configuration/multi-factor-authentication) for how each method works.

![Security settings, Two-Factor Authentication tab](https://www.evtivity.com/screenshots/csms/settings-security-mfa.png)

- **Email Code** - toggle for email-based verification codes. Disabled when SMTP is not configured (shows a warning hint).
- **Authenticator App (TOTP)** - toggle for authenticator app codes (Google Authenticator, Authy, etc.).
- **SMS Code** - toggle for SMS-based verification codes. Disabled when Twilio is not configured (shows a warning hint).
- **Passkeys and Security Keys** - operators and drivers can add a passkey or a security key, such as a YubiKey, as a second factor. Needs HTTPS or localhost. On by default.
- **Passkey Sign-In** - operators and drivers can sign in with a passkey instead of the password. The passkey counts as both factors. Needs **Passkeys and Security Keys**. Off by default.
- **Require Two-Factor Authentication** - **Off**, **All Operators**, or **Selected Roles**. With **Selected Roles**, check the roles under **Roles That Must Use Two-Factor Authentication**. Off by default. When it is on, operators without two-factor authentication must set it up at their next sign-in. Signed-in operators are asked at their next session renewal. Open sessions and API keys keep working until then.
- **Require Two-Factor Authentication for Drivers** - off by default. When it is on, every driver must set up two-factor authentication in the driver portal at the next sign-in, before a session starts. Signed-in drivers are asked at their next session renewal. The mobile app sends drivers to the portal to finish the setup.

Notes:

- Switching a method off also applies at sign-in. When accounts have only this method, **Save** first shows the number of operators and drivers. **Switch Off and Save** confirms. At the next sign-in they use a recovery code, or the old method once more, and then set up another method. See [When a Two-Factor Method Is Off](https://www.evtivity.com/docs/configuration/mfa-method-off).
- You cannot switch off the only method of your own account. Set up another method on your [Profile](https://www.evtivity.com/docs/csms/profile-mfa) first.
- **Require Two-Factor Authentication** and **Require Two-Factor Authentication for Drivers** need **Email Code** or **Authenticator App (TOTP)** on. Otherwise the tab shows "Turn on email codes or the authenticator app before you require two-factor authentication." and does not save.
- When these settings cannot be read, accounts that must use two-factor authentication and have none cannot sign in until the settings can be read again.
- Saving needs access to all sites.

### Single Sign-On

SAML-based Single Sign-On for operator accounts.

- **Enable SSO** - toggle for SSO login.
- **Identity Provider** - select the identity provider: Okta, Azure AD, Google Workspace, or Custom.
- **IdP Entry Point URL** - IdP's SAML SSO endpoint (e.g., `https://your-idp.example.com/sso/saml`). It must start with `https://`. A stored `http://` address keeps working, with a note at the field.
- **SP Entity ID (Issuer)** - service provider identifier (default `evtivity-csms`).
- **IdP Certificate (X.509 PEM)** - PEM-encoded X.509 certificate from the identity provider (stored encrypted). A stored certificate shows **Certificate configured** and is never shown. Leave the field empty to keep it, or paste a new one to replace it. The field shows until when the certificate is valid. Text that is not a certificate is refused.
- **ACS Callback URL** - read-only Assertion Consumer Service URL. Copy button provided for IdP configuration.
- **Auto-Provision Users** - toggle to automatically create operator accounts on first SSO login.
- **Default Role for New Users** - role assigned to auto-provisioned users (shown when auto-provision is enabled, and required then). The **Fleet Manager** and **Finance Manager** roles are not offered.
- **Attribute Mapping** - map IdP SAML attributes to user fields:
  - Email attribute name (default `email`)
  - First name attribute name (default `firstName`)
  - Last name attribute name (default `lastName`)

Notes:

- Accounts created through SSO have no password. They cannot sign in with a password, reset it, or change it.
- **Allowed Email Domains** (`sso.allowedDomains`, a comma-separated list) apply to existing accounts as well as new ones. An empty list allows every domain.
- A SAML reply is accepted only when it answers a sign-in request the CSMS made, and only once.
- A user with two-factor authentication completes the second factor after the SSO sign-in. When **Require Two-Factor Authentication** covers a user without it, the user sets it up after the SSO sign-in.
- The sign-in must finish in the browser that started it. A reply posted to another browser shows "The single sign-on reply did not match a sign-in started in this browser." and starts no session.
- Over plain HTTP, Chrome accepts the reply only within two minutes of the start of the sign-in. Use HTTPS, or start a slow sign-in again. See [SSO Accounts](https://www.evtivity.com/docs/configuration/mfa-security-changes#sso-accounts).

### Passwords and Sessions

The rules for new passwords and how long operators and drivers stay signed in. The tab has two cards, **Passwords** and **Sessions**, each with its own **Save** button.

![Security settings, Passwords and Sessions tab](https://www.evtivity.com/screenshots/csms/settings-security-passwords.png)

**Passwords** apply to operators and drivers alike:

- **Minimum Length** - characters, from 8 to 64 (default 12). A new password is at most 128 characters.
- **Require an Uppercase Letter** - on by default.
- **Require a Lowercase Letter** - on by default.
- **Require a Number** - on by default.
- **Require a Special Character** - any keyboard character that is not a letter, digit or space, such as `!` or `#`. Off by default.

The rules apply the next time someone sets a password. Current passwords keep working, because sign-in never checks the rules. The password forms of the CSMS and the driver portal list the rules in effect.

**Sessions**:

- **Operator Sign-In Check Interval** - minutes, from 5 to 1440 (default 60). The CSMS checks the sign-in again this often, in the background, without asking the operator.
- **Operator Inactivity Timeout** - days, from 1 to 90 (default 30). An operator who does not use the CSMS for this long has to sign in again.
- **Driver Sign-In Check Interval** - minutes, from 5 to 1440 (default 60), for the driver portal and the mobile app.
- **Driver Inactivity Timeout** - days, from 1 to 365 (default 30). A driver who does not use the portal or the app for this long has to sign in again.

The values apply when someone signs in or the app renews their sign-in. Active sessions take on the new values within one check interval. A session no one uses keeps its old expiry. A deactivated account is signed out within a minute, whatever the check interval.

Saving needs access to all sites. For the API, see [Password Policy](https://www.evtivity.com/docs/configuration/passwords-and-sessions#password-policy) and [Session Management](https://www.evtivity.com/docs/configuration/passwords-and-sessions#session-management).

## In This Section

- [API Key Settings](https://www.evtivity.com/docs/csms/settings-api-keys): Create, limit and revoke the API keys for programmatic access to the REST API.
