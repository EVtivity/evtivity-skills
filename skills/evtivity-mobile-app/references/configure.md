Generated from https://www.evtivity.com/docs/mobile-app/configure. Do not edit.

# Configure Expo

How app.config.ts, the brand system, environment variables, identifiers, and plugins shape the EVtivity mobile app.

The app uses a dynamic Expo config (`app.config.ts`) driven by the active brand and environment variables. You rarely edit `app.config.ts` directly; instead you add or edit a brand and set environment variables.

## The Active Brand

`ACTIVE_BRAND` (environment variable, default `default`) selects an entry in `brands/`. The brand supplies the app name, scheme, iOS bundle id, Android package, API URL, languages, legal URLs, EAS project id, and theme colors. See [Brand the Mobile App](https://www.evtivity.com/docs/mobile-app/white-labeling) for the full model.

A brand looks like this:

```js
{
  name: 'EVtivity',
  slug: 'default',
  scheme: 'evtivity',
  iosBundleId: 'com.evtivity.driver',
  androidPackage: 'com.evtivity.driver',
  apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api.evtivity.com',
  easProjectId: '...',
  termsUrl: 'https://your-portal/terms-of-service',
  privacyUrl: 'https://your-portal/privacy-policy',
  colors: { light: {...}, dark: {...} },
  // Portal links that open the app (optional)
  linkDomains: ['portal.example.com'],
  appleTeamId: 'ABCDE12345',
  androidSha256CertFingerprints: ['AB:CD:...'],
  // icon, splash, adaptiveIcon, languages
}
```

## Environment Variables

- `EXPO_PUBLIC_API_URL` - the CSMS API base URL, baked into the bundle. Anything prefixed `EXPO_PUBLIC_` is embedded at build time.
- `ACTIVE_BRAND` - which brand to build.
- `EXPO_PUBLIC_APPATTEST_ENV` - `development` or `production` for Apple App Attest.

## What the Expo Config Assembles

- App name, scheme, icons, and splash from the brand.
- iOS `bundleIdentifier` and Android `package` from the brand.
- iOS App Transport Security: when the API URL is a plain HTTP remote, it adds an exception for that host so the app can reach a non-HTTPS backend.
- Android cleartext: the `withAndroidCleartext` plugin sets `usesCleartextTraffic` when the API host is a non-local HTTP remote, mirroring the iOS exception. Without it, release builds block an HTTP backend and every request fails with "Network request failed".
- `extra.eas.projectId` from the brand, required for push tokens.
- Portal links: `linkDomains` adds `applinks:<host>` to the iOS associated domains for each host. It also adds a verified (`autoVerify`) Android intent filter for `/qr/` and `/charge/` on each host. A camera scan of a station QR code then opens the app. See [Open Portal Links in the App](https://www.evtivity.com/docs/mobile-app/portal-links). A build without `linkDomains` keeps every portal link in the browser. A host must be a bare host name (no `https://`, port or path): any other value fails the build.
- Config plugins: `expo-router`, `expo-secure-store`, `expo-local-authentication`, `expo-notifications`, `expo-camera`, `expo-location`, `expo-image-picker`, Stripe, and Adyen. The Adyen plugin (`@adyen/react-native`) patches the iOS app delegate and the Android main activity for the 3D Secure return. The Adyen module needs a native build: it does not run in Expo Go. The list also holds the App Attest plugin, the Android security plugin, and the cleartext plugin (only for a plain HTTP remote).

> **Warning:**
>
> Brand values such as `easProjectId` and the legal URLs are baked into the bundle through `extra`. A change to a brand or to `app.config.ts` is only picked up when the config is re-evaluated, which means restarting Metro or rebuilding, not just a JavaScript reload.

## Identifiers and Stores

The iOS bundle id and Android package come from the brand. They must match the identifiers you register in App Store Connect and Google Play. Changing them is a new app in the stores, so set them per brand before the first submission.

## Next Steps

- [Making changes](https://www.evtivity.com/docs/mobile-app/develop) for project structure and conventions.
- [Push notifications](https://www.evtivity.com/docs/mobile-app/push) for the EAS project id and credentials.
