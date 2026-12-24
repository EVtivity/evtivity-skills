Generated from https://www.evtivity.com/docs/mobile-app/push. Do not edit.

# Push Notifications

Wire APNs and FCM so the EVtivity mobile app delivers native push notifications.

The app code for push is already in place. Live delivery needs three things tied to your accounts: an EAS project id, an Apple APNs key, and a Firebase (FCM) project. Until all three exist, the Push switches in Account > Notifications save a preference but no native push is delivered.

## Before You Start

- You have an Expo account, an Apple Developer account for iOS, and a Google account for Firebase.
- You have a physical device for the test. A simulator gets no device token.

## How Push Works

1. On launch the app requests permission, gets an Expo push token, and registers it with the CSMS at `/v1/portal/notifications/push-token`.
2. When a driver event fires, the CSMS sends a native push through Expo Push, which relays to APNs on iOS and FCM on Android. The events are session, payment, reservation, support reply, and automatic support answer.
3. Delivery only happens when the driver's `push_enabled` preference is true. The app sets that flag to true when at least one Push switch is on.
4. The in-app notification drawer is separate and always works, regardless of this setup.

## Step 1: EAS Project ID

The `default` brand holds the project ID of EVtivity, which your Expo account cannot use. Create your own brand first and leave out its `easProjectId`. See [Brand the Mobile App](https://www.evtivity.com/docs/mobile-app/white-labeling). Then create the project with `ACTIVE_BRAND` set to your brand:

```bash
npx eas-cli login
npx eas-cli init
```

`eas init` prints a `projectId`. Because the config is dynamic, copy it into the active brand's `easProjectId` in `brands/`. Without it, no push token is minted. Simulators cannot get a device token, so test on a physical device.

## Step 2: iOS (APNs)

```bash
npx eas-cli credentials
```

Choose iOS, then set up a Push Notifications key. EAS signs into your Apple Developer account and uploads the key. Enable the Push Notifications capability on the app target as well.

## Step 3: Android (FCM)

1. Create a Firebase project, add an Android app with your package name, and download `google-services.json`.
2. Place it in the repo and point `android.googleServicesFile` at it in `app.config.ts`.
3. Run `npx eas-cli credentials`, choose Android, and upload the FCM v1 service-account key (with the Cloud Messaging API enabled).

> **Warning:**
>
> `google-services.json` and any service-account key are secrets. Keep them out of version control.

Git ignores `google-services.json`, so EAS does not upload it. For EAS builds, store the file as an EAS environment variable of the type file and read its path from that variable in `app.config.ts`.

## Step 4: Build and Test

A new build is required after wiring credentials. Then verify delivery directly through Expo Push using a token from `driver_push_tokens`:

```bash
curl -s -X POST https://exp.host/--/api/v2/push/send \
  -H 'Content-Type: application/json' \
  -d '{"to":"ExponentPushToken[xxxx]","title":"Test","body":"Hello"}'
```

A delivered banner confirms credentials and the project id are correct. Then trigger a real event to confirm the backend path with `push_enabled` true.

## Next Steps

- [Submit to the App Stores](https://www.evtivity.com/docs/mobile-app/app-store): send the app to Apple and Google.
- [Brand the Mobile App](https://www.evtivity.com/docs/mobile-app/white-labeling): publish the app under your own name.
