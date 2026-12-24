Generated from https://www.evtivity.com/docs/csms/smart-charging-grid-control. Do not edit.

# Grid Control Commands

The API routes that let an energy management system or grid operator steer OCPP 2.1 stations.

An energy management system or a grid operator integration can steer OCPP 2.1 stations through the OCPP command routes of the API. It needs an API key with `stations:write` and `smartCharging:write`.

| Route | What it does |
|---|---|
| `POST /v1/ocpp/commands/v21/UpdateDynamicSchedule` | Changes periods of a `Dynamic` charging profile on the station in place, without sending the whole profile again |
| `POST /v1/ocpp/commands/v21/SetDERControl`, `GetDERControl`, `ClearDERControl` | Sets, reads and clears distributed energy resource (DER) controls |
| `POST /v1/ocpp/commands/v21/AFRRSignal` | Sends an automatic frequency restoration reserve (aFRR) signal |

These messages exist only in OCPP 2.1. For an OCPP 2.0.1 or 1.6 station the API answers 400 `OCPP_VERSION_MISMATCH` and sends nothing. Load management does not read them back, so they do not change the limits it sends (see [Energy Management Systems](https://www.evtivity.com/docs/csms/load-management-battery-solar#energy-management-systems)). The request and response fields are in the API reference.
