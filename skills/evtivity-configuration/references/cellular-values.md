Generated from https://www.evtivity.com/docs/configuration/cellular-values. Do not edit.

# Why the Cellular Values

The reason for each value of the Cellular data plan, with the measurements and sources behind it.

This page explains why the Cellular data plan uses each of its values, and what happens when you set them lower or higher.

## Carrier NAT Timeouts and Keep-Alive

Mobile carriers put stations behind NAT. A NAT mapping without traffic expires, and the carrier drops the connection without telling either side. Measured cellular NAT idle timeouts are 255 to 300 seconds ([NetPiculet](https://web.eecs.umich.edu/~zmao/Papers/netpiculet.pdf), [carrier-grade NAT timeouts](https://blog.wirelessmoves.com/2020/09/carrier-grade-nat-timeouts-and-how-to-configure-your-xmpp-server.html), [AWS re:Post](https://repost.aws/questions/QUhOcqMNk0Sc2VGkxHwij05Q/cellular-iot-devices-cannot-stay-connected-to-aws)). RFC 5382 asks for at least 2 hours 4 minutes, but carriers do not follow it. No values are published for LTE-M and NB-IoT.

The station and the CSMS both ping every 240 seconds, below that range. Any frame resets the NAT timer, so the CSMS pings only after 240 seconds without a frame from the station: when the station pings on its own, the CSMS sends no pings. The CSMS keeps its ping on so a station that does not ping still keeps its connection. The Open Charge Alliance names 50 to 600 seconds as the ping range ([OCA, Improving Uptime Monitoring](https://openchargealliance.org/wp-content/uploads/2024/08/improving_uptime_with_ocpp_v1_2.pdf)).

A load balancer or proxy between the stations and the CSMS has its own idle timeout. Keep it above the largest ping interval plus 30 seconds. The AWS deployment sets the load balancer idle timeout to 600 seconds ([ALB attributes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html)). On Kubernetes, check the idle or read timeout of your ingress or gateway.

## Heartbeat

The heartbeat tells the station the CSMS time and tells the CSMS the station is there. With pings keeping the connection alive, the heartbeat is needed less often. OCPP-J 1.6, section 5.3, says WebSocket pings can replace most heartbeats, but not the clock sync. OCPP 1.6 section 4.6 recommends at least one heartbeat a day. Vendors use 900 seconds (GreenFlux) up to 86,400 seconds (Zaptec, Monta, [Monta changelog](https://changelog.monta.com/en/optimized-ocpp-heartbeat-interval-for-improved-scalability)). The Cellular plan uses 3600: the station clock is checked every hour and the CSMS still notices a station that stopped sending.

## Meter Values

Every reading while charging is one message, and each value makes it larger. OCPP gives 300 seconds as its example interval. Monta reads every 180 seconds with energy only; eMabler uses 60 to 180 seconds ([Monta](https://monta.com/help/integrations-advanced-developer/ocpp-configuration-for-charge-points-a-short-explainer), [eMabler](https://docs.emabler.com/docs/emabler-ocpp-configuration-parameters-guide)).

The Cellular plan reads an AC station every 300 seconds with energy and power, and a DC station every 60 seconds with energy, power and state of charge. DC reads faster for three reasons:

- A DC session is short. A 30-minute session read every 300 seconds gives only six readings, too few to follow its power curve.
- The power of a DC session changes fast as the battery fills, and [load management](https://www.evtivity.com/docs/csms/load-management) shares the site's power from the readings. Older readings mean the load manager works on old power values.
- The state of charge tells the driver and the CSMS how far the session is. AC stations do not report it.

GreenFlux uses the same split: AC every 900 seconds (300 with smart charging) and DC every 300 seconds (30 with smart charging) ([GreenFlux](https://greenflux.helpkit.so/13d17d68194280c7bed4d86435b26298)). On the Wi-Fi or wired plan, AC reads every 60 seconds and DC every 30.

Idle (clock-aligned) readings are off on the Cellular plan. The transaction start and end messages carry the energy register, and the CSMS does not need readings of an idle station. Set the idle reading interval to 900 when you need interval data, for example for a utility report.

## Compression

The CSMS supports WebSocket compression (permessage-deflate, RFC 7692) on every station connection, on the plain and the TLS ports. OCPP 2.0.1 and 2.1 require the CSMS to support it (OCPP 2.0.1 part 4, section 3.3; OCPP 2.1 part 4, section 3.4). They recommend it for stations to reduce mobile data.

- A station uses it when its WebSocket client offers it in the handshake. Many station firmwares have a setting for it, or always offer it.
- No station setting for it exists in OCPP. A station that does not offer it still works, uncompressed.
- The station compresses what it sends. A meter reading of 1,318 B shrinks to about 300 B on its own, and to about 50 B when the station keeps its compression state between messages. The CSMS compresses only its messages of 1,024 B or more; most replies are smaller.

The `OCPP_WS_COMPRESSION` environment variable (default `true`) turns compression off on the CSMS, for example to read the frames while you debug. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables).

## TLS

Every reconnect costs a TLS handshake. Use TLS 1.3, an ECDSA P-256 certificate and a short certificate chain, and let the station resume sessions with session tickets. A mutual TLS handshake with an ECDSA certificate takes about 3.8 kB, with RSA about 5.4 kB ([TLS overhead](https://www.ietf.org/archive/id/draft-mattsson-uta-tls-overhead-00.xml), [ECC handshake](https://techcommunity.microsoft.com/blog/iotblog/40-smaller-tls-handshake-with-ecc-cert-for-iot-hub/1943081), [TLS 1.3 IoT profile](https://datatracker.ietf.org/doc/html/draft-ietf-uta-tls13-iot-profile-14), [NB-IoT TLS study](https://arxiv.org/pdf/2309.03338)).

## Modem Power Saving

LTE-M and NB-IoT modems can sleep with PSM (Power Saving Mode) and eDRX (extended discontinuous reception). While the modem sleeps, the station cannot receive a remote start, a stop or a configuration change. A charging station has mains power, so run PSM off and eDRX off or short ([Soracom](https://developers.soracom.io/en/docs/air/edrx-psm-timers), [GSMA](https://www.gsma.com/iot/resources/what-is-the-difference-in-data-throughput-between-lte-m-nb-iot-and-3g-or-4g/)). These are modem settings of the station, not OCPP settings.

## Risks of Going Too Low

- Pings above the carrier NAT timeout: the carrier drops the connection without a close. The CSMS sees the station offline only after the ping timeout, remote commands fail until the station reconnects, and each reconnect costs 5 to 7 kB.
- A long heartbeat without pings: an outage can go unnoticed for a day.
- Long reading intervals while charging: load management and the session view work on older data, most on DC stations.
- PSM or long eDRX: the station misses remote starts and stops.
- Pings or heartbeats far below the defaults: more data for no gain, and some networks treat very frequent traffic as abuse (GreenFlux warns a charger can be blocked).

## Next Steps

- [Set Up Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-setup) to apply the values to your stations
- [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults) for the setting keys, ranges and message sizes
