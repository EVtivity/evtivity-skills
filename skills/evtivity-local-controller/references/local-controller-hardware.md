Generated from https://www.evtivity.com/docs/csms/local-controller-hardware. Do not edit.

# Controller Hardware

Pick the gateway the EVtivity Local Controller runs on, and place it so it keeps working at the site.

This page lists what the EVtivity Local Controller needs to run, and how to place the gateway at the site.

## Overview

The controller runs on a site gateway, a small industrial computer in the electrical room or the charger cabinet. It ships as a Docker image, `ghcr.io/evtivity/evtivity-local-controller`, for Linux on 64-bit ARM (arm64) and 64-bit Intel or AMD (x64). The same requirements apply in Universal mode and EVtivity mode.

## Minimum

| Part | Requirement |
|---|---|
| Processor | 64-bit, arm64 or x64. 32-bit ARM (armv7) is not supported. |
| Memory | 2 GB RAM |
| Storage | 16 GB industrial-grade eMMC or SSD. SD cards are not supported. |
| Operating system | Linux with glibc 2.34 or newer: Debian 12, Ubuntu 22.04, RHEL 9 or newer |
| Software | Docker, and systemd for the update helper that installs controller updates |
| Network | Ethernet |

The controller also needs a DNS name that the stations reach on the site network.

## Recommended

- 4 processor cores, 4 GB RAM and 32 GB eMMC.
- Two Ethernet ports: one for the site network with the stations and the admin page, one for the uplink to the CSMS.
- DIN rail mount, an operating range of -20 to 60 C or wider, and 24 V DC input.
- LTE, built in or through a router, for sites without a wired uplink.
- A TPM 2.0 or a secure element, when the gateway has one, to protect the keys.

Two gateways that meet this:

| Gateway | Operating temperature | Housing | Power |
|---|---|---|---|
| Revolution Pi Connect 5 | -25 to 60 C ([data sheet](https://revolutionpi.com/shop/en/mwdownloads/download/link/id/81)) | IP20 | 24 V DC (10.8 to 28.8 V DC) |
| Moxa UC-3400A | -40 to 70 C ([data sheet v1.3](https://www.moxa.com/getmedia/8dd92a8f-a20f-489c-9066-28fd3c8116d4/moxa-uc-3400a-series-datasheet-v1.3.pdf)) | IP30 | See the data sheet |

## Where to Place It

- **Indoors** in the electrical room or the charger cabinet.
- **Outdoors** only inside an enclosure rated IP54 or higher, or NEMA 3R or 4X, out of direct sun where possible. Both gateways above are IP20 or IP30 and need that enclosure outdoors. An IP rating covers solid objects and water only. A NEMA type also covers icing and corrosion, so the two are not equivalent ([NEMA enclosure FAQ](https://www.nema.org/Standards/About-Standards/Documents/FAQ-Enclosures.pdf), question 11).

> **Warning:**
>
> The temperature inside an enclosure is higher than the air outside. The gateway's own heat and the sun raise it. A gateway rated only for the outside temperature can overheat and stop, and the site then loses offline charging and power sharing. Pick a gateway rated for the temperature inside the enclosure.

Example: one sizing method divides the heat load by the enclosure surface and reads the rise from a chart. 300 W in a 48 x 36 x 16 in enclosure of 42 ft2 gives a rise of about 16.7 C (30 F) ([Elliott Electric heat dissipation guide](https://elliottelectric.com/StaticPages/ElectricalReferences/Guides/Heat_Dissipation_Electrical_Enclosures.aspx)). A light enclosure color and a sun shield lower the gain from the sun.

- **Humidity**: keep the inside of the enclosure non-condensing. Use an enclosure heater controlled by a hygrostat and a drain vent that equalizes pressure.
- **Power**: a stable 24 V DC or mains supply within the gateway's input range.
- **Cellular**: mount the LTE antenna outside a metal enclosure. A metal enclosure can cut the signal by about 25 dB at 850 MHz, and metal near the antenna detunes it ([Power Monitors white paper](https://powermonitors.com/whitepapers/blog-cell-signal-strength-inside-metal-enclosures/)).

## Network

- Connect the stations and the admin page to the site network, and the uplink to the internet.
- Open the station port and the admin port (`9443` by default) toward the site network only. The admin page should not be reachable from the internet.
- The controller holds up to 200 stations.

## Next Steps

- [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway): create the folders, the key files and the first certificate.
- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode): start the controller and set it up for any OCPP CSMS.
- [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register): set it up with the EVtivity CSMS.
