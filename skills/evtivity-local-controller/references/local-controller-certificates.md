Generated from https://www.evtivity.com/docs/csms/local-controller-certificates. Do not edit.

# Local Controller Certificates

How the server certificates of Local Controllers get signed, automatically or by hand, and when they expire.

This page explains how the server certificates of Local Controllers get signed, when a request waits for you, and which certificates the controller serves.

## Overview

Stations connect to a Local Controller over TLS. They check the controller's **server certificate**, which names only the controller's DNS name and is valid for at most 90 days. The controller creates its own key and sends the CSMS a signing request. The CSMS signs it in one of two ways:

- **Automatically**, with the **Local Controller CA** you set up in Settings. The CSMS signs each request at once, valid for 90 days.
- **By hand**, without a Local Controller CA. You sign the request with your own CA outside the CSMS and paste the signed chain on the controller page.

The CSMS accepts a signing request only on the registered controller's own connection, and only for exactly its DNS name. Any other request is refused.

Stations must trust the CA that signed the controller certificate. With a Local Controller CA, **Install CA on Members** on the controller page installs it on the member stations.

## In This Section

- [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca): Set up the CA that signs controller server certificates, install it on the member stations, and change it later.
- [Sign or Replace a Controller Certificate](https://www.evtivity.com/docs/csms/local-controller-sign-certificate): Sign the certificate request of a Local Controller by hand, or have the controller request a new certificate now.
- [Station Certificate Organization](https://www.evtivity.com/docs/csms/local-controller-station-organization): Have a Local Controller check which company the client certificate of a station names.

## Automatic Signing

With a Local Controller CA, the controller page shows that the CSMS signs the server certificate at once. The controller requests a certificate after it boots and before its current one expires, and the CSMS signs each request for 90 days.

The CSMS signs automatically only when all of these hold:

- The controller's DNS name is under the suffix. `lc01.lc.example.com` is under `lc.example.com`. `lc.example.com` itself and `lc01.example.com` are not.
- The controller reports **Certificate Requests Supported** as **Yes**.
- Automatic signing is not held for the controller.

A request that fails one of these waits on the **Details** tab of the controller page as **Request waiting for signature**.

![The Server Certificate card of a controller whose certificate the CSMS signed.](https://www.evtivity.com/screenshots/csms/local-controller-certificate.png)

### Automatic Signing Hold

Automatic signing is held for a controller after:

- Its **DNS Name** changes.
- A new Local Controller CA is generated or uploaded while the controller exists.

The **Details** tab then says that the next certificate request waits for you. Click **Sign Certificate** on each waiting request, usually one for the EC and one for the RSA certificate. The CSMS signs them with the Local Controller CA, and signing is automatic again.

While a Local Controller CA is set up, registering a controller and changing its DNS name need `certificates:write` too.

## EC and RSA Certificates

The controller requests two server certificates, one for each key type:

- An **EC** certificate (P-384). Most stations use it, and every station that supports both gets this one.
- An **RSA** certificate (3072 bits), for stations that support only RSA.

With a Local Controller CA, you do nothing: the CSMS signs both requests at once, and the controller installs both. Without one, two requests wait on the **Details** tab. Sign each of them.

Until its EC certificate is installed, the controller serves the certificate of its bootstrap file. The installed EC certificate then replaces it. An installed RSA certificate alone does not replace it: the controller serves both.

Each certificate is renewed on its own. **Expires** shows the earlier of the two dates, and the expiry alerts follow that date.

## Expiry Alerts

The CSMS sends **Local Controller Certificate Expiring** once at 30, 14 and 7 days before a controller certificate expires. See [Email Notifications](https://www.evtivity.com/docs/csms/local-controller-offline#email-notifications).

## Next Steps

- [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca)
- [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register)
- [Certificates](https://www.evtivity.com/docs/csms/certificates)
