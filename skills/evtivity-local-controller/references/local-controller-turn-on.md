Generated from https://www.evtivity.com/docs/csms/local-controller-turn-on. Do not edit.

# Turn On Local Controllers

Turn the Local Controllers feature on in the settings, and see what the CSMS does while it is off.

Local Controllers are off by default. At the end of this page, the **Local Controllers** page is in the navigation and the CSMS accepts registered controllers.

## Before You Start

- You need `settings.integrations:read` to open the settings tab, and `settings.system:write` to change the setting.
- You need access to every site.

## Turn On the Setting

1. Open **Settings** and click the **Integrations & Features** tab.
2. Click the **Station** tab.
3. On the **Local Controllers** card, turn on **Enable Local Controllers**.

## What You'll See

After you turn it on, the **CSMS Root CA** and **Local Controller CA** cards appear below the switch, and **Local Controllers** shows in the navigation.

![The Local Controllers switch and the configured Local Controller CA in the settings.](https://www.evtivity.com/screenshots/csms/settings-local-controllers.png)

## While the Setting Is Off

- The **Local Controllers** page leaves the navigation.
- Every local controller action answers `400 LOCAL_CONTROLLER_DISABLED`. So do the station page actions and the OCPP commands for a controller.
- The CSMS refuses a controller's own connection with `403`.
- The CSMS does no controller work: it sends no member lists, signs no controller certificates and sends no controller alerts.
- A station that reports itself as a local controller boots as an ordinary station.
- Registered controllers and their members stay stored.

## Next Steps

- [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca)
- [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode)
- [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register)
