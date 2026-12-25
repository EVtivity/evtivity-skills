Generated from https://www.evtivity.com/docs/csms/driver-page. Do not edit.

# Driver Page

Every tab and card of the driver page, what it shows and which permission it needs.

Click any driver in the list to open the detail page. The default Details view edits the driver's name, email, phone, language, timezone, and distance unit. The page also shows the driver's **Reservations** and **Plug & Charge Contracts**.

Clear the email or phone field to remove it. A driver with portal access keeps an email address, because they sign in with it. Changing the email cancels any open invitation, password reset, and email verification link sent to the old address. The new address counts as unverified: a driver with portal access gets a verification link at the new address and can still sign in. A change of letter case only keeps the address verified.

![Details tab of a driver with the Edit button, the Billing card and the Billing Address card](https://www.evtivity.com/screenshots/csms/driver-detail.png)

## Avatar

Drivers set their own avatar in the [portal](https://www.evtivity.com/docs/portal/personal-info#avatar) or the [mobile app](https://www.evtivity.com/docs/mobile-app/guide/account-and-settings#avatar): a generated avatar or an uploaded photo. The CSMS shows it on the Drivers list, the fleet **Drivers** tab and the driver page. A driver without an avatar shows initials.

A user with the `drivers:write` permission can also set or remove a driver's avatar, for example to remove an unsuitable photo: click **Edit** on the **Details** tab and click **Edit Avatar** in the form. The change is saved at once, apart from the form's **Save**, and recorded in the driver's **History**. The driver gets no notice and can set a new avatar. Without `drivers:write`, the avatar is read-only. Erasing a driver deletes the avatar.

The editor has two ways to set an avatar. **Create** makes a generated avatar with **Random**, where **Hair or Headwear**, **Glasses** and **Facial Hair** offer **None**. **Upload** takes a JPEG, PNG or WebP image smaller than 1 MB. The image is cropped to a square and scaled to at most 512 x 512 pixels. **Remove Avatar** asks for a confirmation. Uploads need [storage](https://www.evtivity.com/docs/csms/settings-storage). The API is `PUT` and `DELETE /v1/drivers/:id/avatar`, with `POST /v1/drivers/:id/avatar/upload-url` and `POST /v1/drivers/:id/avatar/image` for an upload.

## Tokens

View and manage the driver's authentication tokens. The tab needs the `tokens:read` permission. Add new RFID cards or app-based tokens with `tokens:write` and `drivers:write`. Open a token to turn it on or off. See [Tokens](https://www.evtivity.com/docs/csms/tokens) for more details on token types and management.

![Tokens tab of a driver with the RFID cards and app tokens](https://www.evtivity.com/screenshots/csms/driver-tokens-tab.png)

## Payment Methods

View the driver's saved payment methods (credit/debit cards stored by the payment provider). Shows the credit card brand, last four digits, **Provider** (Stripe, Adyen, or Test provider), and the default credit card. Drivers manage their credit cards in the portal and the mobile app.

Operators can also add a credit card for a driver with **Create Payment Method**, set the default with **Set as default**, and delete a credit card. The credit card form is the active provider's. When the credit card issuer asks for 3D Secure with Adyen, the issuer's page opens. The browser then returns to the dashboard's `/payments/return` page, which saves the credit card and goes back to the driver.

These actions need `payments:write`. A [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager) cannot change a driver's credit cards, even with `payments:write`.

![Driver payment methods](https://www.evtivity.com/screenshots/csms/driver-payment-methods-tab.png)

## Vehicles

View the driver's registered vehicles. Vehicles are used to estimate miles driven based on energy consumed and the vehicle's efficiency rating. The system includes a lookup table of common EV models with their mi/kWh efficiency values.

Each vehicle can have a **Color** and a **Body Type** (**Sedan**, **Hatchback**, **SUV**, **Pickup Truck**, **Van**, **Box Truck**, **Bus** or **Semi Truck**). Set them when you add or edit a vehicle, or choose **Not Set** to remove one. The [site layout](https://www.evtivity.com/docs/csms/site-layout) draws the driver's car in this color and shape while the driver charges.

![Vehicles tab of a driver with the registered vehicles](https://www.evtivity.com/screenshots/csms/driver-vehicles-tab.png)

## Sessions

View all charging sessions for this driver. Click a column header to sort.

![Sessions tab of a driver with the list of charging sessions](https://www.evtivity.com/screenshots/csms/driver-sessions-tab.png)

## Authorize Log

Cross-token forensic view filtered to this driver: every OCPP Authorize attempt the CSMS has seen where the matched driver is this one. Useful for diagnosing why a specific driver's RFID card was rejected, for example **Expired** or **Already Charging**, regardless of which of their RFID cards was tapped. Same underlying data as the global **/tokens/authorize-log** page.

![Driver authorize log](https://www.evtivity.com/screenshots/csms/driver-authorize-log-tab.png)

## Pricing

Assign a driver-specific pricing group. Driver-level pricing takes the highest priority in the tariff resolution chain, applying at all stations regardless of station or site pricing. See [Pricing](https://www.evtivity.com/docs/csms/pricing) for the full priority system.

![Pricing tab of a driver with the assigned pricing group](https://www.evtivity.com/screenshots/csms/driver-pricing-tab.png)

## Legal

The **Legal** tab shows the driver's answers to the [legal documents](https://www.evtivity.com/docs/csms/legal-documents). It shows to users with the `legalDocuments:read` permission who can open the driver page.

**Legal Documents** lists each active document, in the order drivers see them. It shows the **Current Version** and the driver's **Last Answer**, for example "Accepted version 2 on 2026-12-05 09:30". The **Status** is one of these:

- **Up to Date**: the driver answered the current version, or an earlier version that still counts because the later versions were minor changes.
- **Owed**: the driver must answer before they can use the portal or the app again. Charging with an RFID card continues. A document set to **Accept It** is owed while the driver only acknowledged it.
- **Not Required**: drivers only see this document, or it has no published version yet. **Current Version** then shows **Not published**.

**Acceptance History** lists every answer, newest first: **Time**, **Document**, **Version**, **Answer** (**Accepted** or **Acknowledged**), **Where** (**Registration**, **Driver Portal** or **Mobile App**), **IP Address** and **User Agent**. The IP address and user agent show only to users with access to every site. Other users see a dash. Answers to an archived document stay in the history with an **Archived** badge. Records never change.

![Driver Legal tab](https://www.evtivity.com/screenshots/csms/driver-legal-tab.png)
