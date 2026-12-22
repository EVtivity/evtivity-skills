Generated from https://www.evtivity.com/docs/csms/security-profiles. Do not edit.

# Security Profiles

What the OCPP security profiles 0 to 3 are, what each one protects, and which one to use.

This page explains the four security profiles of a charging station and helps you choose one. To change the profile of a station, see [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change).

## What a Security Profile Is

A charging station talks to the CSMS over a network, often the public internet. The security profile answers three questions about that connection:

1. How does the station prove who it is?
2. Can others on the network read or change the messages?
3. How does the station know that it reached the real CSMS?

This matters because the messages start and stop charging sessions and carry RFID card numbers and meter values. Without protection, another device can pose as your station, or a false server can take control of it.

A station uses one profile at a time. The CSMS stores the profile of each station and refuses a connection that does not meet it.

## The Four Profiles

The OCPP standard defines profiles 1, 2 and 3. A connection without any security has no profile in the standard, and OCPP 2.1 says that such a setup is not a valid implementation. EVtivity supports it for tests and calls it profile 0. The CSMS shows each profile by name, and the API uses the number.

| | No Auth (0) | Basic Auth (1) | TLS + Basic Auth (2) | Mutual TLS (3) |
|---|---|---|---|---|
| Station proves its identity with | Nothing | Password | Password | Client certificate |
| Connection encrypted | No | No | Yes | Yes |
| Station checks the CSMS | No | No | Yes, by its server certificate | Yes, by its server certificate |
| Address | `ws://` | `ws://` | `wss://` | `wss://` |
| Port of the OCPP server | 7103 | 7103 | 8443 | 8443 |
| You set up | Nothing | Station password | Station password, server certificate | Server certificate, station certificate |
| Use it for | Lab tests | Private networks | Most stations | Highest security |

The address ends with the station ID, for example `ws://csms.example.com:7103/CS-001` or `wss://csms.example.com:8443/CS-001`. A load balancer or gateway in front of the server can use other ports. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart) and [AWS](https://www.evtivity.com/docs/deployment/aws).

### No Auth (Profile 0)

The station sends only its station ID. Anyone who knows the ID can connect as the station, and anyone on the network can read and change the messages. Use it only in a lab, never for a station that drivers use.

### Basic Auth (Profile 1)

The station signs in with a user name, which is its station ID, and a password. This keeps out a device that does not know the password.

Nothing is encrypted, so the password crosses the network in readable form. The station also cannot tell whether it reached the real CSMS. Use it only inside a network you trust, for example a VPN between the station and the CSMS.

### TLS + Basic Auth (Profile 2)

The connection uses TLS, the encryption that also protects websites. The CSMS shows its server certificate, and the station checks that a certificate authority (CA) it trusts signed it and that it names the CSMS address. Only then does the station send its password, encrypted.

Others on the network can neither read nor change the messages, and a false server is refused. The password remains a secret that someone can copy. Whoever has it can connect as that station until you change it.

### Mutual TLS (Profile 3)

"Mutual" means that both sides show a certificate. The connection is encrypted as in profile 2, but the station signs in with its own client certificate instead of a password. There is no password to steal or guess.

The CSMS accepts the certificate only when a CA it trusts signed it and when it is registered as an active certificate of exactly this station. A valid certificate of another station is refused.

Certificates need more care: each station needs its own, and it must be renewed before it expires. See [Certificates](https://www.evtivity.com/docs/csms/certificates#expiration-monitoring).

## Which Profile Should I Use?

- **Stations on the internet, a cellular network or shared Wi-Fi:** TLS + Basic Auth. It protects the connection and needs only one server certificate for all stations.
- **Sites with strict security rules, and stations that support client certificates:** Mutual TLS.
- **Stations that do not support TLS:** Basic Auth, inside a VPN or another private network.
- **A test bench:** No Auth is enough.

Check the station's manual for the profiles it supports. You see the profile of each station in the **Security Profile** column of the **Stations** list and at the top of the station's **Security** tab.

Example: 40 stations connect over cellular routers. All of them support TLS and 5 also support client certificates. Start all 40 on TLS + Basic Auth, then move the 5 stations to Mutual TLS once they hold their certificates.

## Stations Behind a Local Controller

Stations behind a [Local Controller](https://www.evtivity.com/docs/csms/local-controllers) use TLS + Basic Auth or Mutual TLS. A station on No Auth or Basic Auth cannot join.

- The station checks the certificate of the controller, not of the CSMS. It must trust the CA of the controller. See [Install the CA on Members](https://www.evtivity.com/docs/csms/local-controller-certificates#install-the-ca-on-members).
- With TLS + Basic Auth, the controller passes the station's own password to the CSMS.
- With Mutual TLS, the station shows its certificate to the controller, and the controller shows its own certificate to the CSMS. See [Rules for Members](https://www.evtivity.com/docs/csms/local-controller-members#rules-for-members).

## Next Steps

- [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change) to prepare and change a station
- [Station Onboarding](https://www.evtivity.com/docs/guides/station-onboarding) to connect a new station
- [Station Passwords](https://www.evtivity.com/docs/csms/stations#station-passwords)
