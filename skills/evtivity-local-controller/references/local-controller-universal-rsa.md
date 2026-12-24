Generated from https://www.evtivity.com/docs/csms/local-controller-universal-rsa. Do not edit.

# Add an RSA Server Certificate

Add an RSA server certificate to a controller in Universal mode, for stations that support nothing else.

Most stations need only one server certificate on the controller, an EC certificate. Add an RSA certificate only for stations that support nothing else: they offer only the cipher suites `TLS_RSA_WITH_AES_128_GCM_SHA256` and `TLS_RSA_WITH_AES_256_GCM_SHA384` when they connect. Ask the station maker when you are not sure.

The controller then serves both certificates. Each station gets the one it supports, and newer stations keep getting the EC certificate.

## Before You Start

- The controller runs in Universal mode, and you are signed in to its admin page. See [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start).
- You have an RSA certificate for the controller, from a CA the stations trust, and its private key.

## Upload the RSA Certificate

1. Click **Certificate**.
2. Under **Station-Facing RSA Server Certificate**, paste the **RSA certificate chain**, the station-facing certificate first. It must be valid now and name the controller's station address host. Issue it with the key usage `keyEncipherment`, which these cipher suites need.
3. Paste the **RSA private key**, at least 2048 bits. Enter the **Key passphrase** only when the key is encrypted.
4. Enter the **Admin password** and click **Upload**.

The certificate applies at once. The stations must trust the CA that signed it.

![The Certificate page with the Station-Facing Server Certificate, Station Client CA, Member Certificate Rules and Controller Client Certificate cards.](https://www.evtivity.com/screenshots/csms/lc-admin-certificate.png)

## What the Controller Serves

**Served Server Certificates** at the top of the page lists what the stations get now, with the **Key type**, **Subject** and **Valid until**. The certificate you started the controller with is in the bootstrap file. Only a certificate under **Station-Facing Server Certificate** replaces it:

| You uploaded | Stations get |
|---|---|
| Nothing | The bootstrap certificate |
| Only an RSA certificate, under **Station-Facing RSA Server Certificate** | The bootstrap certificate, or the RSA certificate when the station supports only RSA |
| Only a certificate under **Station-Facing Server Certificate** | The uploaded certificate. The bootstrap certificate is no longer used. |
| Both | The first uploaded certificate, or the RSA certificate when the station supports only RSA |

The table assumes an EC certificate in the bootstrap file. The controller serves one certificate of each key type, so an uploaded RSA certificate takes the place of a bootstrap RSA certificate.

> **Warning:**
>
> Upload an EC certificate under **Station-Facing Server Certificate**, never an RSA one. An RSA certificate there replaces the bootstrap EC certificate, and stations that support only EC certificates can no longer connect.

To stop serving the RSA certificate, open **Remove the RSA server certificate**, check **I want to remove the RSA server certificate.**, enter the **Admin password** and click **Remove**. Stations that support only RSA can then no longer connect.

The **Status** page warns 30 days before a station certificate expires. Stations cannot connect with an expired certificate.

## Next Steps

- [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates)
- [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway)
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting)
