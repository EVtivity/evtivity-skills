Generated from https://www.evtivity.com/docs/csms/station-configuration-models. Do not edit.

# Configuration in OCPP 1.6 and 2.1

How OCPP 1.6 keys and OCPP 2.1 components and variables describe the settings of a station.

## Industry Standards

Charging station configuration is governed by a small stack of standards. Knowing where each layer sits helps explain why OCPP looks the way it does.

| Standard | Body | Scope |
|----------|------|-------|
| **OCPP** (Open Charge Point Protocol) | Open Charge Alliance (OCA) | CSMS-to-station messages, including configuration management |
| **IEC 61851** | IEC | Physical conductive charging, signalling between EV and EVSE |
| **ISO 15118** | ISO/IEC | Vehicle-to-grid communication, Plug & Charge identification |
| **IEC 63110** | IEC | Management of EV charging infrastructure (overlaps with OCPP at higher layers) |
| **OpenADR** | OpenADR Alliance | Demand response signals from utilities to operators |

OCPP is what an operator deals with day-to-day. ISO 15118 controls Plug & Charge but rides over the existing OCPP transport. IEC 61851 lives below OCPP entirely. OpenADR feeds the operator's upstream grid signals; the operator translates those into OCPP commands. For configuration management specifically, OCPP is the only standard that matters.

## OCPP Versions and the Configuration Model

Three versions of OCPP are in active deployment, and EVtivity supports all three: 1.6 (2015, still the majority of installed stations as of 2026), 2.0.1 (2020) and 2.1 (2024, supersedes 2.0.1 with backward-compatible additions). OCPP 2.0.1 and 2.1 share the component and variable model described below, so 1.6 and 2.x differ fundamentally in how a station's configuration is described.

### OCPP 1.6: Flat Key-Value Configuration

OCPP 1.6 treats station configuration as a flat list of named keys. Each key has a single value, a read-only flag, and a hint about whether changing it requires a reboot. There are roughly 50 standard keys (`HeartbeatInterval`, `MeterValueSampleInterval`, `LocalPreAuthorize`, etc.) and vendors are free to add their own.

| Aspect | OCPP 1.6 |
|--------|----------|
| Read configuration | `GetConfiguration` returns the whole list |
| Write configuration | `ChangeConfiguration` with one key/value pair per call |
| Discovery | Vendors self-document custom keys; no machine-readable schema |
| Type information | All values transferred as strings; client must know the type |
| Hierarchy | None. Keys are flat |
| Per-EVSE values | Not supported. Configuration is station-wide |

The strength is simplicity. The weakness is that a CSMS cannot know in advance whether a key exists or what type it accepts. It also cannot know which vendor key matches a standard key of another vendor.

[See the OCPP 1.6 configuration keys reference &rarr;](https://www.evtivity.com/docs/csms/station-configurations-ocpp16)

### OCPP 2.1: Component &times; Variable Model

OCPP 2.1 replaced the flat list with a hierarchical model. Configuration lives on _components_ (logical parts of the station), each component exposes _variables_, and each variable carries up to four typed _attributes_.

```
Component
   |
   +-- Variable
            |
            +-- Attribute (Actual | Target | MinSet | MaxSet)
                   - dataType (boolean, integer, decimal, string, ...)
                   - mutability (ReadOnly | WriteOnly | ReadWrite)
                   - unit
                   - constant flag
```

A few examples:

- `AuthCtrlr.Enabled` (boolean) - master switch for authorization on the whole station
- `TxCtrlr.EVConnectionTimeOut` (integer, seconds) - how long the station waits for a vehicle to plug in after authorization
- `SampledDataCtrlr.TxUpdatedMeasurands` (sequence of MeasurandEnum) - which meter values the station reports during a transaction

| Aspect | OCPP 2.1 |
|--------|----------|
| Read configuration | `GetVariables` (point lookup) and `GetBaseReport` (full report) |
| Write configuration | `SetVariables` with multiple component/variable updates per call |
| Discovery | `NotifyReport` enumerates every component, variable, and attribute the station supports |
| Type information | Each variable declares its data type, constraints, and mutability |
| Hierarchy | Component &rarr; Variable &rarr; Attribute |
| Per-EVSE values | Components can be instanced per EVSE or connector (`evse.id`, `evse.connectorId`) |

The model is verbose, but a CSMS can introspect a station, validate writes against the station's reported schema, and reason about per-connector configuration.

[See the OCPP 2.1 component / variable reference &rarr;](https://www.evtivity.com/docs/csms/station-configurations-ocpp21)

### Differences That Matter to Operators

| Concern | 1.6 | 2.1 |
|---------|-----|-----|
| Bulk reads | One `GetConfiguration` call returns everything | `GetBaseReport` requested, station replies asynchronously via `NotifyReport` |
| Bulk writes | One `ChangeConfiguration` call per key | One `SetVariables` call carries many updates |
| Schema introspection | Not possible | Stations advertise their schema via `NotifyReport` |
| Per-connector tuning | Not supported | First-class via component instances |
| Reboot requirement | Returned as `RebootRequired` on the response | Same, with finer-grained `Accepted` / `Rejected` / `RebootRequired` per variable |
| Error reporting | Single status per call | Per-variable status array |

For operators with mixed fleets the practical implication is that a single configuration template usually has to be authored twice: once for the 1.6 stations and once for the 2.1 stations. EVtivity CSMS handles each version with the right command and payload, but the template content itself reflects the underlying model.

## Next Steps

- [Configuration Templates](https://www.evtivity.com/docs/csms/station-configuration-templates) to push values to many stations
- [OCPP 1.6 Configuration Keys](https://www.evtivity.com/docs/csms/station-configurations-ocpp16) for the standard keys
- [OCPP 2.1 Components & Variables](https://www.evtivity.com/docs/csms/station-configurations-ocpp21) for the components and variables
