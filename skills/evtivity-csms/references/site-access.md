Generated from https://www.evtivity.com/docs/csms/site-access. Do not edit.

# Site Access Control

Limit a user to chosen sites, and what that user then sees.

Site access decides which sites a user can view and manage, along with everything at those sites.

## Before You Start

- You have the `users:write` permission.
- The sites exist in the CSMS.
- You have access to every site, or you give access to your own sites only.

## Access Modes

| Mode | Behavior |
|------|----------|
| All sites | User sees every site, including future ones, and every company-wide feature. |
| Specific sites | User sees only its assigned sites. This user is site-restricted. |
| Fleets | User sees only its assigned fleets and no site. This user is a fleet user. See [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users). |

A user with **Sites** access needs at least one site. The create form and the user page refuse it without one.

Site access uses a default-deny model. Users see nothing until granted access.

## Configure Site Access

1. On the user create or detail page, find the **Access** field.
2. Choose **All sites** for unrestricted access, or **Sites** and add the sites the user may see: search for a site to add it, and remove a site with the remove button next to its name.
3. Save.

![Create User form that asks for at least one site](https://www.evtivity.com/screenshots/csms/users-create-site-required.png)

The **Access** column of the Users list shows **All sites**, the number of sites, or the number of fleets of each user.

## What a Site-Restricted User Sees

A site-restricted user sees only data from its assigned sites:

- Sites, stations, sessions, transactions, and reservations
- Dashboard stats, charts, and map data
- Payments and session invoices for sessions at those sites
- Reports
- Support cases for stations or sessions at those sites
- Audit log rows for those sites and their stations, sessions, and reservations
- Load management, firmware campaigns, config templates, and smart charging templates that target those sites
- Station images, local auth lists, display messages, and OCPP commands
- Roaming locations, sessions, and CDRs at those sites
- Simulator stations at those sites
- SIMs with a confirmed attachment to a station of those sites, with their data from those periods only

Stations without a site are visible only to users with all-site access. A site-restricted user cannot create a station without a site or remove a station from its site. A simulator station it creates must name one of its sites.

Config and smart charging templates without a site target every site. A site-restricted user can view them but cannot edit, duplicate, push, or delete them.

Drivers, tokens, fleets, vendors, and roles are company-wide records. Every user with the permission sees them. Their sessions, reservations, and fleet stations show only the user's sites.

## Company-Wide Features

These features span every site and need all-site access:

- System settings: the **Company Info**, **Marketing**, **Legal Documents**, **Notification**, **Sustainability**, **Integrations & Features**, **Security**, **AI**, **Data Retention**, **System**, and **History** tabs of [Settings](https://www.evtivity.com/docs/csms/settings), and every change to a system setting
- The **System Information** dialog and the response cache flush
- Payment provider settings (provider, Stripe, and Adyen) and payment reconciliation
- Plug and Charge settings and trust store changes: provider settings, the local CA, CA certificate upload and delete, and the root certificate refresh
- Driver and fleet invoices, the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages, the finance cards on the Dashboard, and the finance exports
- Fleet billing and credit limits
- Changes to pricing groups, tariffs, and holidays, pricing group assignments of drivers and fleets, and the pricing audit
- Notification log, notification settings, notification templates, and test notifications
- Alert rules and station message templates
- Conformance runs
- Roaming partners and tariffs
- Access and worker logs
- Creating sites
- Importing, attaching, confirming, deactivating, reactivating, and deleting SIMs, and SIMs without a confirmed attachment to a station of the user's sites

A site-restricted user keeps the **Payment** (site configurations only), **API Keys**, **Firmware Campaign**, **Station Configurations**, **Smart Charging**, and **Conformance** tabs. With the permission to read system settings, the **Payment** tab also shows the **Prepaid RFID Cards** and **Invoices** sub-tabs read-only and opens on Prepaid Cards. They hold the company-wide **Low Credit Notice Threshold**, **Payment Terms (days)**, **Monthly Fleet Invoice Day**, and **Attach the PDF to Driver Invoice Emails**. A notice says that only users with access to all sites can change them. The **Invoice Seller Details** and **Invoice Payment Information** cards of the Invoices sub-tab are hidden.

The dashboard hides these controls from a site-restricted user. A page opened by its address shows **Access to Every Site Required** or returns to an allowed page. The API answers these requests as if the item does not exist (404). A route under a site, such as `/v1/sites/{id}/payment-config`, answers `404 SITE_NOT_FOUND` for a site outside the user's sites, the same as for a site that does not exist. Users with the read permission can still view pricing groups, tariffs, holidays, and notification templates.

## Reports

Each report and schedule stores the site scope of the user who created it:

- A report created by a user with all-site access covers every site, including stations without a site.
- A report created by a site-restricted user covers only stations at its sites. Stations without a site are left out. A site or station filter outside its sites returns 404.
- A site-restricted user sees, downloads, and manages only reports and schedules whose scope lies within its own sites. Reports and schedules of all-site users stay hidden from it.
- A scheduled report runs with the current access of the user who created it. It covers the stored scope narrowed to that user's current sites. When that user is inactive, deleted, or lost the permission to read reports, the run is skipped until the access returns.

## Manage Other Users

Every user can grant only the permissions it holds itself, directly or through its role's defaults. This applies to the **Permissions** tab and to the role of a new or edited user. A grant above your own permissions returns 403 `PERMISSIONS_EXCEED_OWN`.

A site-restricted user also has these limits:

- It sees and manages only users whose sites are all within its own sites.
- It cannot see or manage users with all-site access or users without a site.
- It cannot grant all-site access. The **All sites** option is hidden.
- It cannot see, create, or manage fleet users.
- It can assign only its own sites. The site picker lists only those sites.
- It cannot leave a user without a site. A new or edited user needs at least one site, and the form shows **At least one site must be selected**.

## Next Steps

- [Users](https://www.evtivity.com/docs/csms/users) to create a user and set the role
- [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users) to limit a user to fleets
