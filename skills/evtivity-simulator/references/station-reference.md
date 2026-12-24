Generated from https://www.evtivity.com/docs/simulator/station-reference. Do not edit.

# Simulated Station Reference

OCPP version differences, stored state and API endpoints of simulated stations.

## OCPP 1.6, 2.0.1 and 2.1 Support

The simulator supports OCPP 1.6, 2.0.1 and 2.1. The version is determined by the `ocppProtocol` field on the charging station record. A simulated station offers only its own version when it connects.

| Feature | OCPP 1.6 | OCPP 2.0.1 and 2.1 |
|---------|----------|----------|
| BootNotification | Supported | Supported |
| StatusNotification | 9 statuses | 5 statuses |
| Transactions | StartTransaction / StopTransaction | TransactionEvent |
| Configuration | ChangeConfiguration / GetConfiguration | SetVariables / GetVariables |
| Meter values | MeterValues action | TransactionEvent Updated |
| Heartbeat | Supported | Supported |
| Reset | Hard / Soft | Immediate / OnIdle |

### OCPP 2.0.1 Mode

An OCPP 2.0.1 simulated station runs the same station logic as a 2.1 station and sends only what OCPP 2.0.1 defines:

- Messages that exist only in OCPP 2.1 are never sent. A CSMS command that exists only in OCPP 2.1 is answered with `NotImplemented`.
- Fields and values that exist only in OCPP 2.1 are left out of its messages or mapped to their OCPP 2.0.1 equivalent, such as a 2.1-only trigger reason.
- Meter values with a measurand OCPP 2.0.1 does not define are left out.
- A simulator API action under `/v1/css/actions/v21/` whose message exists only in OCPP 2.1 answers `400 OCPP_VERSION_MISMATCH`. The other 2.1 actions run on 2.0.1 stations.

To add an OCPP 2.0.1 simulated station, create a station with **OCPP Version** set to OCPP 2.0.1 and turn on **Simulator station**, or call `POST /v1/css/stations` with `ocppProtocol` set to `ocpp2.0.1`. The demo data includes OCPP 2.0.1 stations: a third of its OCPP 2.x stations use OCPP 2.0.1.

## Internal State

Each simulated station maintains internal state that mirrors what a real station would track. Identity fields (vendor, model, OCPP protocol, security profile, serial number, firmware version) live on the paired `charging_stations` row. Simulator runtime tables hold the rest:

- **Configuration variables** - Stored in `css_config_variables`, updated via SetVariables/ChangeConfiguration
- **Charging profiles** - Stored in `css_charging_profiles`, set via SetChargingProfile
- **Local auth list** - Stored in `css_local_auth_entries`, managed via SendLocalList
- **Installed certificates** - Stored in `css_installed_certificates`
- **Display messages** - Stored in `css_display_messages`
- **Reservations** - Stored in `css_reservations`
- **Active transactions** - Stored in `css_transactions`

The SimulatorManager joins `charging_stations` and `vendors` when it loads station config so the simulator's BootNotification carries the right vendor and model values without duplicating them on the simulator side.

The BootNotification also carries the SIM card of the station's modem when it has one: OCPP 2.0.1 and 2.1 in `chargingStation.modem` (`iccid`, `imsi`), OCPP 1.6 as `iccid` and `imsi`. The simulator takes it from the `CSS_STATION_SIMS` environment variable, else from the SIM attached to the station, else from the ICCID and IMSI stored on the station. It reads them when the simulated station starts. A station without a SIM sends none of these fields. A boot that reports the SIM the CSMS already holds changes no SIM, attachment or confirmation, so you can test the station SIM features without a real charger.

## API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/v1/css/stations` | List all CSS station records |
| GET | `/v1/css/stations/:stationId` | Get one CSS station record |
| POST | `/v1/css/stations` | Create both rows. Auto-creates the `charging_stations` row when missing or flips `is_simulator` on an existing row. |
| PATCH | `/v1/css/stations/:stationId` | Update simulator runtime fields. Identity changes (model, ocppProtocol, securityProfile, serialNumber, firmwareVersion) route to `charging_stations`. `password` and `securityProfile` behave as on `PATCH /v1/stations/:id`: no downgrade while the station is online (400 `SECURITY_PROFILE_DOWNGRADE`), and an online upgrade stays pending until the station reconnects with the new profile. |
| DELETE | `/v1/css/stations/:stationId` | Remove the simulator row. The paired `charging_stations` row is preserved. |
| POST | `/v1/css/stations/:stationId/enable` | Enable the simulator row |
| POST | `/v1/css/stations/:stationId/disable` | Disable the simulator row |
| PATCH | `/v1/stations/:id` | Toggling `isSimulator` true/false syncs the `css_stations` row (create + enable, or disable). |
| POST | `/v1/stations/:id/confirm-real-station` | Confirm a real station: clears the simulator flag and the conflict, and disables the paired simulator. Requires `stations:write`. |

The simulator station endpoints never return `password` or `clientKey`. Their responses carry `hasPassword` and `hasClientKey` instead.

### Fields of a New Station

`POST /v1/css/stations` accepts:

- **stationId** - The OCPP station ID (required)
- **ocppProtocol** - `ocpp1.6`, `ocpp2.0.1` or `ocpp2.1`
- **securityProfile** - 0, 1, 2, or 3
- **targetUrl** - WebSocket endpoint the simulator connects to. It must be an address the CSMS is set up with: `OCPP_SERVER_URL`, `OCPP_TLS_SERVER_URL` or `OCPP_STATION_TLS_URL`, with the same path. For any other address, the API answers 400 `VALIDATION_ERROR`. To connect simulated stations through a Local Controller, see [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try).
- **password** - For Basic Auth and TLS + Basic Auth stations. Without a password on security profile 1 or 2, the API generates a 20-character password. It stores the hash for the CSMS and gives the same password to the simulator, so the station connects at once. A given password must have 16 to 20 characters for OCPP 1.6 and 16 to 40 for OCPP 2.0.1 and 2.1, otherwise the API answers 400 `VALIDATION_ERROR`. When the station already exists, the password goes through the normal credential change: an online station must accept it, otherwise the API answers 502.
- **clientCert / clientKey / caCert** - For Mutual TLS stations
- **model**, **serialNumber**, **firmwareVersion** - Identity fields stored on `charging_stations`
- **evses** - Array of EVSE definitions for `css_evses`

## Next Steps

- [Managing Simulated Stations](https://www.evtivity.com/docs/simulator/stations) for the steps to create, enable and disable one
- [Simulator Configuration](https://www.evtivity.com/docs/simulator/configuration) for the settings of the whole simulator
