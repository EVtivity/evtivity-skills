Generated from https://www.evtivity.com/docs/csms/free-vend. Do not edit.

# Free Vend

Enable free charging at a site without driver identification or payment.

Free vend is a site-level mode where stations charge without driver identification or payment. When enabled, any driver can plug in and start a session without presenting a token or completing a payment flow.

Toggle free vend per site from the **Free Vend** tab on the Site Detail page. You need `sites:write` and `payments:write`. At a site that charges a platform fee, only a user with access to every site can turn it on.

![Free vend tab](https://www.evtivity.com/screenshots/csms/site-free-vend-tab.png)

## How It Works

1. **Enable Free Vend**

   An operator enables the free vend toggle on a site. The system sets the `free_vend_enabled` flag on the site record.

2. **Config Templates Are Created**

   The system generates OCPP configuration templates for both 2.1 and 1.6 with autostart variables. These templates configure stations to begin charging on plug-in without authorization.

3. **Templates Push to Stations**

   The generated templates are pushed to all online stations at that site. Offline stations receive the configuration when they reconnect. A station that lost the settings in a restart gets them again, also when it had refused one of them.

4. **Check the Answers**

   The tab shows what the stations answered: how many are still to answer, how many refused the setting and their names with the reason. **Show Every Station** opens the full list. You need `settings.stationConfig:read` to see the answers.

**Example.** 8 stations are online and 1 refuses. The tab reads: 1 of 8 stations did not take the setting. Drivers cannot charge there by plugging in alone. They can still charge for free when they present any RFID card.

## Enforcement Layers

Free vend uses these enforcement layers so a session starts without identification regardless of which path the station takes:

| Layer | Behavior |
|-------|----------|
| Authorize handler (1.6 and 2.1) | Accepts any token presented by the station |
| StartTransaction handler (1.6) | Accepts any idTag when a 1.6 station skips Authorize and goes straight to StartTransaction. Common when LocalPreAuthorize or AllowOfflineTxForUnknownId is set on the station. |
| TransactionEvent Started projection | Skips the payment gate and sets `free_vend=true` on the session record |
| OCPP config template push | Configures stations to start charging on plug-in without asking for a token |

The site lookup behind the first two layers is cached in-process for 60 seconds. A switch clears it in every process, so the next start follows the switch. If that message between the processes is lost, the switch applies within 60 seconds.

## OCPP Variables

### OCPP 2.1

| Variable | Value |
|----------|-------|
| `AuthCtrlr.Enabled` | `false` |
| `TxCtrlr.TxStartPoint` | `EVConnected` |

### OCPP 1.6 (Best-Effort)

| Variable | Value |
|----------|-------|
| `AllowOfflineTxForUnknownId` | `true` |
| `LocalPreAuthorize` | `true` |
| `LocalAuthorizeOffline` | `true` |

## Disabling Free Vend

Turning free vend off pushes authorization back to the online stations through two restore config templates. They are named **Free Vend Off - site name (OCPP 2.1)** and **(OCPP 1.6)** and show push results like any config push. OCPP 2.1 stations get `AuthCtrlr.Enabled = true` and the `TxCtrlr.TxStartPoint` most of the site's stations reported when free vend was turned on. OCPP 1.6 stations get `AllowOfflineTxForUnknownId = false` and the `LocalPreAuthorize` and `LocalAuthorizeOffline` values they reported then. OCPP defines no defaults for these values, so a value no station reported restores to `PowerPathClosed` (2.1), `LocalPreAuthorize = false` and `LocalAuthorizeOffline = true` (1.6). The tab shows the answers here too. A station that did not take the setting back may still charge without authorization, so check it. A station that was offline at the switch keeps the free vend configuration until you push the restore template again from its template page.

## Customization

Operators can edit the generated config templates to add vendor-specific keys. The templates follow the same format as standard OCPP configuration templates. The **Configurations** tab of a station compares it with the template that applies now: the Free Vend templates while free vend is on, the restore templates while it is off.

## Visual Indicators

- Sessions created under free vend display a **Free Vend** label in the driver column.
- Free vend sessions are recorded with a total cost of 0, from their first minute. Sessions show **Free** as their cost, in the CSMS and in the driver portal.
- Stations at a site with free vend enabled show a **Free Vend** badge on the station card.

## No Pricing Group Required

A site with `free_vend_enabled=true` does not need a pricing group or tariff assigned. At such a site, a session starts without a tariff lookup, for guests and for signed-in drivers. The portal shows **Free charging at this site** instead of prices, even when no pricing group resolves.

## Next Steps

- [Site Page](https://www.evtivity.com/docs/csms/site-page)
- [How a Token Is Authorized](https://www.evtivity.com/docs/csms/token-authorization)
- [Which Pricing Group Prices a Session](https://www.evtivity.com/docs/csms/pricing-assignment)
