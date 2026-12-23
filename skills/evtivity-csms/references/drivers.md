Generated from https://www.evtivity.com/docs/csms/drivers. Do not edit.

# Drivers

Manage driver accounts, tokens, vehicles, and notification preferences.

## Overview

Drivers are EV owners who charge at your stations. Each driver has an account with authentication tokens, vehicles, payment methods, and notification preferences. Drivers can self-register through the portal or be created by operators in the CSMS.

![Drivers list](https://www.evtivity.com/screenshots/csms/drivers-list.png)

## Create a Driver

1. Navigate to **Drivers** in the sidebar.
2. Click **Create Driver**.
3. Enter the driver's name, email, and phone number.
4. Optionally change the driver's language, timezone, and distance unit. They start at the driver defaults of [Settings > Company Info](https://www.evtivity.com/docs/csms/settings-company). The portal, notifications, and invoice PDFs use the language.
5. Optionally click **Edit Avatar** to give the driver an avatar. It is saved right after the driver is created.
6. Click **Create**.

![Create driver](https://www.evtivity.com/screenshots/csms/drivers-create.png)

## Driver Detail

Click any driver in the list to open the detail page. The default Details view edits the driver's name, email, phone, language, timezone, and distance unit. The page also shows the driver's **Reservations** and **Plug & Charge Contracts**.

Clear the email or phone field to remove it. A driver with portal access keeps an email address, because they sign in with it. Changing the email cancels any open invitation, password reset, and email verification link sent to the old address. The new address counts as unverified: a driver with portal access gets a verification link at the new address and can still sign in. A change of letter case only keeps the address verified.

![Driver detail](https://www.evtivity.com/screenshots/csms/driver-detail.png)

### Avatar

Drivers set their own avatar in the [portal](https://www.evtivity.com/docs/portal/account#avatar) or the [mobile app](https://www.evtivity.com/docs/mobile-app/guide/account-and-settings#avatar): a generated avatar or an uploaded photo. The CSMS shows it on the Drivers list, the fleet **Drivers** tab and the driver page. A driver without an avatar shows initials.

A user with the `drivers:write` permission can also set or remove a driver's avatar, for example to remove an unsuitable photo: click **Edit** on the **Details** tab and click **Edit Avatar** in the form. The change is saved at once, apart from the form's **Save**, and recorded in the driver's **History**. The driver gets no notice and can set a new avatar. Without `drivers:write`, the avatar is read-only. Erasing a driver deletes the avatar.

The editor has **Create** (a generated avatar with **Random**, where **Hair or Headwear**, **Glasses** and **Facial Hair** offer **None**) and **Upload** (a JPEG, PNG or WebP image smaller than 1 MB, cropped to a square and scaled to at most 512 x 512 pixels). **Remove Avatar** asks for a confirmation. Uploads need [storage](https://www.evtivity.com/docs/csms/settings-storage). The API is `PUT` and `DELETE /v1/drivers/:id/avatar`, with `POST /v1/drivers/:id/avatar/upload-url` and `POST /v1/drivers/:id/avatar/image` for an upload.

### Tokens

View and manage the driver's authentication tokens. The tab needs the `tokens:read` permission. Add new RFID cards or app-based tokens with `tokens:write` and `drivers:write`. Open a token to turn it on or off. See [Tokens](https://www.evtivity.com/docs/csms/tokens) for more details on token types and management.

![Driver tokens](https://www.evtivity.com/screenshots/csms/driver-tokens-tab.png)

### Payment Methods

View the driver's saved payment methods (credit/debit cards stored by the payment provider). Shows the card brand, last four digits, **Provider** (Stripe, Adyen, or Test provider), and the default card. Drivers manage their cards in the portal and the mobile app.

Operators can also add a card for a driver with **Create Payment Method**, set the default with **Set as default**, and delete a card. The card form is the active provider's. When the card issuer asks for 3D Secure with Adyen, the issuer's page opens, and the browser returns to the dashboard's `/payments/return` page, which saves the card and goes back to the driver.

These actions need `payments:write`. A [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager) cannot change a driver's cards, even with `payments:write`.

![Driver payment methods](https://www.evtivity.com/screenshots/csms/driver-payment-methods-tab.png)

### Vehicles

View the driver's registered vehicles. Vehicles are used to estimate miles driven based on energy consumed and the vehicle's efficiency rating. The system includes a lookup table of common EV models with their mi/kWh efficiency values.

Each vehicle can have a **Color** and a **Body Type** (**Sedan**, **Hatchback**, **SUV**, **Pickup Truck**, **Van**, **Box Truck**, **Bus** or **Semi Truck**). Set them when you add or edit a vehicle, or choose **Not Set** to remove one. The [site layout](https://www.evtivity.com/docs/csms/site-layout) draws the driver's car in this color and shape while the driver charges.

![Driver vehicles](https://www.evtivity.com/screenshots/csms/driver-vehicles-tab.png)

### Sessions

View all charging sessions for this driver. Click a column header to sort.

![Driver sessions](https://www.evtivity.com/screenshots/csms/driver-sessions-tab.png)

### Invoices

Monthly invoices for the driver's charging sessions. The tab needs the `invoices:read` permission, and **Generate Invoice** needs `invoices:write`. Click **Generate Invoice** to aggregate the driver's completed, uninvoiced sessions over a date range into one invoice. The invoice has one line per session and tax rate, plus one line for each reservation cancellation or no-show fee charged in the range. Statuses: draft, issued, paid, void, credited. An invoice is created as paid when every session on it was already charged in full to the driver's card or prepaid balance (or cost nothing), and as issued when an amount is still open. Sessions billed to a fleet (charge on account) are left out: the fleet invoice bills them. See [Fleets](https://www.evtivity.com/docs/csms/fleets). When the fleet invoices each member, the tab also lists the driver's member invoices, each with a "Via" badge that names the fleet. See [Member Invoices](https://www.evtivity.com/docs/csms/fleet-invoices#member-invoices).

![Driver invoices](https://www.evtivity.com/screenshots/csms/driver-invoices-tab.png)

Click an invoice number to open the detail page, which shows the billed driver, line items linked to their sessions, and totals. From there you can print, download, or resend the invoice, record a payment, mark it paid, or issue a credit note. Every invoice is also on the [Invoices](https://www.evtivity.com/docs/csms/invoices) page. Only a draft invoice can be voided. **Print** prints the invoice PDF, the same file **Download** saves.

![Invoice detail](https://www.evtivity.com/screenshots/csms/invoice-detail.png)

#### Mark Paid and Credit Notes

An issued invoice is never changed. You record a payment or correct the invoice with these actions on the detail page:

- **Mark Paid** (needs `invoices:read` and `payments:write`) records money received outside EVtivity, such as a bank transfer, on an issued invoice. Enter the **Payment Date** and, optionally, the **Payment Reference**. EVtivity records one bank transfer payment of the outstanding amount, and the invoice moves to paid. For a partial payment, use **Record Payment**. See [Invoices](https://www.evtivity.com/docs/csms/invoices#record-a-payment-for-an-invoice).
- **Issue Credit Note** (needs `creditNotes:write`) cancels an issued or paid invoice in full. Enter the **Reason**. The credit note has its own number (`CN-YYYYMM-NNNN`), lists every line of the invoice with negative amounts, and names the invoice it credits. The invoice keeps its content and moves to credited, and its sessions can be invoiced again with the correct amounts. Reservation fees on it are not invoiced again. When the invoice was paid, refund the money outside EVtivity; the credit note says so. The driver gets the **Credit Note Issued** notification. An invoice can be credited once.

Only a draft invoice can be voided. EVtivity creates no draft invoices, so correct every issued invoice with a credit note. This follows the German GoBD rules for electronic records. The invoice history shows who marked an invoice paid or credited it.

The **History** section at the bottom of the detail page lists every change made to the invoice, with who made it and when. It starts collapsed. Click it to open it. It needs the `audit:read` permission and does not print.

![Invoice history, collapsed](https://www.evtivity.com/screenshots/csms/invoice-detail-history.png)

Invoice and credit note numbers have no gaps: a number is used only when the invoice is saved. The running number (NNNN) continues across months and does not restart each month.

#### Amounts and Tax

Invoice amounts are stated net, with the tax per rate, as EU invoices require:

- **Line items** - description, quantity, net unit price, **Tax Rate**, and **Net Amount**. The note "Unit prices and amounts exclude tax." appears below the table.
- **Totals** - **Subtotal (net)**, **Total Tax**, and the total.
- **Tax Summary** - one row per tax rate with **Tax Rate**, **Net Amount**, **Tax**, and **Gross Amount**.

The total always equals what the driver was charged. Invoices read the net amount and tax each session stored with its final cost, so a later tariff change never alters an invoice. Tax is rounded to the cent per session, as the driver was billed, so the tax of a rate can differ by a cent per session from the rate applied to the summed net amount.

A session billed across tariffs with split billing gets one line per tax rate, so tariffs with different rates are invoiced separately and still add up to the amount charged.

#### Language and PDF

**Download** produces a PDF in the driver's language (English, German, Spanish, Simplified Chinese, or Traditional Chinese), the language the driver chose in the portal or you set on the driver. Invoices without a driver render in English. Chinese PDFs use the Noto Sans CJK fonts installed in the API Docker image. Outside Docker (for example `npm run dev:api` on macOS) the fonts are missing, and those invoices render in English.

Every invoice and credit note PDF shows the PDF logo at the top and the PDF footer centered at the bottom of each page, as set in [Settings](https://www.evtivity.com/docs/csms/settings-company#pdf-branding). The "From" block shows the company name and address and the [invoice seller details](https://www.evtivity.com/docs/csms/settings-invoices#invoice-seller-details): VAT ID, tax number, registration number, and invoice contact. Empty fields are left out. The layout follows the driver's [invoice template](#invoice-template). An issued invoice keeps the seller details, bank details, logo, footer, and template it was issued with, so its PDF never changes.

### Authorize Log

Cross-token forensic view filtered to this driver: every OCPP Authorize attempt the CSMS has seen where the matched driver is this one. Useful for diagnosing why a specific driver's card was rejected (blocked / expired / concurrent_tx / no_credit) regardless of which of their cards was tapped. Same underlying data as the global **/tokens/authorize-log** page.

![Driver authorize log](https://www.evtivity.com/screenshots/csms/driver-authorize-log-tab.png)

### Pricing

Assign a driver-specific pricing group. Driver-level pricing takes the highest priority in the tariff resolution chain, applying at all stations regardless of station or site pricing. See [Pricing](https://www.evtivity.com/docs/csms/pricing) for the full priority system.

![Driver pricing](https://www.evtivity.com/screenshots/csms/driver-pricing-tab.png)

### Legal

The **Legal** tab shows the driver's answers to the [legal documents](https://www.evtivity.com/docs/csms/legal-documents). It shows to users with the `legalDocuments:read` permission who can open the driver page.

**Legal Documents** lists each active document, in the order drivers see them, with its **Current Version**, the driver's **Last Answer** (for example "Accepted version 2 on 2026-12-05 09:30") and its **Status**:

- **Up to Date**: the driver answered the current version, or an earlier version that still counts because the later versions were minor changes.
- **Owed**: the driver must answer before they can use the portal or the app again. Charging with an RFID card continues. A document set to **Accept It** is owed while the driver only acknowledged it.
- **Not Required**: drivers only see this document, or it has no published version yet. **Current Version** then shows **Not published**.

**Acceptance History** lists every answer, newest first: **Time**, **Document**, **Version**, **Answer** (**Accepted** or **Acknowledged**), **Where** (**Registration**, **Driver Portal** or **Mobile App**), **IP Address** and **User Agent**. The IP address and user agent show only to users with access to every site. Other users see n/a. Answers to an archived document stay in the history with an **Archived** badge. Records never change.

![Driver Legal tab](https://www.evtivity.com/screenshots/csms/driver-legal-tab.png)

### Driver Portal Access

Drivers you create in the CSMS have no portal password. The **Driver Portal Access** card on the Details view shows whether the driver can sign in to the portal:

- **Active**: the driver has a password and signs in like any self-registered driver. They reset it from the portal sign-in page.
- **Invited**: an invitation is open. The card shows when it expires.
- **Not invited**: the driver cannot sign in to the portal.

To give the driver portal access on their existing account:

1. Open the driver and confirm the email address is correct.
2. Click **Invite to Driver Portal**, then **Send Invite**.
3. The driver receives an email with a link to set a password. The link works once and expires after 7 days.

The driver keeps their sessions, tokens, payment methods, and invoices. If the link expires or the email is lost, click **Resend Invite**. Each new invitation replaces the earlier link. The button is disabled for an inactive driver or one without an email address, and needs the `drivers:write` permission.

A driver without a password cannot register a new account with the same email, sign in, or request a password reset. Only an invitation from the operator sets the first password, so knowing a driver's email is not enough to take over the account. Edit the email text on the **Notifications** page under the **Driver Portal Invite** event.

![Driver portal access](https://www.evtivity.com/screenshots/csms/driver-portal-access.png)

### Billing Address

The **Billing Address** card on the Details view holds the bill-to block of the invoices a fleet addresses to this driver. See [Member Invoices](https://www.evtivity.com/docs/csms/fleet-invoices#member-invoices).

1. Click **Edit** on the card.
2. Enter **Name on Invoice**, **Street**, **City**, **State or Region**, **Postal Code** and **Country**. Leave **Name on Invoice** empty to use the driver's first and last name. An empty field clears the stored value.
3. Click **Save**.

Drivers edit the same address in the portal and the mobile app. Editing it needs the `drivers:write` permission, and each change is recorded in the driver history with the fields that changed.

A driver without a billing address shows "No billing address. Invoices show the name and email." A missing address never blocks an invoice. The fleet's **Driver Invoices** table marks the driver with a **No Address** badge, and the portal and the app ask the driver to add one.

### Invoice Template

The **Invoice Template** card on the Details view picks the [invoice template](https://www.evtivity.com/docs/csms/settings-invoices#invoice-templates) of the driver's invoices and credit notes. **Default Template** uses the default template.

1. Pick a template in **Invoice Template**.
2. Click **Save**.

The card shows to users with the `settings.invoiceTemplates:read` permission. Changing it also needs `payments:write` and access to all sites. An archived template cannot be picked. Invoices already issued keep their template. Member invoices a fleet sends to the driver use the fleet's template. Each change is recorded in the driver history.

## Deactivating or Deleting a Driver

Deactivating a driver (toggling **Active** off on the Details tab) blocks the account from new charging activity but preserves all historical sessions, tokens, and audit rows. `DELETE /v1/drivers/:id` in the API performs a soft delete with the same effect: the driver is marked inactive, not removed.

Both actions deactivate every active RFID card or app token of the driver, because charging stations are authorized by the token's own status, not the driver's. Without this a deactivated driver could still charge by tapping a card issued earlier. Both actions also sign the driver out of the driver portal and the mobile app, and cancel any open invitation, password reset, and email verification link. An inactive driver cannot get a new token.

Reactivating the driver does **not** auto-reactivate the tokens. Tokens may have been deliberately revoked (stolen card, lost fob) before the driver was deactivated, and reactivating them blindly would override that intent. Reactivate individual tokens from the [Tokens](https://www.evtivity.com/docs/csms/tokens) page after reactivating the driver.

## Erasing a Driver's Personal Data

To honor a request to erase personal data (GDPR right to erasure), open the driver and click **Erase Driver** on the Details tab. Type the driver ID to confirm. The action cannot be undone and needs the `drivers:write` permission and access to every site.

The erasure removes the driver's name, email, phone, billing address, password, MFA, notification preferences, vehicles and saved payment methods (detached from the payment provider), and deactivates the tokens. The driver can no longer sign in. Sessions, payments, invoices and credit notes stay for accounting with the details they were issued with, and earlier audit entries are kept. The page then shows **Erased Driver**, and the driver can no longer be edited.

A driver with an active charging session cannot be erased until the session ends.

Drivers can also delete their own account in the portal or the mobile app. It runs the same erasure, with the driver named as the actor in the driver history. See [Your Data and Account](https://www.evtivity.com/docs/portal/your-data).

The driver's legal document answers stay after an erasure as evidence, without the IP address and user agent.

## Email Uniqueness

Driver emails are case-insensitive and globally unique. `Alice@example.com` and `alice@example.com` are the same address, and only one driver row can hold either form. The CSMS normalizes email to lowercase on create and update. A duplicate returns `409 DUPLICATE_EMAIL`.

## Timezone

The timezone field accepts any IANA timezone name (`America/New_York`, `Europe/Berlin`, `Asia/Tokyo`). Unknown values are rejected with `400 VALIDATION_ERROR`. A driver created without a timezone, distance unit, or language (in the CSMS, through `POST /v1/drivers`, or by portal or app registration) gets the defaults of Settings > Company Info: `system.timezone`, `system.distanceUnit` and `system.driverLanguage`. `GET /v1/drivers/defaults` returns them. Portal and app registration send the language the visitor uses, so the company language applies only to a registration that sends none.
