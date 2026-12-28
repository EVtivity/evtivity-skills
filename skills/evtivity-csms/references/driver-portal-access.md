Generated from https://www.evtivity.com/docs/csms/driver-portal-access. Do not edit.

# Give a Driver Portal Access

Invite a driver you created in the CSMS to sign in to the driver portal.

At the end the driver can sign in to the driver portal with their existing account.

## Before You Start

- You have the `drivers:write` permission.
- The driver is active and has an email address. To make a driver active again with their RFID cards, see [Reactivate a Driver](https://www.evtivity.com/docs/csms/driver-remove#reactivate-a-driver).

## Check the Access

Drivers you create in the CSMS have no portal password. The **Driver Portal Access** card on the Details view shows whether the driver can sign in to the portal:

- **Active**: the driver has a password and signs in like any self-registered driver. They reset it from the portal sign-in page.
- **Invited**: an invitation is open. The card shows when it expires.
- **Not invited**: the driver cannot sign in to the portal.

## Invite the Driver

1. Open the driver and confirm the email address is correct.
2. Click **Invite to Driver Portal**, then **Send Invite**.
3. The driver receives an email with a link to set a password. The link works once and expires after 7 days.

The driver keeps their sessions, tokens, payment methods, and invoices. If the link expires or the email is lost, click **Resend Invite**. Each new invitation replaces the earlier link. The button is disabled for an inactive driver or one without an email address, and needs the `drivers:write` permission. To invite a driver without an email address, first add one on the **Details** tab of the driver. Through the API, the answer is `DRIVER_EMAIL_REQUIRED`.

A driver without a password cannot register a new account with the same email, sign in, or request a password reset. Only an invitation from the operator sets the first password, so knowing a driver's email is not enough to take over the account. Edit the email text on the **Notifications** page under the **Driver Portal Invite** event.

![Driver portal access](https://www.evtivity.com/screenshots/csms/driver-portal-access.png)

## Next Steps

- [Driver Page](https://www.evtivity.com/docs/csms/driver-page)
- [Create a Driver](https://www.evtivity.com/docs/csms/driver-create)
- [Sign In](https://www.evtivity.com/docs/portal/sign-in)
