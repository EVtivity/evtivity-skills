Generated from https://www.evtivity.com/docs/integrations/adyen-mobile-app. Do not edit.

# Adyen in the Mobile App

What your app builds need so drivers can add a card with Adyen and return from 3D Secure.

The mobile app adds cards through Adyen's React Native module (`@adyen/react-native`). The module needs a native build of the app. It does not run in Expo Go.

When the issuer asks for 3D Secure, the app opens the issuer's page and the cardholder returns to the app afterwards. The return URL leads back to the app, so the API accepts it only for your app builds:

| Platform | Return URL | Setting |
|---|---|---|
| iOS | `<brand scheme>://payments/adyen` | `mobile.app.urlSchemes`, the `scheme` of each app brand. Default `["evtivity"]`. |
| Android | `adyencheckout://<application id>`, set by Adyen's Android SDK | `mobile.app.androidPackageNames`, the `androidPackage` of each app brand. Default `["com.evtivity.driver"]`. |

Both settings are JSON lists, so one CSMS can serve several app brands. They have no dashboard field: set them on Helm (`appSettings.mobile.app.*`), on CDK (`appSettings['mobile.app.*']`), or with `PUT /v1/settings/:key`. A return URL that matches no listed build answers 400 `VALIDATION_ERROR` before Adyen is called. See [Mobile App White-labeling](https://www.evtivity.com/docs/mobile-app/white-labeling).

App builds that cannot add an Adyen card show a message instead of the card form:

- A build without the Adyen payment module: "Update the app to add a card with this payment provider."
- A build with the module but without the native SDK, such as Expo Go: "This app build cannot add a card with this payment provider. Install the latest version of the app."

Charging with a card saved earlier works in every build, because the server places the hold.
