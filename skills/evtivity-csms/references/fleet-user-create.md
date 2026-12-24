Generated from https://www.evtivity.com/docs/csms/fleet-user-create. Do not edit.

# Create a Fleet User

Create a CSMS user who sees only the fleets you assign.

At the end the fleet customer has a user that sees only its own fleets.

## Before You Start

- You have the `users:write` permission.
- You have access to all sites.
- The fleet exists. See [Create a Fleet and Add Drivers](https://www.evtivity.com/docs/csms/fleet-create).

## Create the User

Only a user with access to all sites creates or edits fleet users, and only while **Enable Fleet** is on (see [Fleet](https://www.evtivity.com/docs/csms/settings-integrations#fleet)).

1. Click **Create User** on the **Users** page, or open a user and click **Edit** on the **Details** tab.
2. Choose the **Fleet Manager** role. This sets **Access** to **Fleets**. **Access** stays **Fleets** while the role is Fleet Manager. Choosing another role sets **Access** back to **Sites** and clears the fleets.
3. Search for each fleet the user manages and add it to the list. Remove a fleet with its remove button.
4. Click **Create** or **Save**.

![Create User form with the Fleet Manager role, its permissions and the assigned fleet](https://www.evtivity.com/screenshots/csms/fleet-guide-new-manager.png)

Creating a fleet user asks you to confirm it's you (your password or a second factor), because the **Fleet Manager** role can create API keys. The new user gets the fleet manager invitation email with a link to set the password; **Resend Invite** sends a new one. See [Set Up a Fleet Manager](https://www.evtivity.com/docs/setup/fleet-manager-setup).

## Next Steps

- [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users)
- [Set Up a Fleet Manager](https://www.evtivity.com/docs/setup/fleet-manager-setup)
- [User Permissions](https://www.evtivity.com/docs/csms/user-permissions)
