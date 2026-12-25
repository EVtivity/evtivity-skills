Generated from https://www.evtivity.com/docs/mobile-app/overview. Do not edit.

# Mobile App

The open-source EVtivity driver mobile app built with Expo and React Native on top of the EVtivity CSMS.

The EVtivity mobile app is an open-source driver application built with Expo and React Native. It runs on iOS and Android and talks to the same EVtivity CSMS backend that powers the web driver portal. Drivers find chargers, start and stop sessions, manage payment methods and vehicles, view activity, make reservations, and open support cases.

This section has two parts. The [End User Guide](https://www.evtivity.com/docs/mobile-app/guide/overview) is for drivers and walks through using the app: finding chargers, starting sessions, paying, reserving, and getting support. The developer guides that follow cover running the app, changing it, building it, testing it on real devices, and shipping it to the app stores. They also cover white-labeling, so a network operator can publish the app under its own brand.

**Mobile App Architecture**

- Driver
- Mobile App: iOS and Android
- EVtivity API: over the mobile network
- OCPP Server: sends the commands
- Charging Stations

Connections:

- Driver -> Mobile App
- Mobile App -> EVtivity API
- EVtivity API -> OCPP Server
- OCPP Server -> Charging Stations

## What It Is

- Expo SDK 57, React Native 0.86 on the New Architecture (Fabric and Bridgeless).
- File-based routing with `expo-router`.
- Styling with NativeWind (Tailwind classes in React Native).
- Server state with TanStack Query, talking to the CSMS REST API.
- Local native modules for device attestation (Apple App Attest, Google Play Integrity).
- Five languages built in (English, Spanish, Simplified Chinese, German, Traditional Chinese), driver-selectable in-app.
- A white-label brand system so a single codebase ships under many brands.

The app is a thin client. All business logic, pricing, payments, and OCPP communication live in the CSMS. The app reads and writes through the `/v1/portal/*` API and reflects changes through polling and push notifications.

## How It Connects to the CSMS

The API base URL is baked into the JavaScript bundle at build time from the `EXPO_PUBLIC_API_URL` environment variable (falling back to the active brand's `apiUrl`). Every request carries the driver's bearer token. Sensitive flows are protected by device attestation, which the CSMS verifies server-side.

> **Note:**
>
> The app is the driver-facing counterpart to the web portal. If a feature exists in the portal, it almost always exists in the app and uses the same backend endpoint.

## Languages

The app ships full translations for five languages: English, Spanish, Simplified Chinese (简体中文), German (Deutsch), and Traditional Chinese (繁體中文). A driver picks their language in Account. The choice applies when the driver saves and persists across launches. It also syncs to their server profile, so emails and SMS use the same language. Dates, times, numbers and every error message follow the app language too. The app never shows the English sentence of the API. A white-label brand can narrow the offered set to any subset of the five; see [Brand the Mobile App](https://www.evtivity.com/docs/mobile-app/white-labeling).

## The Guides

- [Setup and first run](https://www.evtivity.com/docs/mobile-app/setup) - prerequisites, install, environment, and running the dev client.
- [Configure Expo](https://www.evtivity.com/docs/mobile-app/configure) - `app.config.ts`, brands, environment variables, identifiers, and plugins.
- [Making changes](https://www.evtivity.com/docs/mobile-app/develop) - project structure, conventions, and how to add a screen.
- [Testing](https://www.evtivity.com/docs/mobile-app/testing) - typecheck, lint, and on-device verification.
- [Run on a real device](https://www.evtivity.com/docs/mobile-app/real-device) - Android over USB, iOS Simulator, and a physical iPhone.
- [Build](https://www.evtivity.com/docs/mobile-app/build) - development, preview, and production builds with EAS or locally.
- [Push notifications](https://www.evtivity.com/docs/mobile-app/push) - wiring APNs and FCM so push actually delivers.
- [Submit to the app stores](https://www.evtivity.com/docs/mobile-app/app-store) - App Store Connect and Google Play.
- [White-labeling](https://www.evtivity.com/docs/mobile-app/white-labeling) - run a network under your own brand.

## Repository

The app lives in its own open-source repository at [github.com/EVtivity/evtivity-mobile-app](https://github.com/EVtivity/evtivity-mobile-app). It is licensed under the same terms as the rest of the EVtivity platform. Clone it, point it at a CSMS instance, and you have a working driver app in minutes.

## Next Steps

- [End User Guide](https://www.evtivity.com/docs/mobile-app/guide/overview): show drivers how to use the app.
- [Mobile App Setup](https://www.evtivity.com/docs/mobile-app/setup): run the app on your computer.
- [Brand the Mobile App](https://www.evtivity.com/docs/mobile-app/white-labeling): publish the app under your own name.
