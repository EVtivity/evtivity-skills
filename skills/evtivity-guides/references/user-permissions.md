Generated from https://www.evtivity.com/docs/csms/user-permissions. Do not edit.

# User Permissions

The page and settings permissions, and how to change them for one user.

## Permissions

EVtivity uses 98 granular permissions in `resource:action` format. Actions are `read` or `write`. The `sites` and `stations` resources also have `search`. Write permission implies read for the same resource, and read or write implies search.

```bash
stations:read     - View station list and details
stations:write    - Create, update, delete stations
sessions:read     - View session data
sessions:write    - Stop sessions, export data
```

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

![Permissions tab of a user, with the page permissions of the role](https://www.evtivity.com/screenshots/csms/user-permissions.png)

Users cannot edit their own permissions. Another user with the `users:write` permission can change them, but only within the permissions it holds itself (see [Manage Other Users](https://www.evtivity.com/docs/csms/site-access#manage-other-users)).

Operators can manage their SMS notification preferences from the **Notifications** tab of their [Profile](https://www.evtivity.com/docs/csms/profile).
