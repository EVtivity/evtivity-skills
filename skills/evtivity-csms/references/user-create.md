Generated from https://www.evtivity.com/docs/csms/user-create. Do not edit.

# Create a User

Create an operator user with a role and an access, and send the invitation.

At the end the new user has a role and an access, and gets an email to set a password.

## Before You Start

- You have the `users:write` permission.
- The [email settings](https://www.evtivity.com/docs/csms/settings-notifications) are set up, so that EVtivity can send the invitation.
- You know the [role](https://www.evtivity.com/docs/csms/users#roles) the user needs. The role decides the first permissions and the possible access.

## Add the User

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

![Create User form with role and access](https://www.evtivity.com/screenshots/csms/users-create.png)

4. Set **Access** (see [Access by Role](https://www.evtivity.com/docs/csms/users#access-by-role)): **All sites**, **Sites** with at least one site, or **Fleets** for a [fleet user](https://www.evtivity.com/docs/csms/fleet-users). With **Sites** and no site added, **Create** shows "At least one site must be selected". **Access** stays disabled until you pick a role, because the role decides which access the user can have.

![Site access required](https://www.evtivity.com/screenshots/csms/users-create-site-required.png)

5. Click **Create**. The role's default permissions are copied to the new user. When the role has permissions you do not hold, the form says so: choose another role, or remove those permissions in the form. EVtivity emails the user an invitation with a link to set a password. The link expires after 24 hours.

## Next Steps

- [Change the Permissions of a User](https://www.evtivity.com/docs/csms/user-permissions-edit)
- [User Security and Sign-In](https://www.evtivity.com/docs/csms/user-security)
- [Site Access Control](https://www.evtivity.com/docs/csms/site-access)
