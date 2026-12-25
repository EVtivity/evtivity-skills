Generated from https://www.evtivity.com/docs/csms/driver-remove. Do not edit.

# Deactivate or Erase a Driver

Block a driver from charging, or erase the driver's personal data for good.

At the end the driver can no longer charge. After an erasure, the personal data is gone too.

## Before You Start

- You have the `drivers:write` permission.
- To erase a driver, you have access to all sites, and the driver has no active charging session.

## Deactivate a Driver

1. Open the driver and click **Edit** on the **Details** tab.
2. Turn off **Active**.
3. Click **Save**.

![Details tab of a driver with the Edit button, the Billing card and the Billing Address card](https://www.evtivity.com/screenshots/csms/driver-detail.png)

Deactivating a driver blocks the account from new charging activity but preserves all historical sessions, tokens, and audit rows. `DELETE /v1/drivers/:id` in the API performs a soft delete with the same effect: the driver is marked inactive, not removed.

Both actions deactivate every active RFID card or app token of the driver, because charging stations are authorized by the token's own status, not the driver's. Without this a deactivated driver could still charge by tapping an RFID card issued earlier. Both actions also sign the driver out of the driver portal and the mobile app, and cancel any open invitation, password reset, and email verification link. An inactive driver cannot get a new token.

## Reactivate a Driver

1. Open the driver and click **Edit** on the **Details** tab.
2. Turn on **Active**. **RFID cards and tokens to reactivate** lists the tokens that were revoked with the driver.
3. Check each token the driver may use again. None is checked at first.
4. Click **Save**.

The list needs the `tokens:write` permission. It never holds a token that was revoked by itself, such as a stolen RFID card. It also leaves out a token whose reason was changed or that moved to another driver. Tokens you do not check stay revoked, and you can reactivate them later on their own page. See [Tokens](https://www.evtivity.com/docs/csms/tokens).

Example: a driver has three RFID cards. You revoked one because it was lost, then deactivated the driver. When you make the driver active again, the list offers the other two.

## Erase the Personal Data of a Driver

Erase a driver to honor a request to erase personal data (GDPR right to erasure). The action cannot be undone and needs the `drivers:write` permission and access to every site.

1. Open the driver and select the **Details** tab.
2. Click **Erase Driver**.
3. Type the driver ID to confirm.

The erasure removes the driver's name, email, phone, billing address, password, two-factor authentication, notification preferences, vehicles and saved payment methods (detached from the payment provider), and deactivates the tokens. The driver can no longer sign in. Sessions, payments, invoices and credit notes stay for accounting with the details they were issued with, and earlier audit entries are kept. The page then shows **Erased Driver**, and the driver can no longer be edited.

A driver with an active charging session cannot be erased until the session ends.

Drivers can also delete their own account in the portal or the mobile app. It runs the same erasure, with the driver named as the actor in the driver history. See [Your Data and Account](https://www.evtivity.com/docs/portal/your-data).

The driver's legal document answers stay after an erasure as evidence, without the IP address and user agent.

## Next Steps

- [Token Page and Statuses](https://www.evtivity.com/docs/csms/token-page)
- [Driver Page](https://www.evtivity.com/docs/csms/driver-page)
- [Your Data and Account](https://www.evtivity.com/docs/portal/your-data)
