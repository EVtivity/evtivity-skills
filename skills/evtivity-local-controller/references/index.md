Generated from the page titles and descriptions of https://www.evtivity.com/docs. Do not edit.

# Page index

Every documentation page of this skill, in website menu order. The files are in this directory.

- `local-controllers.md`: Local Controllers. Learn what an OCPP Local Controller does, and when a site needs one.
- `local-controller-turn-on.md`: Turn On Local Controllers. Turn the Local Controllers feature on in the settings, and see what the CSMS does while it is off.
- `local-controller-how-it-works.md`: How a Local Controller Works. A plain overview of what a Local Controller does online and offline, its two modes, and the safety rules it follows, station certificates included.
- `local-controller-session-limits.md`: Session Limits From the CSMS. How a Local Controller keeps the session limits the CSMS sets and applies them to each EVSE.
- `local-controller-limit.md`: How the Controller Keeps Its Limit. Which charging profiles a Local Controller sends to a station, and what it does with CSMS commands that could lift its limit.
- `local-controller-certificate-checks.md`: How the Controller Checks Station Certificates. The rules a Local Controller follows for stations that sign in with a client certificate.
- `local-controller-rules.md`: The Rules a Local Controller Follows. The safety, offline, power sharing and update rules behind every decision of a Local Controller.
- `local-controller-try.md`: Try It Without a Charger. Test the EVtivity Local Controller in both modes on one machine, with the CSMS from the Quick Start and simulated stations.
- `local-controller-gateway.md`: Prepare the Gateway. Create the folders, the passphrase, the key files and the first server certificate the EVtivity Local Controller needs on its gateway.
- `local-controller-hardware.md`: Controller Hardware. Pick the gateway the EVtivity Local Controller runs on, and place it so it keeps working at the site.
- `local-controller-site-security.md`: Local Controller Site Security. Protect a Local Controller at the site: the network, the open ports, remote access, the cabinet and what to do when a gateway is stolen.
- `local-controller-evtivity-mode.md`: EVtivity Mode. Run the EVtivity Local Controller with the EVtivity CSMS, from the CSMS setup and the bootstrap file to the member stations and power sharing.
- `local-controller-universal-mode.md`: Universal Mode. Run the EVtivity Local Controller with any OCPP CSMS. You set the CSMS address, the stations, the panel layout and certificate sign-in for stations on its own admin page.
- `local-controller-universal-start.md`: Start the Controller in Universal Mode. Start the EVtivity Local Controller in Universal mode, set up its admin page and connect it to your CSMS.
- `local-controller-universal-layout.md`: Panel Layout in Universal Mode. Enter the panel, its circuits and its stations on the admin page, so the controller shares the power among them.
- `local-controller-universal-stations.md`: Connect Stations in Universal Mode. Choose which stations the controller admits, set how RFID cards work offline, and point the stations at the controller.
- `local-controller-universal-limits.md`: Charging Limits From Your CSMS. What your CSMS notices when it sets charging limits on a station behind a controller in Universal mode.
- `local-controller-universal-certificates.md`: Certificates in Universal Mode. Sign stations in with client certificates on a controller in Universal mode.
- `local-controller-universal-rsa.md`: Add an RSA Server Certificate. Add an RSA server certificate to a controller in Universal mode, for stations that support nothing else.
- `local-controller-universal-manage.md`: Move or Recover a Universal Controller. Move a controller in Universal mode to another CSMS, or reset the lost password of its admin page.
- `local-controller-certificates.md`: Local Controller Certificates. How the server certificates of Local Controllers get signed, automatically or by hand, and when they expire.
- `local-controller-ca.md`: Set Up the Local Controller CA. Set up the CA that signs controller server certificates, install it on the member stations, and change it later.
- `local-controller-sign-certificate.md`: Sign or Replace a Controller Certificate. Sign the certificate request of a Local Controller by hand, or have the controller request a new certificate now.
- `local-controller-station-organization.md`: Station Certificate Organization. Have a Local Controller check which company the client certificate of a station names.
- `local-controller-register.md`: Register a Local Controller. Register a Local Controller before it connects, and handle a station that reports itself as an unregistered controller.
- `local-controller-setup-code.md`: Set Up a Local Controller With a Setup Code. Create a one-time setup code in the CSMS and enter it on the admin page of the Local Controller.
- `local-controller-page.md`: The Local Controller Page. Every tab and field of a Local Controller page, with the permission each tab needs.
- `local-controller-manage.md`: Manage a Local Controller. Set what a Local Controller does for its members, fill its Local Auth List, change its CSMS password, or delete it.
- `local-controller-members.md`: Local Controller Members. Connect stations through a Local Controller and back to the CSMS directly, and see what the member list and the station page show.
- `local-controller-power-sharing.md`: Local Power Sharing. How a Local Controller shares one power budget among the stations of a panel, also while the CSMS is unreachable.
- `local-controller-delegate-panel.md`: Delegate a Panel. Hand a panel of a site to a Local Controller, and take it back.
- `local-controller-offline.md`: Local Controller Offline Operation. See what a site with a Local Controller does while the CSMS is unreachable, which alerts you get, and what happens when the site is back.
- `local-controller-storage.md`: When the Controller's Storage Fills Up. How long a Local Controller can store messages during an outage, and what it drops when its storage is full.
- `local-controller-held-messages.md`: Held Transaction Messages. Find out why the CSMS refused a transaction message a Local Controller holds, and have the controller send it again.
- `local-controller-troubleshooting.md`: Local Controller Troubleshooting. Find the cause and the fix when a station, a session or a command behind a Local Controller does not work.
- `local-controller-firmware.md`: Local Controller Firmware. Serve station firmware from a Local Controller in a firmware campaign.
- `local-controller-update.md`: Update or Restart a Local Controller. Update the software of a Local Controller from the CSMS or by hand, and restart the controller.
- `local-controller-other-vendors.md`: Controllers From Other Vendors. Connect an OCA Local Controller from another vendor to the EVtivity CSMS, and see what works with it today.
