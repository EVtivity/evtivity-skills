Generated from https://www.evtivity.com/docs/csms/users. Do not edit.

# Users

Manage operator users with role-based access control, granular permissions, and site-level access restrictions.

## Overview

The Users page manages operator accounts that access the CSMS dashboard. Each user has a role (admin, operator, viewer, fleet manager, or finance manager), a set of granular permissions, and an access: every site, specific sites, or specific fleets.

![Users list with roles and status](https://www.evtivity.com/screenshots/csms/users-list.png)

The page address keeps the search, the filters and the sort order of the list. A reload, the browser Back button and a shared link open the same list.

## In This Section

- [Create a User](https://www.evtivity.com/docs/csms/user-create): Create an operator user with a role and an access, and send the invitation.
- [User Permissions](https://www.evtivity.com/docs/csms/user-permissions): The page and settings permissions, and how to change them for one user.
- [Site Access Control](https://www.evtivity.com/docs/csms/site-access): Limit a user to chosen sites, and what that user then sees.
- [User Security and Sign-In](https://www.evtivity.com/docs/csms/user-security): The Security tab of a user, and what ends a session or locks a sign-in.
- [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users): Give a fleet customer access to its own fleet only.
- [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager): Give a user access to invoices, payments and finance reports.

## Roles

| Role | Default Access |
|------|----------------|
| Admin | Every permission. Full access to every page and setting. |
| Operator | Operational subset. No settings access, no user write permissions. |
| Viewer | Read-only access. |
| Fleet Manager | The permissions of a fleet user: view fleets, sessions, invoices, and payments, manage fleet RFID cards, and manage its own API keys. See [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users). |
| Finance Manager | Invoices, credit notes, payments, and reports, plus read access to sessions, drivers, fleets, fleet billing, and the audit log, and the site and station search. See [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager). |

Roles provide default permission sets. After creating a user, you can customize their individual permissions.

### Access by Role

The role decides which access a user can have:

| Role | Access | Permissions you can select |
|------|--------|----------------------------|
| Admin, Operator, Viewer, and custom roles | **All sites** or **Sites** | Every permission |
| Fleet Manager | **Fleets** only | Only the fleet user permissions (see [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users)) |
| Finance Manager | **All sites** only | Only the finance permissions (see [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager)) |

Fleets access is only for the Fleet Manager role, and the Fleet Manager role takes no other access. The **Fleet Manager** role is offered only while **Enable Fleet** is on. A user who already has it keeps it.

## Avatars

The Users list and each user page show the user's avatar, or initials when the user has none. Each user sets their own avatar on their [Profile](https://www.evtivity.com/docs/csms/profile-personal-info#avatar).

A user with the `users:write` permission can also set or remove another user's avatar: open the user, click **Edit** on the **Details** tab, and click **Edit Avatar** in the form. The change is saved at once, apart from the form's **Save**, and recorded in the user's **History**. A site-restricted user changes only the avatars of users they may manage. Without `users:write`, avatars are read-only. The avatar editor works as on the [Profile](https://www.evtivity.com/docs/csms/profile-personal-info#avatar) page. The API is `PUT` and `DELETE /v1/users/:id/avatar`, with `POST /v1/users/:id/avatar/upload-url` and `POST /v1/users/:id/avatar/image` for an upload.

## Your Own Account

Opening your own user opens your [Profile](https://www.evtivity.com/docs/csms/profile). You cannot reset your own two-factor authentication or change your own role, status, site access or permissions. Your own email and phone number never change on the Users page: change your phone number on your Profile, and ask another admin to change your email address.

## Next Steps

- [Create a User](https://www.evtivity.com/docs/csms/user-create)
- [API Key Settings](https://www.evtivity.com/docs/csms/settings-api-keys)
- [Authentication](https://www.evtivity.com/docs/configuration/authentication)
