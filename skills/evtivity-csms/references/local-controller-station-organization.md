Generated from https://www.evtivity.com/docs/csms/local-controller-station-organization. Do not edit.

# Station Certificate Organization

Have a Local Controller check which company the client certificate of a station names.

Members with security profile 3 sign in to the controller with a client certificate. You can have the controller check which company the certificate names. The check is off by default.

When you set an organization, the controller checks the client certificate of each security profile 3 station. It admits the station only when the certificate names exactly this organization (O), once, with the same upper and lower case. Stations that sign in with a password are not affected. OCPP A00.FR.404 describes this check.

## Before You Start

- The controller is registered. See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register).
- You need `stations:write` and `settings.stationConfig:write`.

## Set the Organization

1. Open the controller page from **Local Controllers**.
2. On the **Details** tab, find **Station Certificate Organization** and click **Edit Organization**.
3. Enter the **Organization (O)** exactly as the station client certificates name it, for example `Example CPO`. It takes at most 64 printable ASCII characters. Leave it empty for no check.
4. Click **Save**.

![The Details tab of a connected Local Controller.](https://www.evtivity.com/screenshots/csms/local-controller-details.png)

Changing it needs `stations:write` and `settings.stationConfig:write`. Without both, the button does not show.

> **Warning:**
>
> The change applies to open connections too. The controller closes the connection of each security profile 3 station whose certificate names another organization, and refuses it until it gets a new certificate. Check the certificates of your stations before you save.

## What You'll See

**Set by the CSMS** shows the value you saved. **Reported by the Controller** shows the value the controller checks. An offline controller gets the change at its next boot. Until the controller confirms the value, a warning says that it does not check the certificates against it.

In Universal mode, you set the same check on the admin page as the **CSO name**. See [Set the Member Certificate Rules](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-the-member-certificate-rules).

## Next Steps

- [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members)
- [How the Controller Checks Station Certificates](https://www.evtivity.com/docs/csms/local-controller-certificate-checks)
- [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca)
