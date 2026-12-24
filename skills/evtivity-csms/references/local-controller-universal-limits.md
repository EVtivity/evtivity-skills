Generated from https://www.evtivity.com/docs/csms/local-controller-universal-limits. Do not edit.

# Charging Limits From Your CSMS

What your CSMS notices when it sets charging limits on a station behind a controller in Universal mode.

This page explains what your CSMS notices when it sends charging limits to a station behind a controller in Universal mode.

## Session Limits From Your CSMS

Your CSMS can still set a charging limit for a session, or a default limit for new sessions, on a station behind the controller. With a panel layout stored, the controller keeps each such limit, answers your CSMS and applies it as its own limit on the EVSE, never above what your CSMS set. Reads of these limits show what the controller keeps, so your CSMS sees its own limits as it sent them. A clear goes to the station, and the controller also removes the limits it keeps that the clear matches. See [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-session-limits).

## Station Limits From Your CSMS

Your CSMS can keep sending charging profiles and settings to the stations. The controller passes each command to the station unchanged. Its own station maximum sits at the highest stack level each station accepts, so it stays the limit. What your CSMS notices:

- A station maximum below that stack level goes out at once. The controller never gives the station more than it.
- A command that could lift the controller's limit can take up to your CSMS timeout to be answered. Examples are a station maximum at the top stack level and a clear of every charging profile. It waits until the other stations leave room for the station at its full rating.
- When room does not come in time, your CSMS gets the OCPP error `InternalError`. Send the command again later.
- Replies to `GetChargingProfiles` and `GetCompositeSchedule` come from the station and include the controller's own profiles.

For the most power on each station, have your CSMS do three things:

- Send station maximums below the station's top stack level.
- Leave smart charging on.
- Clear only the charging profiles it set.

See [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit).

## Next Steps

- [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-session-limits)
- [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit)
- [Connect Stations in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-stations)
