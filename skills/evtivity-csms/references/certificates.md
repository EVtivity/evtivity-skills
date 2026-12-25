Generated from https://www.evtivity.com/docs/csms/certificates. Do not edit.

# Certificates

Manage ISO 15118 Plug and Charge certificates, Mutual TLS station certificates, and PKI provider integration.

The Certificates page manages the PKI (Public Key Infrastructure) for ISO 15118 Plug and Charge (PnC) and Mutual TLS station authentication. It provides a central view of CA certificates, station certificates, and certificate signing requests (CSRs).

Plug and Charge is a feature-toggled capability. Enable it in **Settings > Integrations & Features > Plug & Charge** before the Certificates page and related functionality become available.

![Certificates page with the CA Certificates tab and its upload button](https://www.evtivity.com/screenshots/csms/certificates.png)

## In This Section

- [Set Up Plug and Charge](https://www.evtivity.com/docs/csms/plug-and-charge): Turn on ISO 15118 Plug and Charge, choose a PKI provider and issue contracts from your own CA.
- [OCPP Certificate Messages](https://www.evtivity.com/docs/csms/certificate-messages): The OCPP messages that request, install, check and delete certificates, for each OCPP version.

## Certificate Tabs

The Certificates page has four tabs. The History tab shows only with the `audit:read` permission.

### CA Certificates

Root and intermediate CA certificates used for certificate chain validation.

- **Upload**: Click **Upload CA Certificate** and paste the PEM-encoded certificate. An expired certificate and one that is already stored are refused.
- **Delete**: Remove a CA certificate from the system. The CSMS asks first, because vehicles and contracts that depend on the certificate are then refused.
- **Refresh from Provider**: Fetch root certificates from the configured PKI provider (Hubject only).

CA certificates include hash fields (issuer name hash, issuer key hash) used for OCSP status lookups.

### Station Certificates

Certificates installed on charging stations for PnC (V2G) or Mutual TLS authentication.

- View certificate details: station, subject, issuer, serial number and expiration date. The column menu also offers **Valid From** and **Source**.
- Track certificate status:

| Status | Meaning |
|---|---|
| **Active** | The station can use the certificate. **Waiting for the station** shows while the station has not accepted it yet. |
| **Expiring** | The certificate expires within 30 days. |
| **Expired** | The certificate is past its end date. |
| **Revoked** | An operator withdrew the certificate. The CSMS refuses a station that signs in with it. |
| **Refused** | The station did not take the certificate. |

- Filter by status: **All**, **Active**, **Expired**, **Revoked**.

### CSR Requests

Certificate signing requests submitted by stations via OCPP `SignCertificate`.

| CSR Status | Description |
|------------|-------------|
| Pending | CSR received, awaiting signing (Manual provider) |
| Submitted | CSR sent to PKI provider for signing (Hubject) |
| Sent | The certificate was sent. The station has not answered yet, but it can already use the certificate. |
| Installed | The station accepted the certificate |
| Refused | The station refused the certificate. The reason of the station shows below the status. |
| Rejected | CSR rejected by operator or provider |
| Expired | The station asked again with a new key before this request was signed |

Each request names its station. The view button (the eye icon) shows the request text, to copy or download.

#### Sign a Request

For the Manual provider, pending requests have a **Sign** button:

1. Click the view button of the request, then **Download Request**.
2. Sign the request with your certificate authority.
3. Click **Sign** and paste the signed certificate of the station first, followed by the certificates of its chain (PEM format).
4. Click **Sign**. The request shows **Sent**, then **Installed** once the station accepts the certificate.

If no answer comes, or the station refused the certificate, click **Sign Again**. You can do this until the certificate is installed.

The CSMS stores the certificate before it sends it. So the station can sign in with it even when its answer is lost.

The CSMS refuses these certificates before it sends anything:

| Refused with | Cause |
|---|---|
| `CERTIFICATE_NOT_FOR_REQUEST` | The certificate was made from another request. |
| `CERTIFICATE_CHAIN_ORDER` | The certificate of the station is not first. |
| `CERTIFICATE_EXPIRED` | The certificate is past its end date. |
| `CERTIFICATE_NOT_YET_VALID` | The certificate starts more than 5 minutes from now. |
| `CERTIFICATE_REVOKED` | This certificate was revoked. Sign the request again for another certificate. |

### History

The audit trail of certificate changes: who uploaded, deleted, signed, or rejected a certificate or CSR, and when. See [Audit Logs](https://www.evtivity.com/docs/csms/audit-logs).

## Expiration Monitoring

An hourly background task monitors certificate expiration:

1. Certificates within the **critical window** (default 7 days): triggers renewal on the station: `TriggerMessage(SignChargingStationCertificate)`, `SignV2GCertificate` or `SignV2G20Certificate` by certificate type, `ExtendedTriggerMessage(SignChargePointCertificate)` on OCPP 1.6. A renewal is not repeated within one day while its request is open, or its new certificate is not installed yet. The old certificate stays valid until the station has the new one. Root certificates are not renewed this way.
2. Certificates within the **warning window** (default 30 days): generates an expiration warning event.
3. Expired certificates are marked as expired.

The station TLS certificate (Mutual TLS) is checked whether Plug and Charge is on or off. V2G certificates are checked only while Plug and Charge is enabled.

Configure warning and critical thresholds in **Settings > Integrations & Features > Plug & Charge**.

## Mutual TLS Certificates

The Mutual TLS profile uses client certificates for station authentication. These stations present a client certificate instead of a password. The OCPP server validates the client certificate for Mutual TLS stations while allowing No Auth through TLS + Basic Auth stations to connect without one.

Mutual TLS certificate management uses the same `SignCertificate` flow with `ChargingStationCertificate` type. The CSMS accepts these requests while Plug & Charge is off. To sign them under **CSR Requests**, first turn on **Enable Plug & Charge (ISO 15118)**, because the Certificates page is hidden while it is off.

On the station detail page, Mutual TLS stations show a Security Profile badge and hide the password field. OCPP 2.0.1 and 2.1 stations show their certificates on the **Certificates** tab.

For the TLS versions and cipher suites the TLS port accepts, see [TLS Versions and Cipher Suites](https://www.evtivity.com/docs/configuration/ocpp-tls#tls-versions-and-cipher-suites).

To move a station to Mutual TLS, see [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change#for-mutual-tls).

## Next Steps

- [Set Up Plug and Charge](https://www.evtivity.com/docs/csms/plug-and-charge) to turn the feature on and issue contracts
- [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change) to move a station to Mutual TLS
- [OCPP TLS](https://www.evtivity.com/docs/configuration/ocpp-tls) for the certificate of the OCPP server
