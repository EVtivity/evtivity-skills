Generated from https://www.evtivity.com/docs/csms/certificate-messages. Do not edit.

# OCPP Certificate Messages

The OCPP messages that request, install, check and delete certificates, for each OCPP version.

## OCPP 1.6 Stations

OCPP 1.6 stations run Plug and Charge as described in the Open Charge Alliance application note "Using ISO 15118 Plug & Charge with OCPP 1.6" (v1.0): the ISO 15118 messages travel in `DataTransfer` with vendor ID `org.openchargealliance.iso15118pnc`. The station sends `SignCertificate` (its V2G certificate), `Get15118EVCertificate`, `GetCertificateStatus` and `Authorize` this way, and the CSMS handles them like the OCPP 2.1 messages. The CSMS sends `CertificateSigned` for a V2G certificate, `InstallCertificate` of a V2G or MO root, `GetInstalledCertificateIds`, `DeleteCertificate` of an ISO 15118 certificate and the V2G certificate trigger the same way. The session starts with the regular `StartTransaction`, with the eMAID as ID tag, and is billed to the driver who holds the contract. The station advertises support with the configuration key `ISO15118PnCEnabled`. The application note covers ISO 15118-2 only, and the CSMS answers it only while Plug and Charge is enabled.

## OCPP Certificate Operations

### Station-Initiated

| OCPP Message | Description |
|-------------|-------------|
| SignCertificate | Station requests a new certificate. A CSR that is not a valid PKCS#10 request is rejected. Otherwise the CSR is saved with the station's request ID and forwarded to the PKI provider. |
| Get15118EVCertificate | Station requests a contract certificate for a driver (PnC only). |
| GetCertificateStatus | Station requests OCSP status for a certificate. |
| GetCertificateChainStatus | Station requests the revocation status of the vehicle certificates (OCPP 2.1). The CSMS checks each by OCSP or by its CRL, and answers certificates of the local contract CA from its records. |

`SignCertificate` with type `ChargingStationCertificate` works regardless of the PnC toggle. This is the Mutual TLS renewal path. V2G certificate types require PnC to be enabled.

### CSMS-Initiated

| OCPP Command | Description |
|-------------|-------------|
| CertificateSigned | Send a signed certificate back to the station after CSR signing, with the request ID of the station's request. The CSMS stores the certificate before it sends it. The answer of the station shows under **CSR Requests** as **Installed** or **Refused**. |
| InstallCertificate | Install a CA certificate on a station. |
| DeleteCertificate | Remove a certificate from a station. |
| GetInstalledCertificateIds | Query which certificates are installed on a station. |

The CSMS sends `CertificateSigned` itself after the request is signed. The other commands are on the **Certificates** tab of the station detail page, which shows for OCPP 2.0.1 and 2.1 stations.

![Station Certificates tab](https://www.evtivity.com/screenshots/csms/station-certificates-tab.png)
