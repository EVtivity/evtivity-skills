Generated from https://www.evtivity.com/docs/simulator/meter-values. Do not edit.

# Simulated Meter Values

How the simulator works out the power, energy and other readings of a charging session.

Once a transaction is active, the simulator emits realistic meter values on a periodic timer. The same formula runs in both standby and chaos modes. Chaos only differs by triggering transactions automatically. The values are deterministic physics, not random walks; the only stochastic element is a small per-tick jitter on the power level.

## Tick Interval

The meter loop fires every `MeterValueSampleInterval` (1.6) or `SampledDataCtrlr.TxUpdatedInterval` (2.1) seconds, default **10 s**. Each tick advances internal simulation state and emits `MeterValues` (1.6) or `TransactionEvent(Updated, triggerReason=MeterValuePeriodic)` (2.1) carrying the configured measurands.

## Power Formula

**AC connectors** (Type1, Type2):

```
power = min(maxPowerW, powerLimitW, carLimitW) × (0.97 + random × 0.03)
```

The car draws 97 to 100% of what it may take: the lowest of the connector's `maxPowerW` on the phases in use, the current power limit and the car's own limit.

**DC connectors** (CCS1, CCS2, CHAdeMO):

```
if soc < 80:
  fraction = 0.95
else:
  fraction = 0.95 - ((soc - 80) / 20) × 0.75   // tapers 0.95 -> 0.20

power = min(maxPowerW, carLimitW) × fraction × (0.95 + random × 0.10)
```

Constant ~95% up to 80% SoC, then linear taper from 95% down to 20% as SoC climbs from 80% to 100%. This mimics how real batteries reduce DC fast-charge power at high SoC to protect cell health.

**Idle** (no current flow during a transaction): `power = 0`. Energy does not accumulate that tick.

## Power Capping

If a charging profile (`SetChargingProfile`) or a site-level load-management limit is in effect, the computed power is clipped:

```
power = min(power, powerLimitW)
```

This is how the simulator participates in smart charging and site-level load management.

## Energy Integration

Energy is the integral of power over time. Each reading adds the energy of the time since the last one:

```
meterWh += power × seconds / 3600     // Wh = W × hours
```

`seconds` is the time since the last reading: at least 10 seconds, at most two intervals. A 7 kW charger adds ~19.4 Wh in 10 seconds and ~116.7 Wh in 60 seconds. The energy register is cumulative across the session and reported as `Energy.Active.Import.Register` on each meter value message.

## Other Simulated State

The same generator computes voltage, current, SoC, temperature, and frequency on each tick using the formulas below. None of these affect the energy register directly; they exist so the meter value report carries a realistic full set of measurands.

**Voltage** (V):

```
// AC: nominal ±2 V grid jitter
voltage = profile.voltage - 2 + random × 4

// DC CCS1 / CCS2: 350-500 V random per tick
voltage = 350 + random × 150

// DC CHAdeMO: 300-450 V random per tick
voltage = 300 + random × 150
```

The DC range models the battery pack voltage, which the EV controls, as it shifts during the charge.

**Current** (A): derived from power, not random.

```
// AC (split across phases)
currentA = power / voltage / phasesInUse

// DC (single phase)
currentA = power / voltage
```

**SoC** (%): starts at a random 15-30% on session start, ramps up each tick, caps at 100%.

```
// On session start
soc = 15 + random × 15

// AC + DC tick
soc = min(100, soc + tickWh / (batteryKwh × 10))
```

The battery is 60 kWh by default, 400 kWh for a bus, 500 kWh for a semi truck and 200 kWh for a box truck. SoC therefore rises with the energy delivered, and slows during the high-SoC taper. At 100% the car draws nothing.

**Temperature** (°C): warms while charging, cools while idle. Bounded 25 to 45 °C.

```
// Charging tick
temperature = min(45, 25 + tickCount × 0.5)     // climbs 0.5 °C/tick

// Idle tick
temperature = max(25, temperature - 0.2)        // cools 0.2 °C/tick
```

Reported as `Temperature` (1.6 only, not in the OCPP 2.1 measurand enum).

**Frequency** (Hz): random grid frequency around 50 Hz.

```
frequency = 49.9 + random × 0.2                 // 49.9-50.1 Hz
```

Hz is not in the OCPP 1.6 `unit` enum, so the unit is omitted on 1.6 messages even when `Frequency` is requested as a measurand.

**Reactive power** (var): a fixed fraction of active power.

```
reactiveImport = floor(power × 0.1)             // 10% of active power
```

Only emitted if `Power.Reactive.Import` is in the configured measurand list.

**Energy.Active.Export.Register / Power.Active.Export / Current.Export**: always `0`. The simulator does not currently model V2G export. Discharging events are reported via OCPP 2.1 `chargingState=Discharging` for status display only.

**Power.Offered**: always reported as `maxPowerW` (the connector's nameplate ceiling), regardless of any active charging profile cap. This matches real station behavior: `Power.Offered` is what the connector *can* deliver, not what it is currently delivering.

## Measurands

During an active transaction, the simulator generates realistic meter values at the configured interval. Supported measurands:

| Measurand | Unit | Description |
|-----------|------|-------------|
| Energy.Active.Import.Register | Wh | Cumulative energy consumed |
| Energy.Active.Export.Register | Wh | Cumulative energy exported (V2G) |
| Power.Active.Import | W | Current power draw |
| Power.Active.Export | W | Current power export |
| Power.Reactive.Import | var | Reactive power import |
| Current.Import | A | Current draw |
| Current.Export | A | Current export |
| Voltage | V | Line voltage |
| SoC | % | State of charge |
| Temperature | Celsius | Connector temperature |
| Frequency | Hz | Grid frequency |
| Power.Offered | W | Maximum available power |

Measurands and reporting intervals are configurable via OCPP SetVariables (2.1) or ChangeConfiguration (1.6).

## Standby and Chaos Mode

| Mode | When meter values flow | What starts a transaction |
|---|---|---|
| `standby` | While a transaction is active | Operator clicks Start in the dashboard or portal, or the CSMS sends RemoteStart |
| `chaos` | While a transaction is active | Operator/CSMS commands, plus the ChaosOrchestrator's random action picks (see [Chaos Mode](https://www.evtivity.com/docs/simulator/operating-modes#chaos-mode) for the full action list and state filter) |

In both modes, once a transaction is running, the same loop produces the same physics-shaped curve. Chaos mode does not add randomness to the meter values themselves, only to when sessions start and stop.

## Next Steps

- [Simulator Actions](https://www.evtivity.com/docs/simulator/actions) to set the car's own limit when you plug in
- [Automatic Simulation](https://www.evtivity.com/docs/simulator/automatic-simulation) to watch load management limit these values
