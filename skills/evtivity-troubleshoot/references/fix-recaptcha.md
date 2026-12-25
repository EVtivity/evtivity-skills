# reCAPTCHA blocks sign-in

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Sign-in answers 400 `RECAPTCHA_REQUIRED` or 403 `RECAPTCHA_FAILED`. reCAPTCHA v3 is off by default. When an operator turns it on (Settings > Security), Google only issues valid tokens on the domains listed for the site key. A host not on that list, such as a new domain, an IP address or a LAN name, fails every sign-in.

A save in the dashboard runs a real check first, so wrong keys are refused there. Sign-ins fail later when a key is deleted at Google, or when the API server loses its connection to `www.google.com`.

Confirm: the browser console shows a reCAPTCHA domain error, or the API log shows `RECAPTCHA_REQUIRED` or `RECAPTCHA_FAILED`. `curl -s http://<api>/v1/security/public` shows `recaptchaEnabled: true`.

Fix, best first:

1. Add the host to the site key's domain list in the Google reCAPTCHA admin console. Sign in again.
2. If no operator can sign in, switch reCAPTCHA off on the server (ask the user first). It works whatever the settings say:
   - Docker Compose: add `RECAPTCHA_DISABLED=true` to `.env`, then `docker compose up -d api`.
   - Helm: `api.env.recaptchaDisabled: true`, then upgrade.
   - AWS CDK: `RECAPTCHA_DISABLED: 'true'` in `services.api.env`, then deploy.
3. Sign in, correct the keys in Settings > Security > **reCAPTCHA** and click **Save**.
4. Remove the switch and apply the deployment again. While it is set, only rate limits protect the sign-in.

A CSMS of v0.1.56 or earlier does not know the switch. There, set `security.recaptcha.enabled` to `false` in the `settings` table and restart the API.

Every message of the check: `../evtivity-configuration/references/recaptcha.md`.
