Generated from https://www.evtivity.com/docs/csms/user-security. Do not edit.

# User Security and Sign-In

The Security tab of a user, and what ends a session or locks a sign-in.

Two things protect a user's account: the controls on its **Security** tab, and the rules for sessions and failed sign-ins.

## Security Tab

The **Security** tab of a user page shows the user's password reset, single sign-on, second factor and API keys. It appears only when you hold every permission of that user. Changes need the `users:write` permission.

![User detail, Security tab](https://www.evtivity.com/screenshots/csms/user-detail-security.png)

- **Reset Password** - enter a **New Password** or click **Generate**, enter your own **Current Password** and click **Reset Password**. The password takes effect at once, and the user must change it at the next login. Share it with the user through a secure channel.
- **Two-Factor Authentication** - shows whether the user signs in with a second factor. **Reset Two-Factor Sign-In** turns the second factor off, removes the user's passkeys and recovery codes, and signs the user out everywhere, after a confirmation. API keys keep working. The user then signs in with the password alone and can set up two-factor authentication again. When [Require Two-Factor Authentication](https://www.evtivity.com/docs/csms/settings-security#two-factor-authentication) covers the user's role, the user sets up two-factor authentication at the next sign-in. The user gets a security notice by email. You confirm it is you before the reset, with your own second factor, or your password when you have none.
- **API Keys** - lists the user's active API keys with their name, key suffix, created, last used, and expiry dates. **Revoke** ends a key the user no longer needs or that may have leaked, after a confirmation.

## Sessions and Sign-In

- Signing out ends the session at once. A password change, a two-factor change, a role or permission change, and deactivation also end every session of the user at once.
- Deactivating or deleting a user also revokes the user's API keys and every emailed link (invitation and password reset).
- A password reset link works once.
- Repeated failed sign-ins lock the account for a growing delay: 30 seconds after 5 failures in a row, doubling with each further failure up to 15 minutes. Repeated wrong two-factor codes lock the same way. A successful sign-in resets the count. While the lock lasts, the top of the user page shows "Sign-in is locked until" with the time.
- **Unlock** there lifts the lock after you confirm it is you. It needs `users:write`. First make sure that the wrong attempts were the user's own. You cannot unlock your own account.
- Two-factor codes can be resent at most 5 times in 15 minutes.
- With [Single Sign-On](https://www.evtivity.com/docs/csms/settings-security#single-sign-on) enabled, accounts created through SSO have no password. They cannot sign in with a password, reset it, or change it.
