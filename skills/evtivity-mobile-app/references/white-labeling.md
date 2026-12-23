Generated from https://www.evtivity.com/docs/mobile-app/white-labeling. Do not edit.

# Brand the Mobile App

Run the EVtivity mobile app as your own branded driver app, and ship many brands from one codebase.

The mobile app is built to be white-labeled. One codebase produces many branded apps: each charging network can publish the driver app under its own name, icon, colors, identifiers, and legal pages, pointing at its own CSMS. Nothing in the screens is hard-coded to "EVtivity"; everything brandable comes from a brand definition.

The app carries the same Business Source License 1.1 as the EVtivity CSMS, so free production use is limited to a single charging network. A single operator may build and publish one branded app for its own network at no cost. The "one codebase, many brands" capability is a build-time feature, not a grant to run apps for multiple independent networks for free: publishing or operating branded apps for more than one independent network as a service requires a commercial license. See [Licensing](#licensing) below.

## The Brand Model

Every brand is an entry in `brands/`. The active brand is chosen at build time by the `ACTIVE_BRAND` environment variable. A brand supplies:

- **Identity**: `name`, `slug`, `scheme`.
- **Store identifiers**: `iosBundleId`, `androidPackage`.
- **Backend**: `apiUrl` (the CSMS this brand talks to).
- **Push**: `easProjectId`.
- **Legal**: `termsUrl`, `privacyUrl`.
- **Look**: `colors` (light and dark), `icon`, `splash`, `adaptiveIcon`.
- **Locales**: the `languages` offered.

`app.config.ts` reads the active brand and assembles the Expo config from it: app name, icons, bundle id, package, ATS and cleartext exceptions, plugins, and `extra.eas.projectId`. The brand values are baked into the JavaScript bundle through `extra`, so screens read them at runtime through the config helpers.

## How a Network Runs Its Own Brand

A network operator runs three things: its own CSMS deployment, its own brand entry, and its own store listings. The flow from operator to driver:

1. **Stand up a CSMS.** The operator deploys its own EVtivity CSMS and configures branding in Settings (company name, logo, colors, legal pages). The CSMS serves the operator's drivers, stations, pricing, and payments.

2. **Add a brand entry.** In the app repo, add a brand under `brands/` with the operator's name, identifiers, theme, legal URLs, and `apiUrl` pointing at the operator's CSMS API.

3. **Build the branded app.** Set `ACTIVE_BRAND` to that brand and build. `app.config.ts` produces an app with the operator's name, icon, splash, colors, and bundle id, talking to the operator's backend.

4. **Publish under the operator's accounts.** Submit to the App Store and Google Play under the operator's developer accounts, using the brand's bundle id and package. Push credentials (APNs, FCM) belong to the operator too.

5. **Drivers use their network's app.** A driver installs the operator-branded app, which connects only to that operator's CSMS. Two operators run visually distinct apps, on separate backends, from the same source code.

## Card Verification Return (Adyen)

With Adyen as the payment provider, 3D Secure sends the driver to the bank's page and back into the app. The CSMS accepts that return only for the app builds it knows. List every brand you publish in two CSMS settings:

| Setting | Brand value | Default |
|---|---|---|
| `mobile.app.urlSchemes` | `scheme`. iOS returns to `<scheme>://payments/adyen`. | `["evtivity"]` |
| `mobile.app.androidPackageNames` | `androidPackage`. Android returns to `adyencheckout://<androidPackage>`. | `["com.evtivity.driver"]` |

Both settings are JSON lists and have no dashboard field. Set them on Helm (`appSettings.mobile.app.urlSchemes` and `appSettings.mobile.app.androidPackageNames`), on CDK (`appSettings['mobile.app.urlSchemes']` and `appSettings['mobile.app.androidPackageNames']`), or with `PUT /v1/settings/:key`. A scheme must be lowercase and cannot be `http`, `https`, or `adyencheckout`. A brand missing from the lists cannot save an Adyen card that needs 3D Secure: the API answers 400 `VALIDATION_ERROR`. See [Adyen](https://www.evtivity.com/docs/integrations/adyen#mobile-app).

Some branding is also served at runtime from the CSMS (`/v1/portal/branding`): the company name and logo can come from the operator's Settings, so a few visual details can change without an app release. Identifiers, icons, and store listings are build-time and per operator.

## Portal Links Open the App

A station QR code holds your portal's https address, for example `https://portal.example.com/qr/CS-1000/1/aHicux89/v1` for a dynamic QR code or `https://portal.example.com/charge/CS-1000/1` for a printed one. With the steps below, a phone camera scan opens your app when it is installed. A phone without the app opens the web portal, as before. The in-app scanner handles the same addresses without this setup.

1. In the CSMS, set **Settings > Company Info > Driver Portal URL** to the https base address of your portal (see [Settings](https://www.evtivity.com/docs/csms/settings)). Its host is your link domain.
2. On the brand, set `linkDomains` to that host (add the host of `PORTAL_URL` too while the two differ), `appleTeamId` to your 10 character Apple team id, and `androidSha256CertFingerprints` to the SHA-256 fingerprints of your Android signing certificates: the Play App Signing key from the Play Console, plus the upload or local key for test builds.
3. Turn on the **Associated Domains** capability for the iOS App ID in your Apple Developer account.
4. Run `npm run app-links` in the app repo (`npm run app-links -- --all` for every brand). It prints the values of `mobile.app.iosAppIds` and `mobile.app.androidAppLinks`.
5. Set them on the CSMS: Helm `appSettings.mobile.app.iosAppIds` and `appSettings.mobile.app.androidAppLinks`, CDK `mobileAppLinks.iosAppIds` and `mobileAppLinks.androidAppLinks`, or `PUT /v1/settings/:key`. The CSMS then serves `/.well-known/apple-app-site-association` and `/.well-known/assetlinks.json` on the portal host, for the paths `/qr/*` and `/charge/*`. A change through `PUT /v1/settings/:key` needs a fresh proof from a signed-in session: an API key gets `403 SESSION_REQUIRED`.
6. Prebuild and build the app.

Requirements: `https`, a public domain, both files served with status 200, `application/json` and no redirect. An `http` address on a local network never verifies, so the camera opens the browser there.

What the app does with a scanned link:

- It sends the address only to its own CSMS, and only for your link domains or the portal address the CSMS reports. A charger of another network opens in the browser.
- A dynamic QR code is checked by the CSMS first, the same check as in the web portal. An invalid or expired code stops with **QR code not valid**.
- A signed-in driver lands on the station with the scanned connector and starts charging as usual. Limits the driver set on the charger (energy, time, cost) are shown. The charger enforces them.
- A signed-out driver chooses **Sign In to Charge** or **Pay as Guest in the Browser**. The browser opens the portal page under `/web/`, a path that never opens the app.

Test it:

- Android: `adb shell pm get-app-links <package>` shows `verified` for each host. Scan a station QR code with the camera: the app opens. On a phone without the app, the portal opens. `scripts/app-link-device-check.sh` in the app repo checks the routing on a device or emulator.
- iOS: install the build on a device and scan a station QR code. A development build can use the developer mode of associated domains to skip Apple's CDN while you test.
- Both files: open `https://<portal host>/.well-known/assetlinks.json` and `https://<portal host>/.well-known/apple-app-site-association`. Each lists your builds. A 404 means the list on the CSMS is empty.

## Theming

The brand's `colors` feed the design system's light and dark palettes (the same tokens the components reference through NativeWind). Because components never hard-code colors, swapping the palette restyles the whole app. The branded backdrop and surfaces keep text contrast correct in both themes.

## Licensing

The mobile app is licensed under the Business Source License 1.1, the same license as the EVtivity CSMS, so the production grant is the same: free use is limited to a single charging network.

- **Permitted for free**: building, publishing, and operating one branded driver app for your own single charging network, pointing at your own CSMS. Development, testing, demonstration, educational, and non-profit use are always permitted.
- **Requires a commercial license**: publishing or operating branded versions of the app for more than one independent charging network (white-label as a service, resale, or multi-tenant platforms). The "one codebase, many brands" capability is a build-time feature, not a grant to run apps for multiple networks for free.

The license converts to Apache 2.0 four years after each version is released. The full terms live in the app repo at [LICENSE.md](https://github.com/EVtivity/evtivity-mobile-app/blob/main/LICENSE.md). For commercial licensing, contact evtivity@gmail.com.

> **Tip:**
>
> Keep brand-specific secrets (push keys, service accounts, signing) in each operator's own accounts and out of version control. The repository holds brand configuration, not credentials.

## Checklist for a New Brand

- Brand entry in `brands/` with identity, identifiers, `apiUrl`, theme, and legal URLs.
- CSMS branding configured in the operator's Settings.
- With Adyen: the brand's `scheme` in `mobile.app.urlSchemes` and its `androidPackage` in `mobile.app.androidPackageNames` on the CSMS.
- For portal links that open the app: `linkDomains`, `appleTeamId` and `androidSha256CertFingerprints` on the brand, the Associated Domains capability, and the `npm run app-links` values on the CSMS.
- EAS project id and push credentials under the operator's accounts.
- App Store and Google Play listings with the brand's identifiers.
- Icons and splash sized for both platforms.
