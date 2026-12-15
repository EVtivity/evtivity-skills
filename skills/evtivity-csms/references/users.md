Generated from https://www.evtivity.com/docs/csms/users. Do not edit.

# Users

Manage operator users with role-based access control, granular permissions, and site-level access restrictions.

## Overview

The Users page manages operator accounts that access the CSMS dashboard. Each user has a role (admin, operator, viewer, fleet manager, or finance manager), a set of granular permissions, and an access: every site, specific sites, or specific fleets.

![Users list](https://www.evtivity.com/screenshots/csms/users-list.png)

## Roles

| Role | Default Access |
|------|----------------|
| Admin | All 98 permissions. Full access to every page and setting. |
| Operator | Operational subset. No settings access, no user write permissions. |
| Viewer | Read-only access. |
| Fleet Manager | The permissions of a fleet user: view fleets, sessions, invoices, and payments, manage fleet RFID cards, and manage its own API keys. See [Fleet Users](#fleet-users). |
| Finance Manager | Invoices, credit notes, payments, and reports, plus read access to sessions, drivers, fleets, fleet billing, and the audit log, and the site and station search. See [Finance Manager](#finance-manager). |

Roles provide default permission sets. After creating a user, you can customize their individual permissions.

### Access by Role

The role decides which access a user can have:

| Role | Access | Permissions you can select |
|------|--------|----------------------------|
| Admin, Operator, Viewer, and custom roles | **All sites** or **Sites** | Every permission |
| Fleet Manager | **Fleets** only | Only the fleet user permissions (see [Fleet Users](#fleet-users)) |
| Finance Manager | **All sites** only | Only the finance permissions (see [Finance Manager](#finance-manager)) |

Fleets access is only for the Fleet Manager role, and the Fleet Manager role takes no other access. The **Fleet Manager** role is offered only while **Enable Fleet** is on. A user who already has it keeps it.

## Create a User

1. Navigate to **Users** in the sidebar.
2. Click **Create User**.
3. Fill in the user details:

| Field | Description |
|-------|-------------|
| First Name | Required |
| Last Name | Required |
| Email | Login email address (must be unique) |
| Mobile | Phone number for SMS notifications (optional) |
| Role | Admin, Operator, Viewer, Fleet Manager, or Finance Manager |
| Avatar | Optional. **Edit Avatar** opens the avatar editor. The avatar is saved right after the user is created. |

![Create user](https://www.evtivity.com/screenshots/csms/users-create.png)

4. Set **Access** (see below): **All sites**, **Sites** with at least one site, or **Fleets** for a [fleet user](#fleet-users). With **Sites** and no site added, **Create** shows "At least one site must be selected". **Access** stays disabled until you pick a role, because the role decides which access the user can have.

![Site access required](https://www.evtivity.com/screenshots/csms/users-create-site-required.png)
5. Click **Create**. The role's default permissions are copied to the new user. EVtivity emails the user an invitation with a link to set a password. The link expires after 24 hours.

## Permissions

EVtivity uses 98 granular permissions in `resource:action` format. Actions are `read` or `write`. The `sites` and `stations` resources also have `search`. Write permission implies read for the same resource, and read or write implies search.

### Page Permissions (74)

36 resources with read and write. Two of them, `sites` and `stations`, also have search:

| Resource | Controls Access To |
|----------|--------------------|
| dashboard | Dashboard page and stats |
| stations | Station list, detail, and commands |
| sims | SIM list and SIM pages |
| paymentTerminals | Payment terminals and their payments |
| sites | Site list and detail |
| sessions | Session list and detail |
| drivers | Driver list and detail. Driver names on RFID cards and linking a card to a driver also need it. |
| tokens | Tokens: the RFID card list and detail, the driver **Tokens** and **Authorize Log** tabs (read), adding, editing, importing, and deactivating cards (write) |
| fleets | Fleet management |
| fleetCards | RFID cards a fleet owns |
| fleetBilling | Manage Fleet Billing Profile: a fleet user edits its fleet billing profile and usage limits |
| fleetMembers | Manage Fleet Members: a fleet user invites and removes its fleet's members |
| reservations | Reservation management |
| support | Support case management |
| payments | The [Payments](https://www.evtivity.com/docs/csms/payments) page: recorded payments, credit card payments, and refunds (read), recording, assigning, refunding, and reversing payments, and Mark Paid (write) |
| invoices | The [Invoices](https://www.evtivity.com/docs/csms/invoices) page, invoice detail, PDF, and the finance cards on the Dashboard of a user without the dashboard permission (read), generating, resending, and voiding invoices (write) |
| creditNotes | Issuing a credit note (write, together with `invoices:read`). The read permission controls nothing on its own. |
| pricing | Pricing groups and tariffs |
| roaming | OCPI roaming management |
| smartCharging | Smart charging profiles |
| loadManagement | Load management |
| certificates | PnC certificate management |
| conformance | Conformance test runner |
| reports | Reports |
| sustainability | Sustainability and carbon data |
| notifications | Notification settings, history, and preferences |
| logs | Access and worker logs |
| securityEvents | Security events the stations report |
| users | User management |
| audit | Audit log |
| maintenance | Maintenance windows |
| aiAssistant | The AI assistant: read your own conversations (read), chat (write) |
| aiInsights | AI insights and their suggested actions |
| aiUsage | AI usage and cost |
| aiMcp | The MCP server for AI clients |
| legalDocuments | The legal documents, their versions and the drivers' acceptance records (read), adding, renaming, reordering and archiving documents, publishing a version and changing the driver requirement (write) |

### Site and Station Search

`sites:search` and `stations:search` let a user find sites and stations in the search pickers of filters and forms, without the **Sites** or **Stations** page. In the permission editor, the **Sites** and **Stations** rows have a **Search** checkbox beside **Read** and **Write**. While the row's **Read** or **Write** is checked, **Search** shows checked and cannot be changed.

A search returns basic information only:

| Permission | A result shows |
|---|---|
| `sites:search` | The site's ID, name, and full address |
| `stations:search` | The station ID, model, online status, and site name |

A search permission opens no **Sites** or **Stations** page, tab, or link, and the sidebar does not show them. The search covers only the sites the user can access. Fleet users cannot hold it. Only the **Finance Manager** role starts with the search permissions. Other roles search through their `sites:read` and `stations:read`.

### Settings Permissions (24)

12 settings tabs with read and write, controlling access to individual Settings page tabs (e.g., `settings.system:read`, `settings.notification:write`). Every AI setting, a site's monthly AI token budget included, also needs `settings.ai:write` to change, and the bus depot interface switch needs `settings.integrations:write`, in the CSMS and through the API.

### What You See Without a Permission

The CSMS shows each user only what its permissions allow:

- A page you cannot read is not in the sidebar. Opened by its address, it shows **No Access** and a **Back to Dashboard** button. A company-wide page opened by a user restricted to some sites shows **Access to Every Site Required**.
- A button or control that creates, changes, deletes, uploads or sends a command shows only when you hold the permission its action needs. A user with read access only, such as a Viewer, a fleet user or a Finance Manager, sees the data without these controls.
- A link to a page you cannot open shows as plain text, and a table row of such a record does not open.
- A search picker (for example the site, station, driver or user search in a form or filter) lists records only when you can open its list page. A site or station picker also lists records when you hold `sites:search` or `stations:search`, with basic information only. Otherwise the picker and its field are hidden. Its results open in a list that floats above the dialog or card around it.
- The **Sessions** tab of a station or a site needs `sessions:read`. The **Local Auth List** tab of a station needs `tokens:read` as well as `stations:read`.
- Refreshing a connector status or a station's SIM data needs `stations:read`. It is refused to a role that cannot hold `stations:write`, and the CSMS hides these buttons from such a user.

The API checks the same permissions.

## Customize Permissions

1. Open the user detail page.
2. Open the **Permissions** tab and click **Edit**.
3. Check or uncheck individual permissions.
4. Click **Save**.

![User detail](https://www.evtivity.com/screenshots/csms/user-detail.png)

Users cannot edit their own permissions. Another user with the `users:write` permission can change them, but only within the permissions it holds itself (see [Manage Other Users](#manage-other-users)).

Operators can manage their SMS notification preferences from the **Notifications** tab of their [Profile](https://www.evtivity.com/docs/csms/profile).

## Avatars

The Users list and each user page show the user's avatar, or initials when the user has none. Each user sets their own avatar on their [Profile](https://www.evtivity.com/docs/csms/profile#avatar).

A user with the `users:write` permission can also set or remove another user's avatar: open the user, click **Edit** on the **Details** tab, and click **Edit Avatar** in the form. The change is saved at once, apart from the form's **Save**, and recorded in the user's **History**. A site-restricted user changes only the avatars of users they may manage. Without `users:write`, avatars are read-only. The avatar editor works as on the [Profile](https://www.evtivity.com/docs/csms/profile#avatar) page. The API is `PUT` and `DELETE /v1/users/:id/avatar`, with `POST /v1/users/:id/avatar/upload-url` and `POST /v1/users/:id/avatar/image` for an upload.

## Security Tab

The **Security** tab of a user page shows the user's second factor and API keys. It appears only when you hold every permission of that user. Changes need the `users:write` permission.

![User detail, Security tab](https://www.evtivity.com/screenshots/csms/user-detail-security.png)

- **Multi-Factor Authentication** - shows whether the user signs in with a second factor. **Reset MFA** turns the second factor off, removes the user's passkeys and recovery codes, and signs the user out everywhere, after a confirmation. API keys keep working. The user then signs in with the password alone and can set up MFA again. When [Require MFA](https://www.evtivity.com/docs/csms/settings#mfa) covers the user's role, the user sets up MFA at the next sign-in. The user gets a security notice by email. You confirm it is you before the reset, with your own second factor, or your password when you have none.
- **API Keys** - lists the user's active API keys with their name, key suffix, created, last used, and expiry dates. **Revoke** ends a key the user no longer needs or that may have leaked, after a confirmation.

## Your Own Account

Opening your own user opens your [Profile](https://www.evtivity.com/docs/csms/profile). You cannot reset your own MFA or change your own role, status, site access or permissions. Your own email and phone number never change on the Users page: change your phone number on your Profile, and ask another admin to change your email address.

## Sessions and Sign-In

- Signing out ends the session at once. A password change, an MFA change, a role or permission change, and deactivation also end every session of the user at once.
- Deactivating or deleting a user also revokes the user's API keys and every emailed link (invitation and password reset).
- A password reset link works once.
- Repeated failed sign-ins lock the account for a growing delay: 30 seconds after 5 failures in a row, doubling with each further failure up to 15 minutes. Repeated wrong MFA codes lock the same way. A successful sign-in resets the count.
- MFA codes can be resent at most 5 times in 15 minutes.
- With [Single Sign-On](https://www.evtivity.com/docs/csms/settings#single-sign-on) enabled, accounts created through SSO have no password. They cannot sign in with a password, reset it, or change it.

## Site Access Control

Site access decides which sites a user can view and manage, along with everything at those sites.

### Access Modes

| Mode | Behavior |
|------|----------|
| All sites | User sees every site, including future ones, and every company-wide feature. |
| Specific sites | User sees only its assigned sites. This user is site-restricted. |
| Fleets | User sees only its assigned fleets and no site. This user is a fleet user. See [Fleet Users](#fleet-users). |

A user with **Sites** access needs at least one site. The create form and the user page refuse it without one.

### Configure Site Access

1. On the user create or detail page, find the **Access** field.
2. Choose **All sites** for unrestricted access, or **Sites** and add the sites the user may see: search for a site to add it, and remove a site with the remove button next to its name.
3. Save.

The **Access** column of the Users list shows **All sites**, the number of sites, or the number of fleets of each user.

### What a Site-Restricted User Sees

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

### Company-Wide Features

These features span every site and need all-site access:

- System settings: the **Company Info**, **Marketing**, **Legal Documents**, **Notification**, **Sustainability**, **Integrations & Features**, **Security**, **AI**, and **History** tabs of [Settings](https://www.evtivity.com/docs/csms/settings), and every change to a system setting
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

A site-restricted user keeps the **Payment** (site configurations only), **API Keys**, **Firmware Campaign**, **Station Configurations**, **Smart Charging**, and **Conformance** tabs. With the permission to read system settings, the **Payment** tab also shows the **Prepaid Cards** and **Invoices** sub-tabs read-only and opens on Prepaid Cards. They hold the company-wide **Low Credit Notice Threshold**, **Payment Terms (days)**, **Monthly Fleet Invoice Day**, and **Attach the PDF to Driver Invoice Emails**. A notice says that only users with access to all sites can change them. The **Invoice Seller Details** and **Invoice Payment Information** cards of the Invoices sub-tab are hidden.

The dashboard hides these controls from a site-restricted user. A page opened by its address shows **Access to Every Site Required** or returns to an allowed page. The API answers these requests as if the item does not exist (404). Users with the read permission can still view pricing groups, tariffs, holidays, and notification templates.

### Reports

Each report and schedule stores the site scope of the user who created it:

- A report created by a user with all-site access covers every site, including stations without a site.
- A report created by a site-restricted user covers only stations at its sites. Stations without a site are left out. A site or station filter outside its sites returns 404.
- A site-restricted user sees, downloads, and manages only reports and schedules whose scope lies within its own sites. Reports and schedules of all-site users stay hidden from it.
- A scheduled report runs with the current access of the user who created it. It covers the stored scope narrowed to that user's current sites. When that user is inactive, deleted, or lost the permission to read reports, the run is skipped until the access returns.

### Manage Other Users

Every user can grant only the permissions it holds itself, directly or through its role's defaults. This applies to the **Permissions** tab and to the role of a new or edited user. A grant above your own permissions returns 403 `PERMISSIONS_EXCEED_OWN`.

A site-restricted user also has these limits:

- It sees and manages only users whose sites are all within its own sites.
- It cannot see or manage users with all-site access or users without a site.
- It cannot grant all-site access. The **All sites** option is hidden.
- It cannot see, create, or manage fleet users.
- It can assign only its own sites. The site picker lists only those sites.
- It cannot leave a user without a site. A new or edited user needs at least one site, and the form shows **At least one site must be selected**.

## Fleet Users

A fleet user is a CSMS user who manages one or more fleets, for example the fleet manager of a company whose drivers charge at your stations. It sees only its assigned fleets and no site, station, driver, or setting outside them.

### Create a Fleet User

Only a user with access to all sites creates or edits fleet users, and only while **Enable Fleet** is on (see [Fleet](https://www.evtivity.com/docs/csms/settings#fleet)).

1. Click **Create User** on the **Users** page, or open a user and click **Edit** on the **Details** tab.
2. Choose the **Fleet Manager** role. This sets **Access** to **Fleets**. **Access** stays **Fleets** while the role is Fleet Manager. Choosing another role sets **Access** back to **Sites** and clears the fleets.
3. Search for each fleet the user manages and add it to the list. Remove a fleet with its remove button.
4. Click **Create** or **Save**.

Creating a fleet user asks you to confirm it's you (your password or a second factor), because the **Fleet Manager** role can create API keys. The new user gets the fleet manager invitation email with a link to set the password; **Resend Invite** sends a new one. See [Set Up a Fleet Manager](https://www.evtivity.com/docs/guides/fleet-manager-setup).

The **Fleet Manager** role holds every permission a fleet user can have:

| Permission | Allows |
|------------|--------|
| `fleets:read` | View the assigned fleets |
| `sessions:read` | View the sessions billed to the fleet |
| `payments:read` | View session costs and the credit limit |
| `invoices:read` | View fleet invoices, their credit notes, and the preview of the next fleet invoice |
| `fleetCards:read`, `fleetCards:write` | View and manage the fleet's RFID cards, their usage limits and where they charge |
| `fleetMembers:read`, `fleetMembers:write` | Manage Fleet Members: view the fleet's invitations, invite drivers and remove members |
| `fleetBilling:write` | Manage Fleet Billing Profile: edit the fleet's invoice contacts, company name and address, VAT ID or tax number, invoice language, and the fleet's usage limits |
| `settings.apiKeys:read`, `settings.apiKeys:write` | View, create, and revoke its own API keys |

A fleet user cannot hold any other permission. The **Permissions** tab offers only these, and the CSMS refuses any other with `FLEET_USER_PERMISSION_NOT_ALLOWED`. Remove `payments:read` to hide costs and the credit limit from a fleet user, and `invoices:read` to hide its fleet invoices.

The **Fleet Manager** role starts with every permission above except `fleetBilling:write`. Grant it on the user's **Permissions** tab to let the fleet manager edit its fleet's billing profile.

The **Users** list names each fleet user's fleets in the **Access** column. Filter it by **Access** to show only fleet users or only site users. A fleet's **Fleet Managers** tab lists its fleet users (see [Fleet Managers](https://www.evtivity.com/docs/csms/fleets#fleet-managers)).

SSO never creates a fleet user: the **Fleet Manager** role is not offered as the default role of users SSO creates, and the CSMS refuses it there.

### What a Fleet User Sees

The sidebar shows only **Dashboard**, **Fleets** and **Settings**. A fleet user lands on the Dashboard, which shows only the [fleet cards and charts](https://www.evtivity.com/docs/csms/dashboard#fleets) of its fleets, with the fleet charts shown by default. The Fleets page lists the assigned fleets. On each fleet the user sees these tabs, all read-only except **RFID Cards**:

- **Details** - the fleet name and description. The fleet cannot be edited or deleted.
- **Sessions** - the sessions billed to the fleet account, at every site. Clicking a session shows its details, with the label of the fleet RFID card it used. Costs show only with `payments:read`.
- **Vehicles** - the fleet's vehicles, without their VIN.
- **Drivers** - the names of the fleet members, without contact details. With `fleetMembers:write`, the user invites drivers, revokes invitations and removes members (see [Invite a Driver](https://www.evtivity.com/docs/csms/fleets#invite-a-driver)).
- **Billing** - with `invoices:read`, the preview of the next fleet invoice and the fleet invoices and their credit notes, and with `payments:read`, the credit limit. No billing setting can be changed. The exception: with `fleetBilling:write`, the billing profile can be edited: the invoice contacts, company name and address, VAT ID or tax number, and invoice language, and so can the [usage limits](https://www.evtivity.com/docs/csms/fleets#usage-limits).
- **RFID Cards** - the fleet's RFID cards. See [RFID Cards](https://www.evtivity.com/docs/csms/fleets#rfid-cards).

**Settings** shows only the **API Keys** tab. A fleet user has no AI assistant or AI support: its **Profile** shows no **Chatbot AI** or **Support AI** tab, and the API does not offer it the personal AI settings.

Deleting a fleet signs its fleet users out. Each gets a row in its **History** naming the fleet it lost, and keeps its other fleets when it signs in again.

While **Enable Fleet** is off, a fleet user sees one page saying "Fleet management is turned off. Contact your operator." on every page except its profile, and the API answers it `FLEET_DISABLED`. Its pages come back once **Enable Fleet** is on again.

A fleet user with no fleet left, because its fleet was deleted, its last fleet was removed, or it was created without one, sees one page saying "No fleets are assigned to you. Contact your operator." and keeps its profile and API keys. The API answers its fleet requests `FLEET_USER_NO_FLEETS`. Its pages come back once a fleet is assigned.

Fleet users see when and where their fleet's members charged. Inform your fleet members of this as your local privacy law requires.

### Fleet User API Keys

A fleet user creates and revokes its own API keys under **Settings** > **API Keys**. Each key carries the fleet user's fleets and can hold only the permissions above, so a key reaches the same fleets and data as the fleet user and nothing more.

## Finance Manager

A Finance Manager is a CSMS user who works with invoices and payments, for example your accounting staff. It sees the finance pages and the records an invoice refers to, and nothing that controls charging. See [Finance](https://www.evtivity.com/docs/csms/finance) for what it does there.

### Create a Finance Manager

Only a user with access to all sites can give a user the **Finance Manager** role.

1. Click **Create User** on the **Users** page, or open a user and click **Edit** on the **Details** tab.
2. Choose the **Finance Manager** role. **Access** is set to **All sites** and cannot be changed. The form says "The Finance Manager role always has access to every site."
3. Click **Create** or **Save**.
4. Confirm it's you with a code of your second factor or a passkey, else your password.

The new user gets the role's default permissions and the invitation email. You get a security notice by email that you created a privileged user. When you give the role to an existing user, that user and you each get a security notice by email.

### Finance Manager permissions

The **Finance Manager** role starts with these permissions, and a Finance Manager can hold no other:

| Permission | Allows |
|---|---|
| `invoices:read`, `invoices:write` | View every invoice and credit note, the finance cards on the Dashboard (without `dashboard:read`), generate, resend, and void invoices |
| `creditNotes:read`, `creditNotes:write` | Issue credit notes |
| `payments:read`, `payments:write` | View every payment, record, assign, refund, and reverse payments, and mark invoices paid |
| `reports:read`, `reports:write` | Generate, schedule, and download the [finance exports](https://www.evtivity.com/docs/csms/reports#finance-exports) |
| `sites:search`, `stations:search` | Search sites and stations in filters and pickers, with basic information only. No **Sites** or **Stations** page. |
| `sessions:read` | View the sessions an invoice bills |
| `drivers:read` | View the driver an invoice belongs to |
| `fleets:read`, `fleetBilling:read` | View fleets and their billing details |
| `audit:read` | View the audit log |

You can remove permissions on the user's **Permissions** tab. The tab offers only the permissions above, and the CSMS refuses any other with `FINANCE_ROLE_PERMISSION_NOT_ALLOWED`. A site list for a Finance Manager is refused with `FINANCE_ROLE_ALL_SITES_REQUIRED`. API keys of a Finance Manager are limited to the same permissions.

### What a Finance Manager cannot do

- Open the **Sites** or **Stations** pages, see station details, or control charging stations or Station Units, or start or stop sessions.
- See or change Load Management, smart charging, tariffs, or pricing groups.
- See or change RFID cards, driver accounts, fleet RFID cards, or fleet members.
- Add, delete, or set the default of a driver's saved credit cards, or pre-authorize a session through the API.
- Change settings, site payment settings, or payout accounts.
- See or change users, roles, or permissions.
- Generate station or session reports or NEVI Compliance reports. The **Reports** page offers only the finance exports.

SSO never creates a Finance Manager: the **Finance Manager** role is not offered as the default role of users SSO creates, and the CSMS refuses it there.

## API Keys

API keys authenticate programmatic access to the CSMS API. Each key inherits the creating user's permissions and site access.

1. Navigate to **Settings > API Keys**.
2. Click **Create API Key**.
3. Enter a name and optionally restrict to a subset of the creating user's permissions.
4. Copy the generated key. It is shown only once.

API keys use the same permission and site access model as the user who created them. Revoking a user's permissions or site access immediately affects their API keys.

API keys cannot use the account routes of the signed-in user: profile, password, MFA, notification preferences, and personal AI configuration. These answer 403 `SESSION_REQUIRED`.

Creating a key, or widening the permissions of a key, asks you to confirm first with a code of your current second factor or a passkey, else your current password. See [API Keys](https://www.evtivity.com/docs/csms/settings#api-keys).
