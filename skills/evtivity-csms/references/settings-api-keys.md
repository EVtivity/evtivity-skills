Generated from https://www.evtivity.com/docs/csms/settings-api-keys. Do not edit.

# API Key Settings

Create, limit and revoke the API keys for programmatic access to the REST API.

**Permission:** `settings.apiKeys:read` / `settings.apiKeys:write`

Manage API keys for programmatic access to the REST API.

## Create an API Key

1. Navigate to **Settings > API Keys**.
2. Click **Create API Key**.
3. Enter a name and optionally restrict to a subset of the creating user's permissions.
4. Copy the generated key. It is shown only once.

![Create API Key dialog with the key name, the expiry, the permissions and the password](https://www.evtivity.com/screenshots/csms/settings-api-key-create.png)

Creating a key, or widening the permissions of a key, asks you to confirm first with a code of your current second factor or a passkey, else your current password. An SSO account without a second factor signs in again with SSO. A request made with an API key needs no confirmation. See [API Keys](https://www.evtivity.com/docs/configuration/authentication#api-keys).

## Fields of the Tab

- **Create API Key** button - opens a dialog to create a new key with:
  - Key name
  - Expiration period (no expiry, 30/60/90/180/365 days, or custom)
  - Permission picker - select which permissions the key should have (defaults to all of the creating user's permissions)
- **Key table** - lists existing keys with columns:
  - Name
  - Key suffix (last characters of the token)
  - Created date
  - Last used date
  - Expiration date (with expired badge)
  - Permissions: **All Rights of the User**, **Read Only**, or the number of permissions the key holds
  - Actions (edit permissions, revoke)
- **Token display dialog** - shown once after creation with a copy button. The raw token is only visible at creation time.
- **Quick Start** card - code examples in cURL, JavaScript, and Python showing how to use the API key with Bearer authentication.

## What a Key Can Do

API keys authenticate programmatic access to the CSMS API. Each key inherits the creating user's permissions and site access.

API keys use the same permission and site access model as the user who created them. Revoking a user's permissions or site access immediately affects their API keys.

API keys inherit the creating user's site access at request time. Revoking a key is permanent. Deactivating or deleting a user revokes the user's API keys, and the user page shows them on its [Security tab](https://www.evtivity.com/docs/csms/user-security#security-tab).

API keys cannot use the account routes of the signed-in user: profile, password, two-factor authentication, notification preferences, and personal AI configuration. These answer 403 `SESSION_REQUIRED`.

A [fleet user](https://www.evtivity.com/docs/csms/fleet-users) sees only this tab of Settings. It creates and revokes its own keys here, and each key carries its fleets and holds only the permissions a fleet user can have.
