Generated from https://www.evtivity.com/docs/csms/station-create. Do not edit.

# Create a Station

Add a charging station to the CSMS, so it can connect over OCPP.

At the end the CSMS knows the station and accepts its connection.

## Before You Start

- You have the `stations:write` permission.
- The [site](https://www.evtivity.com/docs/csms/site-create) of the station exists. With access to some sites only, you must choose one of them.
- You know the identity and the OCPP version set on the station.

## Add the Station

1. Navigate to **Stations** in the sidebar.
2. Click **Create Station**.
3. Enter the **Station Name**. It is the station ID and must match the identity the station uses when connecting via OCPP. Use 1 to 128 letters, digits and `* - _ = : + | @ .`, without spaces.
4. Enter the **Model** and select the **Site**.
5. Select the **OCPP Version** (1.6, 2.0.1 or 2.1). It must match the version the station offers when it connects. See [OCPP Settings](https://www.evtivity.com/docs/configuration/ocpp-settings#ocpp-201-stations) for what OCPP 2.0.1 stations do not support.
6. Set the [security profile](https://www.evtivity.com/docs/csms/security-profiles). Basic Auth and TLS + Basic Auth need a **Password**. Create Station offers **No Auth**, **Basic Auth** and **TLS + Basic Auth**. Set **Mutual TLS** later on the station page.
7. For a station of the charging station simulator, check **Simulator station**. See [Managing Simulated Stations](https://www.evtivity.com/docs/simulator/stations).
8. For one OCPP station built from several charger boxes, such as a master with extenders, check **This station has multiple physical units** (see [Units](https://www.evtivity.com/docs/csms/station-units)). The checkbox shows only while **Enable Station Units** is on in [Settings](https://www.evtivity.com/docs/csms/settings).
9. Click **Create**. To add several stations of the same kind, click **Save and Create Another**. The form stays open with the same model, site, version and security profile. Only the station name and the position are empty again.
10. Check the EVSEs on the **EVSE & Connectors** tab of the station page. A station that connects reports its EVSEs and connectors, and the CSMS adds them. Add missing ones with **Create EVSE**.

![Create Station page with the name, model, site, OCPP version and security profile](https://www.evtivity.com/screenshots/csms/stations-create.png)

## What You'll See

The station page opens. The station gets an empty configuration template bound to it. A station that comes from a site CSV import gets one too.

## Next Steps

- [Approve or Reject a Station](https://www.evtivity.com/docs/setup/station-approval) once it connects
- [EVSEs and Connectors](https://www.evtivity.com/docs/csms/station-evses) to check the plugs and their max power
- [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes) to print the codes drivers scan
