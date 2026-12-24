# Maintenance windows

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/maintenance.md`.

1. Site > Maintenance > **Schedule maintenance**. Choose Now or Scheduled, the end time, stations, message, reason and the session policy.
2. The worker sends ChangeAvailability(Inoperative), shows the message, cancels overlapping reservations without a fee, and with **Stop gracefully** stops sessions. At the end it restores the stations.

```bash
curl -s "$EVTIVITY_API/v1/sites/<siteId>/maintenance/events" "${auth[@]}" \
  -d '{"eventType":"one_off","plannedStartAt":"2026-10-10T02:00:00Z","plannedEndAt":"2026-10-10T04:00:00Z","activeSessionPolicy":"ignore","reason":"Panel work"}'
```

Confirm: the Maintenance History columns Taken Offline, Re-asserted and Restored (`references/maintenance-rollout.md`). Reservations in the window fail with `409 RESERVATION_DURING_MAINTENANCE`. For one station with no end time, use Disable Station (`references/station-disable.md`).
