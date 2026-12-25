Generated from https://www.evtivity.com/docs/configuration/recaptcha. Do not edit.

# Set Up reCAPTCHA

Protect sign-in, sign-up and guest charging from bots with Google reCAPTCHA, and get back in when it locks everyone out.

At the end Google reCAPTCHA checks every sign-in, sign-up, password reset and guest charging start for bots.

## Before You Start

- You have the `settings.security:write` permission and access to all sites.
- You have a Google account to create the keys.
- The CSMS server and your browser can reach `www.google.com`. The browser also needs `www.gstatic.com`.
- You open the CSMS at its public web address, the one set as `CSMS_URL`.

## Create the Keys at Google

1. Open the [Google reCAPTCHA console](https://www.google.com/recaptcha/admin) and register a site.
2. Choose the type **reCAPTCHA v3**. Keys of version 2 do not work.
3. Add the domains of the dashboard and of the driver portal, for example `csms.example.com` and `portal.example.com`.
4. Copy the site key and the secret key.

## Turn It On

1. Open **Settings** > **Security** > **reCAPTCHA**.
2. Turn on **Enable reCAPTCHA v3**.
3. Enter the **Site Key** and the **Secret Key**.
4. Keep the **Score Threshold** at 0.5. Google scores each visitor from 0 (a bot) to 1 (a person). A visitor below the threshold is refused.
5. Click **Save**.

![reCAPTCHA settings with the switch and the two keys](https://www.evtivity.com/screenshots/csms/settings-security.png)

Saving runs one real check in your browser with these keys. The keys apply only when the check passes. When it fails, nothing is saved and sign-in works as before.

Example: with a threshold of 0.5, a visitor with a score of 0.7 signs in and a visitor with a score of 0.3 is refused. When your own browser scores 0.3 in the check, the save is refused, because it would lock you out.

## When the Check Fails

| Message | What to do |
|---|---|
| "Google reCAPTCHA could not be loaded in this browser" | Allow `www.google.com` and `www.gstatic.com` in your browser and network. |
| "Google does not accept this Site Key on this web address." | Check that it is a v3 key and that its domains include the one of the dashboard. |
| "Google does not accept this Secret Key." | Copy the secret key again from the Google console. |
| "the Site Key and the Secret Key do not belong together" | Copy both keys from the same entry in the Google console. |
| "Your own browser scored" a value "below the threshold" | Lower the **Score Threshold**. |
| "The check ran on" a host "which is not the web address the server is set up with" | Open the CSMS at the address in `CSMS_URL`, or correct `CSMS_URL`. |
| "The CSMS server could not reach www.google.com" | Allow the server to reach `www.google.com`. Every sign-in needs this connection while reCAPTCHA is on. |

An API key cannot turn reCAPTCHA on, because the check needs a browser.

## Get Back In When Nobody Can Sign In

Sign-ins can fail later, for example when a key is deleted at Google or the server loses its connection to Google. Turn reCAPTCHA off on the server, whatever the settings say:

1. Set the switch of your deployment and apply it:
   - **Docker Compose**: add `RECAPTCHA_DISABLED=true` to `.env` and run `docker compose up -d api`.
   - **Helm**: set `api.env.recaptchaDisabled: true` in your values file and run the upgrade.
   - **AWS CDK**: add `RECAPTCHA_DISABLED: 'true'` to `services.api.env` in your config file and deploy.
2. Sign in and open **Settings** > **Security** > **reCAPTCHA**. The tab says that reCAPTCHA is switched off on the server.
3. Correct the keys and click **Save**. The check runs as usual.
4. Remove the switch and apply the deployment again.

> **Warning:**
>
> While the switch is set, only IP rate limits protect sign-in, sign-up and guest charging. Remove it as soon as the keys work.

## Next Steps

- [Security Settings](https://www.evtivity.com/docs/csms/settings-security)
- [Authentication](https://www.evtivity.com/docs/configuration/authentication)
- [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables)
