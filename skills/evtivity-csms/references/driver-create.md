Generated from https://www.evtivity.com/docs/csms/driver-create. Do not edit.

# Create a Driver

Add a driver account in the CSMS, and see how email addresses and timezones are checked.

At the end the driver has an account in the CSMS.

## Before You Start

- You have the `drivers:write` permission.
- You know the driver's email address, if the driver will sign in to the driver portal.

## Create a Driver

1. Navigate to **Drivers** in the sidebar.
2. Click **Create Driver**.
3. Enter the driver's name, email, and phone number.
4. Optionally change the driver's language, timezone, and distance unit. They start at the driver defaults of [Settings > Company Info](https://www.evtivity.com/docs/csms/settings-company). The portal, notifications, and invoice PDFs use the language.
5. Optionally click **Edit Avatar** to give the driver an avatar. It is saved right after the driver is created.
6. Click **Create**.

![Create Driver form with the name, contact and language fields](https://www.evtivity.com/screenshots/csms/drivers-create.png)

## Email Uniqueness

Driver emails are case-insensitive and globally unique. `Alice@example.com` and `alice@example.com` are the same address, and only one driver row can hold either form. The CSMS normalizes email to lowercase on create and update. A duplicate returns `409 DUPLICATE_EMAIL`.

## Timezone

The timezone field accepts any IANA timezone name (`America/New_York`, `Europe/Berlin`, `Asia/Tokyo`). Unknown values are rejected with `400 VALIDATION_ERROR`. A driver created without a timezone, distance unit, or language (in the CSMS, through `POST /v1/drivers`, or by portal or app registration) gets the defaults of Settings > Company Info: `system.timezone`, `system.distanceUnit` and `system.driverLanguage`. `GET /v1/drivers/defaults` returns them. Portal and app registration send the language the visitor uses, so the company language applies only to a registration that sends none.

## Next Steps

- [Give a Driver Portal Access](https://www.evtivity.com/docs/csms/driver-portal-access)
- [Create, Import and Delete Tokens](https://www.evtivity.com/docs/csms/token-create)
- [Driver Page](https://www.evtivity.com/docs/csms/driver-page)
