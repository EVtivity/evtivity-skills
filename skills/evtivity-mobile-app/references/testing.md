Generated from https://www.evtivity.com/docs/mobile-app/testing. Do not edit.

# Testing

Typecheck, lint, and on-device verification for the EVtivity mobile app.

The app relies on static checks, Jest unit tests (`npm test`), Maestro UI flows (`.maestro/run.sh`) and on-device verification.

## Before You Start

- The app runs on a simulator or a device from your computer. See [Mobile App Setup](https://www.evtivity.com/docs/mobile-app/setup).

## Typecheck and Lint

Run both after a change. They catch the majority of issues before the app even loads.

1. Check the types:

   ```bash
   npx tsc --noEmit
   ```

2. Lint the files you changed:

   ```bash
   npx eslint <changed-files>
   ```

3. After a change to a plugin or to `app.config.ts`, check what the app asks the phone for:
   ```bash
   npm run check:permissions
   ```

The permission check compares the native configuration with a fixed list, so no plugin adds a permission or takes one away. With `node scripts/check-permissions.mjs --apk <file>` it reads a built Android app, and with `--ipa <file>` an iOS app.

The TypeScript config is strict (`strict`, `noUncheckedIndexedAccess`, `noImplicitReturns`). Index access returns `T | undefined`, so read array and record values into a local with a fallback before using them.

## On-Device Verification

Static checks do not catch layout, gesture, or native behavior. Reload the app on a simulator or device and exercise the change.

- Most edits hot-reload through Metro (shake the device or press reload).
- i18n and native config changes require a full relaunch (terminate and launch), not a Metro reload.
- Overlays (dialogs, sheets) must be verified on a real device or simulator, never assumed. The New Architecture has surprising behavior with the React Native `Modal`, which is why the app renders overlays in-tree.

## What to Check After a Change

- The screen renders on both light and dark themes.
- Text contrast is correct on the branded backdrop and inside cards.
- Lists and details stay in sync after a mutation.
- Pull-to-refresh and any live-updating values behave.

> **Tip:**
>
> When something behaves differently in a release build than in the Metro dev build, suspect native config: cleartext HTTP, attestation, or a value that is only present after a rebuild.

## Next Steps

- [Run on a real device](https://www.evtivity.com/docs/mobile-app/real-device) for the device and Metro connection workflow.
- [Build](https://www.evtivity.com/docs/mobile-app/build) to produce a standalone app for end-to-end testing.
