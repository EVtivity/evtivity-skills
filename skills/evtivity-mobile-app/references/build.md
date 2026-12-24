Generated from https://www.evtivity.com/docs/mobile-app/build. Do not edit.

# Build

Development, preview, and production builds of the EVtivity mobile app with EAS or locally.

There are two ways to build: EAS (Expo's cloud build service) and local builds on your machine. EAS is the path to shareable artifacts and store submission; local builds are fast for testing on a connected device.

## Before You Start

- The app runs on a simulator or a device from your computer. See [Mobile App Setup](https://www.evtivity.com/docs/mobile-app/setup).
- For EAS builds, you have an Expo account.

## Build Profiles

`eas.json` defines the profiles:

- `development` - a development client with the dev menu, for daily work.
- `preview` - an internal-distribution build (an installable APK or an ad-hoc iOS build) for testers.
- `production` - the store build. The build number is not auto-incremented: it comes from `app.config.ts`, which `scripts/release.sh` sets from the release version.

## EAS Builds

1. Sign in once:

   ```bash
   npx eas-cli login
   ```

2. Build per platform and profile:

   ```bash
   npx eas-cli build --platform android --profile preview
   npx eas-cli build --platform ios --profile production
   ```

EAS resolves credentials (signing keys, push keys) and returns a downloadable artifact, or submits it directly when chained with EAS Submit.

Two things differ from a local build:

- **Your own EAS project.** The `default` brand holds the project ID of EVtivity, which your Expo account cannot use. Build with your own brand and its own `easProjectId`. See [Push notifications](https://www.evtivity.com/docs/mobile-app/push#step-1-eas-project-id).
- **No `.env` file.** EAS does not upload files that git ignores, such as `.env`. Set `ACTIVE_BRAND` and `EXPO_PUBLIC_API_URL` under `env` of the profile in `eas.json`. Without them, EAS builds the `default` brand against `https://api.evtivity.com`.

```json
"preview": {
  "distribution": "internal",
  "android": { "buildType": "apk" },
  "env": {
    "ACTIVE_BRAND": "acme",
    "EXPO_PUBLIC_API_URL": "https://api.example.com"
  }
}
```

## Local Builds

A local build compiles the native project on your machine and installs it on a connected device or simulator.

```bash
# Standalone Android release (bundles JS, runs without Metro)
export JAVA_HOME="$(/usr/libexec/java_home -v 17)"
npx expo run:android --variant release

# iOS
npx expo run:ios --configuration Release
```

The command that sets `JAVA_HOME` works on macOS only. On Linux or Windows, set `JAVA_HOME` to the folder of your JDK 17.

A release build embeds the JavaScript bundle, so the resulting app runs untethered. It still needs network access to reach the CSMS API.

> **Warning:**
>
> If the API is plain HTTP, the release build must allow cleartext traffic, or every request fails with "Network request failed". The `withAndroidCleartext` plugin and the iOS ATS exception handle this automatically when the API host is a non-local HTTP remote. For production, use HTTPS.

## What Goes into a Build

`expo run` and `eas build` evaluate `app.config.ts` at build time, so the active brand, identifiers, icons, environment variables, and the EAS project id are all captured then. A change to a brand or to the environment requires a new build to take effect.

## Next Steps

- [Push notifications](https://www.evtivity.com/docs/mobile-app/push) before a production build if you want push to work.
- [Submit to the app stores](https://www.evtivity.com/docs/mobile-app/app-store).
