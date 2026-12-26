---
name: evtivity-portal
description: "Use the EVtivity driver portal web app and its API: driver registration, sign-in, find a station, start and stop charging, guest charging by QR code, saved cards, RFID cards, sessions and receipts, vehicles, favorites, station watches, support cases. Use when a driver works in the portal. Not for the native app (evtivity-mobile-app)."
license: MIT
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.1"
  evtivity-commit: "4a9c51b3cbf90e187bdc4656dc3d460d890168a1"
  evtivity-docs-section: portal
---

# EVtivity Driver Portal

Not for: the native driver app (use evtivity-mobile-app), the operator side such as creating drivers, invitations, tokens and pricing (use evtivity-csms), payment provider setup (use evtivity-billing).

The driver portal is the web app EV drivers use to charge on an EVtivity network. It talks to the CSMS through the driver API under `/v1/portal/`. The docs pages are the source of truth: open the reference for exact steps, labels and field rules.

| What | Local Docker Compose (evtivity-getting-started) |
|---|---|
| Driver portal | http://localhost:7101 |
| REST API | http://localhost:7102 (driver routes under `/v1/portal/`) |
| Seeded demo driver | `driver@evtivity.local` / `driver123` |

On Helm or AWS the hosts come from the deployment. Use placeholders such as `https://portal.example.com` when writing instructions for someone else.

## Workflow 1: get a driver into the portal (`references/registration.md`)

1. Self-registration: "Create an Account". If the form shows a "contact your operator" message, or the API answers `PORTAL_REGISTRATION_DISABLED`, the operator must create the driver and send an invitation (evtivity-csms). The driver then follows "Accept an Invitation".
2. The email must be verified before an authenticated charge. Accepting an invitation also verifies it.
3. Sign in (`references/sign-in.md`, forgotten password too). With two-factor authentication (MFA), the driver enters a code after the password.
4. Optional MFA under Account > Security (`references/mfa.md`): one code method, passkeys and security keys, and ten recovery codes. To switch methods, disable MFA first (`MFA_ALREADY_ENABLED` otherwise). Disabling MFA or removing a passkey needs a code of a factor or a recovery code, never the password alone. When the operator requires MFA for drivers, the portal asks for the setup at sign-in.

Passwords follow the operator's password policy (Settings > Security > Passwords and Sessions, evtivity-configuration). By default: at least 12 characters with an uppercase letter, a lowercase letter and a number, no symbol required. The form lists the rules in effect. A password that misses one answers 400 `WEAK_PASSWORD`, whose `missing` list names the rules. An invitation link works once and expires after 7 days. A reset link is valid for 1 hour and signs the driver out on every device.

## Workflow 2: sign in through the API

```bash
EVTIVITY_API=http://localhost:7102
DRIVER_TOKEN=$(curl -s "$EVTIVITY_API/v1/portal/auth/login" \
  -H 'Content-Type: application/json' -H 'X-Client: mobile' \
  -d '{"email":"driver@evtivity.local","password":"driver123"}' | jq -r .token)
curl -s "$EVTIVITY_API/v1/portal/auth/me" -H "Authorization: Bearer $DRIVER_TOKEN"
```

- `X-Client: mobile` makes the API return `token` and `refreshToken` in the body. Without it the API sets browser cookies (the web portal path).
- With device attestation enabled, this header without an attestation token is refused with `ATTESTATION_FAILED`.
- `mfaRequired: true` means no token yet: complete `POST /v1/portal/auth/mfa/verify`. The access token lasts one hour: rotate with `POST /v1/portal/auth/refresh`. Auth rules: evtivity-api.

## Workflow 3: find a station and start a charge (`references/charging.md`, `references/station-page.md`, `references/location-detail.md`)

1. Entry: the station QR code (`/charge/:stationId/:evseId` or `/charge/:stationId`; a signed-in driver goes to `/start/:stationId`, a signed-out one to the guest page), or the Charge tab search (nearby within 10 miles with location access, else by name, ID or address).
2. On the station page check: online and not unavailable, and pricing (gross or net per the driver's Show prices choice) or a **Free charging** badge.
3. Select a connector tile with a startable status (**Available**, **Preparing**, **Plugged In** or **Unplug to Finish**). The portal runs a status check: if no cable is detected, it asks the driver to plug in.
4. Confirm the payment method. A paid tariff needs a saved card (Workflow 5).
5. **Start Charging** opens the session page with energy, estimated cost and duration. **Stop Charging** ends it, or it ends when the vehicle stops drawing power.
6. To hold a connector before arrival: `references/reservations.md`.

```bash
curl -s "$EVTIVITY_API/v1/portal/chargers/search?q=CS-001"
curl -s -X POST "$EVTIVITY_API/v1/portal/chargers/CS-001/evse/1/start" \
  -H "Authorization: Bearer $DRIVER_TOKEN" -H 'Content-Type: application/json' -d '{"paymentMethodId": 1}'
curl -s "$EVTIVITY_API/v1/portal/chargers/sessions/active" -H "Authorization: Bearer $DRIVER_TOKEN"
```

A start is refused: `references/start-problems.md` explains each message (no car detected, connector in use, fleet limit, offline station) and what happens to the hold. When the connection drops, the portal finds out whether charging started: never tell the driver to start twice.

Starting sends a real command to a station: confirm with the user on a live network, or use evtivity-simulator stations. A start at an unavailable station returns `409 STATION_UNAVAILABLE`. If the station rejects the start because of a transaction the CSMS does not know, the system stops it and retries once.

## Workflow 4: guest charging by QR (`references/guest-charging.md`, `references/guest-checkout.md`, `references/guest-session.md`)

1. The driver scans the QR code: `/charge/:stationId/:evseId` (one connector) or `/charge/:stationId` (pick one).
2. Free tariff: **Start Charging** starts at once. Paid tariff: **Pay with card** opens guest checkout with the provider's card form and shows the hold amount. The email address is required: the link to the running session and the receipt go there.
3. Card verification: Adyen can send the driver to the bank and back to `/payments/return`. Stripe guest checkout declines a card that requires 3D Secure. The test provider shows a **Test card** list.
4. The driver tracks the session at `/guest-session/:sessionToken`. Anyone with the URL can view it.

A start ends when the driver does not plug in before the time left on the page is over, or does not finish the payment step within 15 minutes. The hold is then cancelled. A cost above the hold is not charged. Guest sessions never appear in Activity.

## Workflow 5: payment methods (`references/payment-methods.md`)

Account > Payment Methods > **Create Payment Method**, enter the card, **Add Card**. The first card becomes the default. 3D Secure: an overlay (Stripe) or the bank page then `/payments/return` (Adyen). "Payment processing is not available at this time." means the operator has not selected a provider (evtivity-billing). After removing the default card, set a new default before a paid session.

## Workflow 6: RFID cards (`references/rfid-cards.md`)

Account > RFID Cards > **Add RFID Card**, enter the printed number (alphanumeric, 4 to 20 characters). It is active at once. Toggle off and confirm **Deactivate** to block a card. The portal never deletes cards. A number linked to another account is rejected.

## Workflow 7: history, receipts, statements and invoices (`references/activity.md`, `references/sessions.md`, `references/invoices.md`)

- Activity tab: pick the month, switch Cost, Energy or Distance, tap a session for its receipt. Monthly statement: `/activity/statement?month=YYYY-MM`. Report Issue on a receipt opens a support case with the session attached.
- API: `GET /v1/portal/sessions?month=YYYY-MM`, `GET /v1/portal/sessions/monthly-summary?month=YYYY-MM`, `GET /v1/portal/sessions/monthly-statement?month=YYYY-MM`, `GET /v1/portal/sessions/{id}`.
- Invoices (Account > Invoices): the driver's invoices and credit notes, including member invoices a fleet addresses to the driver, each with a PDF. API: `GET /v1/portal/invoices`, `GET /v1/portal/invoices/{id}`, `GET /v1/portal/invoices/{id}/pdf`.

## Workflow 8: vehicles, favorites and station watches (`references/vehicles.md`, `references/favorites.md`, `references/station-watches.md`)

- Vehicles: add make, model and optional year. The efficiency comes from a built-in table, else 3.5 mi/kWh. Distance = energy (kWh) x efficiency (mi/kWh).
- Favorites: the star on the station page. Favorites persist across devices.
- Station watches: **Notify me when free** appears only when no connector is available. A watch fires once, expires after 24 hours, and clears when the driver starts a charge there. Limit: 25 watches.

## Workflow 9: support cases (`references/support-cases.md`)

1. Best path: Activity > session > **Report Issue**, so the session is attached. Otherwise `/support` > **New Case**.
2. Pick a category, enter Subject and Description, **Submit Case**. The case gets a number such as CASE-00001.
3. Reply in the thread with **Send**. Drivers never see internal operator notes.
4. When the operator offers an AI first answer: `references/support-ask-ai.md`.

## Workflow 10: join a fleet by invitation (`references/fleet-invitations.md`)

- A fleet manager invites a driver by email; the driver opens the link, signs in or registers, and accepts on the Join a Fleet page. Pending invitations show in the portal until accepted, declined or expired.

## Account (`references/account.md`, `references/personal-info.md`, `references/notification-preferences.md`)

Personal Info (Edit Avatar: Create with Random, or Upload a JPEG, PNG or WebP under 1 MB; name, email, phone, language, timezone, theme, distance unit, Show prices), Security, Notification preferences, the notification bell, sign out.

## Legal documents (`references/legal-documents.md`)

The Terms of Service, the Privacy Policy and any document the operator added. Each is set to Show Only, Acknowledge or Accept in the CSMS; while one set to Acknowledge or Accept has a version the driver has not answered, the portal and app show the acceptance step and block other driver actions (RFID charging continues). Registration and guest checkout show the checkboxes. Legal Information in the account menu lists every document.

## Your data and account (`references/your-data.md`)

Download My Data (the driver's own records as JSON, 3 exports in 10 minutes, an email notice each time) and Delete Account (a fresh proof; refused while charging, with an open payment, an unpaid invoice or unsettled charges; prepaid credit is lost). Both stay available on the acceptance step.

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).
