Generated from https://www.evtivity.com/docs/csms/users. Do not edit.

# Users

Manage operator users with role-based access control, granular permissions, and site-level access restrictions.

## Overview

The Users page manages operator accounts that access the CSMS dashboard. Each user has a role (admin, operator, viewer, fleet manager, or finance manager), a set of granular permissions, and an access: every site, specific sites, or specific fleets.

![Users list](https://www.evtivity.com/screenshots/csms/users-list.png)

## In This Section

- [User Permissions](https://www.evtivity.com/docs/csms/user-permissions): The page and settings permissions, and how to change them for one user.
- [Site Access Control](https://www.evtivity.com/docs/csms/site-access): Limit a user to chosen sites, and what that user then sees.
- [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users): Give a fleet customer access to its own fleet only.
- [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager): Give a user access to invoices, payments and finance reports.

## Roles

| Role | Default Access |
|------|----------------|
| Admin | All 98 permissions. Full access to every page and setting. |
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

4. Set **Access** (see below): **All sites**, **Sites** with at least one site, or **Fleets** for a [fleet user](https://www.evtivity.com/docs/csms/fleet-users). With **Sites** and no site added, **Create** shows "At least one site must be selected". **Access** stays disabled until you pick a role, because the role decides which access the user can have.

![Site access required](https://www.evtivity.com/screenshots/csms/users-create-site-required.png)

5. Click **Create**. The role's default permissions are copied to the new user. EVtivity emails the user an invitation with a link to set a password. The link expires after 24 hours.

## Avatars

The Users list and each user page show the user's avatar, or initials when the user has none. Each user sets their own avatar on their [Profile](https://www.evtivity.com/docs/csms/profile#avatar).

A user with the `users:write` permission can also set or remove another user's avatar: open the user, click **Edit** on the **Details** tab, and click **Edit Avatar** in the form. The change is saved at once, apart from the form's **Save**, and recorded in the user's **History**. A site-restricted user changes only the avatars of users they may manage. Without `users:write`, avatars are read-only. The avatar editor works as on the [Profile](https://www.evtivity.com/docs/csms/profile#avatar) page. The API is `PUT` and `DELETE /v1/users/:id/avatar`, with `POST /v1/users/:id/avatar/upload-url` and `POST /v1/users/:id/avatar/image` for an upload.

## Security Tab

The **Security** tab of a user page shows the user's password reset, single sign-on, second factor and API keys. It appears only when you hold every permission of that user. Changes need the `users:write` permission.

![User detail, Security tab](https://www.evtivity.com/screenshots/csms/user-detail-security.png)

- **Reset Password** - enter a **New Password** or click **Generate**, enter your own **Current Password** and click **Reset Password**. The password takes effect at once, and the user must change it at the next login. Share it with the user through a secure channel.
- **Multi-Factor Authentication** - shows whether the user signs in with a second factor. **Reset MFA** turns the second factor off, removes the user's passkeys and recovery codes, and signs the user out everywhere, after a confirmation. API keys keep working. The user then signs in with the password alone and can set up MFA again. When [Require MFA](https://www.evtivity.com/docs/csms/settings-security#mfa) covers the user's role, the user sets up MFA at the next sign-in. The user gets a security notice by email. You confirm it is you before the reset, with your own second factor, or your password when you have none.
- **API Keys** - lists the user's active API keys with their name, key suffix, created, last used, and expiry dates. **Revoke** ends a key the user no longer needs or that may have leaked, after a confirmation.

## Your Own Account

Opening your own user opens your [Profile](https://www.evtivity.com/docs/csms/profile). You cannot reset your own MFA or change your own role, status, site access or permissions. Your own email and phone number never change on the Users page: change your phone number on your Profile, and ask another admin to change your email address.

## Sessions and Sign-In

- Signing out ends the session at once. A password change, an MFA change, a role or permission change, and deactivation also end every session of the user at once.
- Deactivating or deleting a user also revokes the user's API keys and every emailed link (invitation and password reset).
- A password reset link works once.
- Repeated failed sign-ins lock the account for a growing delay: 30 seconds after 5 failures in a row, doubling with each further failure up to 15 minutes. Repeated wrong MFA codes lock the same way. A successful sign-in resets the count.
- MFA codes can be resent at most 5 times in 15 minutes.
- With [Single Sign-On](https://www.evtivity.com/docs/csms/settings-security#single-sign-on) enabled, accounts created through SSO have no password. They cannot sign in with a password, reset it, or change it.

## API Keys

API keys authenticate programmatic access to the CSMS API. Each key inherits the creating user's permissions and site access.

1. Navigate to **Settings > API Keys**.
2. Click **Create API Key**.
3. Enter a name and optionally restrict to a subset of the creating user's permissions.
4. Copy the generated key. It is shown only once.

API keys use the same permission and site access model as the user who created them. Revoking a user's permissions or site access immediately affects their API keys.

API keys cannot use the account routes of the signed-in user: profile, password, MFA, notification preferences, and personal AI configuration. These answer 403 `SESSION_REQUIRED`.

Creating a key, or widening the permissions of a key, asks you to confirm first with a code of your current second factor or a passkey, else your current password. See [API Keys](https://www.evtivity.com/docs/csms/settings-security#api-keys).
