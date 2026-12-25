# A QR code scan opens the browser, not the app

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Phones open the app only for a verified link domain. Check, in order:

- Settings > Company Info > Driver Portal URL is an https address on a public domain. An http or LAN address never opens the app from the camera (expected; the in-app scanner still works).
- `curl -sS -o /dev/null -w '%{http_code} %{content_type}\n' https://<portal host>/.well-known/assetlinks.json` (and `/.well-known/apple-app-site-association`) answers `200 application/json` without a redirect. A 404 means `mobile.app.androidAppLinks` or `mobile.app.iosAppIds` is empty on the CSMS: set them from `npm run app-links` in the app repo. A portal served by your own proxy must forward these two paths to the API.
- The app build lists the host in its brand `linkDomains`, and the iOS App ID has Associated Domains. Android: `adb shell pm get-app-links <package>` shows `verified`; a fingerprint that does not match the signing key leaves it unverified.
- A dynamic QR code that the app shows as **QR code not valid**: the code expired (it changes every few seconds) or the station holds an old address; click **Update and rotate secret** on the QR Codes tab of the station. Printed QR codes never expire and work beside dynamic ones.
