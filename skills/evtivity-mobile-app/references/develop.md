Generated from https://www.evtivity.com/docs/mobile-app/develop. Do not edit.

# Making Changes

Project structure, conventions, and how to add a screen to the EVtivity mobile app.

This guide shows how the codebase is organized and how you add a screen.

## Before You Start

- The app runs on a simulator or a device from your computer. See [Mobile App Setup](https://www.evtivity.com/docs/mobile-app/setup).

## Project Structure

- `app/` - file-based routes (`expo-router`). Route groups in parentheses, such as `(auth)` and `(tabs)`, organize screens under a shared layout without adding a URL segment.
- `src/features/` - data hooks (TanStack Query) per domain: sessions, account, support, payments, favorites, charge.
- `src/components/` - shared components, including `src/components/ui/` for the design system primitives.
- `src/lib/` - utilities: API client, theme, i18n, formatting, status helpers, push.
- `brands/` - the white-label brand definitions.
- `modules/` - local native modules (device attestation).

## Conventions

- **Styling**: NativeWind. Use Tailwind classes via `className`. Prefer responsive classes over JavaScript branching for layout.
- **Text and theme**: use the `Text` component variants and the surface system so text color resolves correctly on the branded backdrop and inside cards.
- **i18n**: every user-facing string goes through `react-i18next` and `src/lib/i18n`. Add keys to `en.json` first. A test fails when a text is missing in one of the five languages.
- **Errors**: show an API error only through `apiErrorMessage` in `src/lib/api.ts`. It looks up the text `errors.<code>` in the app language, and a code without a text shows a general message. A test compares the texts with the error codes of the API.
- **Data**: server state is TanStack Query. Mutations invalidate or write back to the cache; lists and details share keys so one update refreshes both.

> **Warning:**
>
> Do not use the React Native `Modal` component on this build. On the New Architecture (Fabric and Bridgeless) it renders blank and freezes the screen. Render overlays in-tree instead: confirm dialogs as a root absolute view, and sheets through the in-app `Portal` host.

## Adding a Screen

1. Create a file under `app/`. The path becomes the route. For example, `app/(tabs)/account/about.tsx` is `/account/about`.
2. Render with the shared `Screen` and design-system components so the screen inherits the backdrop, safe areas, and theming.
3. Fetch data with a hook in `src/features/` rather than calling the API inline.
4. Add any new strings to the locale files.

## Verifying a Change

Most edits hot-reload through Metro. Some changes need a full relaunch:

- i18n and native config changes (terminate and relaunch the app, not just a Metro reload).
- Brand or `app.config.ts` changes (restart Metro or rebuild).

Run a typecheck and lint before you consider a change done. See [Testing](https://www.evtivity.com/docs/mobile-app/testing).

## Next Steps

- [Testing](https://www.evtivity.com/docs/mobile-app/testing): check a change before you build.
- [Run on a Real Device](https://www.evtivity.com/docs/mobile-app/real-device): run the app on a phone.
- [Build](https://www.evtivity.com/docs/mobile-app/build): make a build for testers or the stores.
