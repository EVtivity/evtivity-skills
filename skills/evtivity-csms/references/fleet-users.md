Generated from https://www.evtivity.com/docs/csms/fleet-users. Do not edit.

# Fleet Users

Give a fleet customer access to its own fleet only.

A fleet user is a CSMS user who manages one or more fleets, for example the fleet manager of a company whose drivers charge at your stations. It sees only its assigned fleets and no site, station, driver, or setting outside them.

## Create a Fleet User

Only a user with access to all sites creates or edits fleet users, and only while **Enable Fleet** is on (see [Fleet](https://www.evtivity.com/docs/csms/settings-integrations#fleet)).

1. Click **Create User** on the **Users** page, or open a user and click **Edit** on the **Details** tab.
2. Choose the **Fleet Manager** role. This sets **Access** to **Fleets**. **Access** stays **Fleets** while the role is Fleet Manager. Choosing another role sets **Access** back to **Sites** and clears the fleets.
3. Search for each fleet the user manages and add it to the list. Remove a fleet with its remove button.
4. Click **Create** or **Save**.

Creating a fleet user asks you to confirm it's you (your password or a second factor), because the **Fleet Manager** role can create API keys. The new user gets the fleet manager invitation email with a link to set the password; **Resend Invite** sends a new one. See [Set Up a Fleet Manager](https://www.evtivity.com/docs/setup/fleet-manager-setup).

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

A fleet user cannot hold any other permission. The **Permissions** tab offers only these, and the CSMS refuses any other with `FLEET_USER_PERMISSION_NOT_ALLOWED`. Remove `invoices:read` to hide the fleet invoices from a fleet user. Remove `payments:read` to hide costs, the credit limit and the fleet invoices.

The **Fleet Manager** role starts with every permission above except `fleetBilling:write`. Grant it on the user's **Permissions** tab to let the fleet manager edit its fleet's billing profile.

The **Users** list names each fleet user's fleets in the **Access** column. Filter it by **Access** to show only fleet users or only site users. A fleet's **Fleet Managers** tab lists its fleet users (see [Fleet Managers](https://www.evtivity.com/docs/csms/fleets#fleet-managers)).

SSO never creates a fleet user: the **Fleet Manager** role is not offered as the default role of users SSO creates, and the CSMS refuses it there.

## What a Fleet User Sees

The sidebar shows only **Dashboard**, **Fleets** and **Settings**. A fleet user lands on the Dashboard, which shows only the [fleet cards and charts](https://www.evtivity.com/docs/csms/dashboard#fleets) of its fleets, with the fleet charts shown by default. The Fleets page lists the assigned fleets. On each fleet the user sees these tabs, all read-only except **RFID Cards**:

- **Details** - the fleet name and description. The fleet cannot be edited or deleted.
- **Sessions** - the sessions billed to the fleet account, at every site. Clicking a session shows its details, with the label of the fleet RFID card it used. Costs show only with `payments:read`.
- **Vehicles** - the fleet's vehicles, without their VIN.
- **Drivers** - the names of the fleet members, without contact details. With `fleetMembers:write`, the user invites drivers, revokes invitations and removes members (see [Invite a Driver](https://www.evtivity.com/docs/csms/fleets#invite-a-driver)).
- **Billing** - with `payments:read`, the credit limit. With `payments:read` and `invoices:read`, also the preview of the next fleet invoice, the fleet invoices and their credit notes. No billing setting can be changed. The exception: with `fleetBilling:write`, the billing profile can be edited: the invoice contacts, company name and address, VAT ID or tax number, and invoice language, and so can the [usage limits](https://www.evtivity.com/docs/csms/fleet-limits#usage-limits).
- **RFID Cards** - the fleet's RFID cards. See [RFID Cards](https://www.evtivity.com/docs/csms/fleet-rfid-cards).

**Settings** shows only the **API Keys** tab. A fleet user has no AI assistant or AI support: its **Profile** shows no **Chatbot AI** or **Support AI** tab, and the API does not offer it the personal AI settings.

Deleting a fleet signs its fleet users out. Each gets a row in its **History** naming the fleet it lost, and keeps its other fleets when it signs in again.

While **Enable Fleet** is off, a fleet user sees one page saying "Fleet management is turned off. Contact your operator." on every page except its profile, and the API answers it `FLEET_DISABLED`. Its pages come back once **Enable Fleet** is on again.

A fleet user with no fleet left, because its fleet was deleted, its last fleet was removed, or it was created without one, sees one page saying "No fleets are assigned to you. Contact your operator." and keeps its profile and API keys. The API answers its fleet requests `FLEET_USER_NO_FLEETS`. Its pages come back once a fleet is assigned.

Fleet users see when and where their fleet's members charged. Inform your fleet members of this as your local privacy law requires.

## Fleet User API Keys

A fleet user creates and revokes its own API keys under **Settings** > **API Keys**. Each key carries the fleet user's fleets and can hold only the permissions above, so a key reaches the same fleets and data as the fleet user and nothing more.
