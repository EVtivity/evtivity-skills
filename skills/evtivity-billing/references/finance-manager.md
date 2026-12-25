Generated from https://www.evtivity.com/docs/csms/finance-manager. Do not edit.

# Finance Manager

Give a user access to invoices, payments and finance reports.

At the end the user can work with invoices and payments, and with nothing else in the CSMS.

A Finance Manager is a CSMS user who works with invoices and payments, for example your accounting staff. It sees the finance pages and the records an invoice refers to, and nothing that controls charging. See [Finance](https://www.evtivity.com/docs/csms/finance) for what it does there.

## Before You Start

- You have the `users:write` permission.
- You have access to all sites.

## Create a Finance Manager

Only a user with access to all sites can give a user the **Finance Manager** role.

1. Click **Create User** on the **Users** page, or open a user and click **Edit** on the **Details** tab.
2. Choose the **Finance Manager** role. **Access** is set to **All sites** and cannot be changed. The form says "The Finance Manager role always has access to every site."
3. Click **Create** or **Save**.
4. Confirm it's you with a code of your second factor or a passkey, else your password.

![Create User form with the Finance Manager role and its permissions](https://www.evtivity.com/screenshots/csms/users-create-finance-manager.png)

The new user gets the role's default permissions and the invitation email. You get a security notice by email that you created a privileged user. When you give the role to an existing user, that user and you each get a security notice by email.

## Finance Manager Permissions

The **Finance Manager** role starts with these permissions, and a Finance Manager can hold no other:

| Permission | Allows |
|---|---|
| `invoices:read`, `invoices:write` | View every invoice and credit note, the finance cards on the Dashboard (without `dashboard:read`), generate, resend, and void invoices |
| `creditNotes:read`, `creditNotes:write` | Issue credit notes |
| `payments:read`, `payments:write` | View every payment, record, assign, refund, and reverse payments, and mark invoices paid |
| `reports:read`, `reports:write` | Generate, schedule, and download the [finance exports](https://www.evtivity.com/docs/csms/report-finance-exports) and the [Revenue report](https://www.evtivity.com/docs/csms/report-columns#revenue-report) |
| `sites:search`, `stations:search` | Search sites and stations in filters and pickers, with basic information only. No **Sites** or **Stations** page. |
| `sessions:read` | View the sessions an invoice bills |
| `drivers:read` | View the driver an invoice belongs to |
| `fleets:read`, `fleetBilling:read` | View fleets and their billing details |
| `audit:read` | View the audit log |

You can remove permissions on the user's **Permissions** tab. The tab offers only the permissions above, and the CSMS refuses any other with `FINANCE_ROLE_PERMISSION_NOT_ALLOWED`. A site list for a Finance Manager is refused with `FINANCE_ROLE_ALL_SITES_REQUIRED`. API keys of a Finance Manager are limited to the same permissions.

## What a Finance Manager Cannot Do

- Open the **Sites** or **Stations** pages, see station details, or control charging stations or Station Units, or start or stop sessions.
- See or change Load Management, smart charging, tariffs, or pricing groups.
- See or change RFID cards, driver accounts, fleet RFID cards, or fleet members.
- Add, delete, or set the default of a driver's saved credit cards, or pre-authorize a session through the API.
- Change settings, site payment settings, or payout accounts.
- See or change users, roles, or permissions.
- Generate station or session reports or NEVI Compliance reports. The **Reports** page offers only the finance exports and the Revenue report.

SSO never creates a Finance Manager: the **Finance Manager** role is not offered as the default role of users SSO creates, and the CSMS refuses it there.

## Next Steps

- [Finance](https://www.evtivity.com/docs/csms/finance)
- [Invoices](https://www.evtivity.com/docs/csms/invoices)
- [Payments](https://www.evtivity.com/docs/csms/payments)
