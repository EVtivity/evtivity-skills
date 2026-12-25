Generated from https://www.evtivity.com/docs/mobile-app/portal-links. Do not edit.

# Open Portal Links in the App

Set up your brand and the CSMS so a phone camera scan of a station QR code opens your app.

A station QR code holds your portal's https address, for example `https://portal.example.com/qr/CS-1000/1/aHicux89/v1` for a dynamic QR code or `https://portal.example.com/charge/CS-1000/1` for a printed one. A station can use both kinds at the same time. With the steps below, a phone camera scan opens your app when it is installed. A phone without the app opens the web portal, as before. The in-app scanner handles the same addresses without this setup.

## Before You Start

- Your app has its own brand entry. See [Brand the Mobile App](https://www.evtivity.com/docs/mobile-app/white-labeling).
- Your portal has an `https` address on a public domain. An `http` address on a local network never verifies, so the camera opens the browser there.
- You have an Apple Developer account for iOS and the Play Console for the Android signing key.

## Link the App and the Portal

1. In the CSMS, set **Settings > Company Info > Driver Portal URL** to the https base address of your portal (see [Settings](https://www.evtivity.com/docs/csms/settings)). Its host is your link domain.
2. Set these fields on the brand:
   - `linkDomains`: the host of step 1. Add the host of `PORTAL_URL` too while the two differ.
   - `appleTeamId`: your 10 character Apple team id.
   - `androidSha256CertFingerprints`: the SHA-256 fingerprints of your Android signing certificates. These are the Play App Signing key from the Play Console, plus the upload or local key for test builds.
3. Turn on the **Associated Domains** capability for the iOS App ID in your Apple Developer account.
4. Run `npm run app-links` in the app repo (`npm run app-links -- --all` for every brand). It prints the values of `mobile.app.iosAppIds` and `mobile.app.androidAppLinks`.
5. Set them on the CSMS: Helm `appSettings.mobile.app.iosAppIds` and `appSettings.mobile.app.androidAppLinks`, CDK `mobileAppLinks.iosAppIds` and `mobileAppLinks.androidAppLinks`, or `PUT /v1/settings/:key`. The CSMS then serves `/.well-known/apple-app-site-association` and `/.well-known/assetlinks.json` on the portal host, for the paths `/qr/*` and `/charge/*`. A change through `PUT /v1/settings/:key` needs a fresh proof from a signed-in session: an API key gets `403 SESSION_REQUIRED`.
6. Prebuild and build the app.

## What the App Does With a Scanned Link

- It sends the address only to its own CSMS, and only for your link domains or the portal address the CSMS reports. A charger of another network opens in the browser.
- A dynamic QR code is checked by the CSMS first, the same check as in the web portal. An invalid or expired code stops with **QR code not valid**.
- A link whose charger does not exist shows **Charger Not Found** with the number in the link. Any other unknown link shows **Page Not Found**.
- A signed-in driver lands on the station with the scanned connector and starts charging as usual. Limits the driver set on the charger (energy, time, cost) are shown. The charger enforces them.
- A signed-out driver sees the prices and chooses **Sign In to Charge** or **Pay as Guest in the Browser**. The browser opens the portal page under `/web/`, a path that never opens the app.

## Test the Links

- Android: `adb shell pm get-app-links <package>` shows `verified` for each host. Scan a station QR code with the camera: the app opens. On a phone without the app, the portal opens. `scripts/app-link-device-check.sh` in the app repo checks the routing on a device or emulator.
- iOS: install the build on a device and scan a station QR code. A development build can use the developer mode of associated domains to skip Apple's CDN while you test.
- Both files: open `https://<portal host>/.well-known/assetlinks.json` and `https://<portal host>/.well-known/apple-app-site-association`. Each lists your builds. A 404 means the list on the CSMS is empty.
- Both files must be served with status 200, `application/json` and no redirect.

## Next Steps

- [Brand the Mobile App](https://www.evtivity.com/docs/mobile-app/white-labeling): publish the app under your own name.
- [Build](https://www.evtivity.com/docs/mobile-app/build): make a build for testers or the stores.
- [Submit to the App Stores](https://www.evtivity.com/docs/mobile-app/app-store): send the app to Apple and Google.
