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

- **Upload**: Click **Upload CA Certificate** and paste the PEM-encoded certificate.
- **Delete**: Remove a CA certificate from the system.
- **Refresh from Provider**: Fetch root certificates from the configured PKI provider (Hubject only).

CA certificates include hash fields (issuer name hash, issuer key hash) used for OCSP status lookups.

### Station Certificates

Certificates installed on charging stations for PnC (V2G) or Mutual TLS authentication.

- View certificate details: subject, issuer, serial number, expiration date, and source.
- Track certificate status: active, expiring, or expired.
- Filter by status: **All**, **Active**, **Expired**, **Revoked**.

### CSR Requests

Certificate signing requests submitted by stations via OCPP `SignCertificate`.

| CSR Status | Description |
|------------|-------------|
| Pending | CSR received, awaiting signing (Manual provider) |
| Submitted | CSR sent to PKI provider for signing (Hubject) |
| Signed | Certificate issued and sent to station |
| Rejected | CSR rejected by operator or provider |
| Expired | CSR timed out without being signed |

For the Manual provider, pending CSRs have a **Sign** button. Paste the signed certificate PEM to complete the signing process.

### History

The audit trail of certificate changes: who uploaded, deleted, signed, or rejected a certificate or CSR, and when. See [Audit Logs](https://www.evtivity.com/docs/csms/audit-logs).

## Expiration Monitoring

An hourly background task monitors certificate expiration:

1. Certificates within the **critical window** (default 7 days): triggers renewal on the station: `TriggerMessage(SignChargingStationCertificate)`, `SignV2GCertificate` or `SignV2G20Certificate` by certificate type, `ExtendedTriggerMessage(SignChargePointCertificate)` on OCPP 1.6. A renewal is not repeated while its CSR is open. Root certificates are not renewed this way.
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
