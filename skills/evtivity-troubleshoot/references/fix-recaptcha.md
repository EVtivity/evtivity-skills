# reCAPTCHA blocks sign-in

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Sign-in answers 400 `RECAPTCHA_REQUIRED` or 403 `RECAPTCHA_FAILED`. reCAPTCHA v3 is off by default. When an operator turns it on (Settings > Security), Google only issues valid tokens on the domains listed for the site key. A host not on that list, such as a new domain, an IP address or a LAN name, fails every sign-in.

Confirm: the browser console shows a reCAPTCHA domain error, or the API log shows `RECAPTCHA_REQUIRED` or `RECAPTCHA_FAILED`. `curl -s http://<api>/v1/security/public` shows `recaptchaEnabled: true`.

Fix, best first:

1. Add the host to the site key's domain list in the Google reCAPTCHA admin console. Sign in again.
2. If no operator can sign in, turn reCAPTCHA off in the database (ask the user first), then let the cache expire (60 seconds) or restart the API:

   ```bash
   docker compose exec postgres psql -U evtivity -d evtivity -c \
     "UPDATE settings SET value = 'false'::jsonb, updated_at = now() WHERE key = 'security.recaptcha.enabled';"
   docker compose restart api
   ```

   Sign in, fix the domain list, then turn reCAPTCHA back on in Settings > Security.
