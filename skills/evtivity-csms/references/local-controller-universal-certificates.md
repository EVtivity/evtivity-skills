Generated from https://www.evtivity.com/docs/csms/local-controller-universal-certificates. Do not edit.

# Certificates in Universal Mode

Sign stations in with certificates and add an RSA server certificate.

## Set Up Certificate Sign-In for Stations

By default, each station signs in to the controller with its password (security profile 2). With certificate sign-in (security profile 3), a station proves its identity with a client certificate instead. You can use both on one controller.

The station presents its certificate to the controller, and the controller checks it. The controller then opens the station's CSMS connection with the controller's own client certificate, as the Open Charge Alliance (OCA) note asks (LC.082). The CSMS sees the station identity in the address and the controller's certificate.

Example: a depot has four stations. `CS-DEPOT-01` and `CS-DEPOT-02` keep their passwords. `CS-DEPOT-03` and `CS-DEPOT-04` sign in with certificates from the CA `Depot Stations Root CA` of the company `Example CPO`.

### Before You Start

- A certificate authority (CA) for the station certificates. Use the root or issuing CA that already signed your stations' certificates, for example the CA your CSMS signs station certificates with, or create your own root.
- For each station, a client certificate from that CA. Its only common name (CN) is the station identity, exactly as the CSMS knows it, and it allows client authentication.
- A client certificate and key for the controller, from a CA your CSMS trusts, that allows client authentication.
- A CSMS that accepts the controller's certificate for each of these station identities. The CSMS must check that the station belongs to the controller (OCA LC.083). Many CSMSs accept only a certificate whose CN is the station identity: ask your CSMS provider before you start.

### Create Your Own Root

Skip this when your stations already have certificates from a CA. With OpenSSL, create the root once and keep its key offline:

```bash
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes \
  -keyout stations-ca.key -out stations-ca.pem -days 3650 \
  -subj "/O=Example CPO/CN=Depot Stations Root CA" \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign"
```

Then issue one certificate per station, with the station identity as its CN:

```bash
printf 'extendedKeyUsage=clientAuth\nkeyUsage=critical,digitalSignature\nbasicConstraints=critical,CA:FALSE\n' > station.ext
openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes \
  -keyout cs-depot-03.key -subj "/O=Example CPO/CN=CS-DEPOT-03" -out cs-depot-03.csr
openssl x509 -req -in cs-depot-03.csr -CA stations-ca.pem -CAkey stations-ca.key \
  -CAcreateserial -days 825 -sha256 -extfile station.ext -out cs-depot-03.pem
```

Install the certificate and its key on the station with the station maker's tool.

### Upload the Station Client CA

1. Click **Certificate**.
2. Under **Station Client CA**, paste the CA into **CA certificates**: PEM, 1 to 4 CA certificates, 64 KiB at most. Upload the root or issuing CA. A station may send up to 3 intermediate certificates with its own.
3. Enter the **Admin password** and click **Upload**.

The table shows each CA's **Subject**, **SHA-256 fingerprint** and **Valid until**. The CA applies at once, without a restart.

![The Certificate page with the Station-Facing Server Certificate, Station Client CA, Member Certificate Rules and Controller Client Certificate cards.](https://www.evtivity.com/screenshots/csms/lc-admin-certificate.png)

### Set the Member Certificate Rules

Both rules are optional. Under **Member Certificate Rules**:

1. In **CSO name**, enter your company name to require it as the organization (O) of every station certificate, as OCPP A00.FR.404 asks, for example `Example CPO`. Leave it empty for no check.
2. In **Denied certificates**, enter the SHA-256 fingerprint of each revoked station certificate, one per line, at most 500. The controller checks no revocation list online.
3. Enter the **Admin password** and click **Save**.

### Upload the Controller Client Certificate

1. Under **Controller Client Certificate**, paste the **Client certificate chain**, the controller's certificate first.
2. Paste the **Private key**. Enter the **Key passphrase** only when the key is encrypted.
3. Enter the **Admin password** and click **Upload**.

The card shows the certificate's subject and its end date. The key is stored encrypted and never shown.

### Set Stations to Certificate

1. Click **Members**.
2. Check that each station is in **Station identities**. This list is needed also with a panel layout, unless **Admit any station the CSMS accepts** is checked.
3. Enter each station that signs in with a certificate in **Profile 3 stations**, one per line, for example `CS-DEPOT-03` and `CS-DEPOT-04`.
4. Enter the **Admin password** and click **Save**.

A profile 3 station never signs in with a password. When it offers only a password, the controller refuses it. When it sends a password with a valid certificate, the controller ignores the password.

### Make Sure the CSMS Trusts the Controller

1. At the CSMS, set each profile 3 station to security profile 3, and let the CSMS accept the controller's client certificate for it.
2. Point one profile 3 station at the controller.
3. On the **Status** page, check that **Connected stations** lists it. At the CSMS, the station shows online.

When the CSMS refuses the controller's certificate, the station gets the CSMS answer (401) and stays offline.

### Mix Passwords and Certificates

- **Password stays the default.** A station not in **Profile 3 stations** signs in with its password.
- **Without a station client CA, no certificate counts.** Password stations sign in as usual, and profile 3 stations are refused.
- **With a station client CA, the controller asks every station for a certificate.** A password station that sends a valid certificate signs in with the certificate, and the controller relays it with its own certificate, so the CSMS must accept that too. A station that sends a certificate that fails is refused, even with the correct password. Make sure your password stations send no client certificate, or one from your CA.

### Change or Remove the CA

- To change the CA, upload the current CA and the new CA together in **CA certificates**, up to 4 in all. Each upload replaces the whole set. Move the stations to certificates from the new CA, then upload the new CA alone.
- Every change applies at once. Each open station connection is checked again, and the ones the new settings no longer admit close (code 1008). Those stations connect again and are checked like new ones.
- **Remove the station client CA** asks you to confirm with the checkbox **I want to remove the station client CA.** and **Remove**. It closes every profile 3 connection, and profile 3 stations are refused until you upload a CA again.

On the **Status** page, the **Profile 3** row names a CA or the controller's client certificate that expires within 30 days or has expired. Replace it before it expires: an expired station certificate is refused, and with an expired controller certificate the profile 3 stations wait (503).

Values from the bootstrap file (`stationTls.clientCaFile` and `security.profile` 3) win over the admin page. The page then shows them with **Set by the bootstrap file** and no form.

## Add an RSA Server Certificate

Most stations need only one server certificate on the controller, an EC certificate. Add an RSA certificate only for stations that support nothing else: they offer only the cipher suites `TLS_RSA_WITH_AES_128_GCM_SHA256` and `TLS_RSA_WITH_AES_256_GCM_SHA384` when they connect. Ask the station maker when you are not sure.

The controller then serves both certificates. Each station gets the one it supports, and newer stations keep getting the EC certificate.

1. Click **Certificate**.
2. Under **Station-Facing RSA Server Certificate**, paste the **RSA certificate chain**, the station-facing certificate first. It must be valid now and name the controller's station address host. Issue it with the key usage `keyEncipherment`, which these cipher suites need.
3. Paste the **RSA private key**, at least 2048 bits. Enter the **Key passphrase** only when the key is encrypted.
4. Enter the **Admin password** and click **Upload**.

The certificate applies at once. The stations must trust the CA that signed it.

### What the Controller Serves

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
