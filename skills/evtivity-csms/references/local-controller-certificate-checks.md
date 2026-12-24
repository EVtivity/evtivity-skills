Generated from https://www.evtivity.com/docs/csms/local-controller-certificate-checks. Do not edit.

# How the Controller Checks Station Certificates

The rules a Local Controller follows for stations that sign in with a client certificate.

The controller never lets a weak sign-in through. This page lists its rules. They apply to stations that sign in with a client certificate (security profile 3). See [Set Up Certificate Sign-In for Stations](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-up-certificate-sign-in-for-stations).

- **Every check, every time.** A station certificate counts only when a CA the controller trusts issued it, directly or through up to 3 intermediate certificates the station sends. It must also be valid now, carry one common name (CN) equal to the station identity and allow client authentication. When a CSO name is set, its organization (O) must match, and its fingerprint must not be denied.
- **A failed certificate never falls back.** A station whose certificate fails is refused, even when it also sends the correct password.
- **Profile 3 means certificate only.** A station set to profile 3 never signs in with a password.
- **The controller clock decides.** Validity is checked at the controller's clock with no grace period. A wrong clock refuses valid certificates rather than accept expired ones.
- **A change closes what it no longer admits.** A new or removed CA, a denied certificate, a new CSO name or a profile change checks every open connection again. The ones that no longer pass close, and the station must sign in again. The controller checks once more right before a new connection counts as open.
- **An expired controller certificate is never sent.** Without a valid controller client certificate, profile 3 stations wait (503) instead of reaching the CSMS.
- **No online revocation check.** The controller checks no revocation list, so it works offline. Deny a revoked certificate by its fingerprint, or remove the station.

## Next Steps

- [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates)
- [Station Certificate Organization](https://www.evtivity.com/docs/csms/local-controller-station-organization)
- [The Rules a Local Controller Follows](https://www.evtivity.com/docs/csms/local-controller-rules)
