Generated from https://www.evtivity.com/docs/csms/plug-and-charge. Do not edit.

# Set Up Plug and Charge

Turn on ISO 15118 Plug and Charge, choose a PKI provider and issue contracts from your own CA.

With Plug and Charge, a car identifies itself to the station through the cable and charging starts without an RFID card or an app. This page turns the feature on and sets up the provider that signs the certificates.

## Before You Start

- You have the `settings.integrations:write` permission. To upload certificates you need `certificates:write`, and to create contracts `drivers:write`.
- The stations and vehicles support ISO 15118.
- For Hubject, you have the OAuth2 credentials of your account.

## Enable Plug and Charge

1. Navigate to **Settings > Integrations & Features**.
2. Open the **Plug & Charge** tab.
3. Toggle **Enable Plug & Charge (ISO 15118)**.
4. Select a PKI provider:

| Provider | Description |
|----------|-------------|
| Hubject | Hubject OPCP API with OAuth2 client credentials. Automated certificate signing via EST protocol. |
| Manual | CSRs are stored as pending. You sign them manually through the UI with your own CA. |
| Local Contract CA | The CSMS issues ISO 15118 contract certificates from its own contract CA and signs station V2G certificate requests with its CPO Sub-CA. Station TLS certificate requests are signed manually as with Manual. |

5. If using Hubject, enter the OAuth2 credentials (base URL, client ID, client secret, token URL).
6. Click **Test Connection** to verify provider connectivity.
7. Save settings.

When PnC is disabled, the Certificates nav item is hidden and certificate-related API routes return 403.

The **Certificates** page now shows in the menu:

![Certificates page with the CA Certificates tab](https://www.evtivity.com/screenshots/csms/certificates.png)

## Local Contract CA

With the **Local Contract CA** provider, the CSMS acts as the contract certificate provisioning service. An EV asks its charging station for a contract with `Get15118EVCertificate`: an ISO 15118-2 install or update, or an ISO 15118-20 install. The CSMS decodes the EXI request and checks its signature and the vehicle's OEM provisioning certificate. It then issues a contract certificate, encrypts its private key for the vehicle, and returns the signed EXI response.

1. In **Settings > Integrations & Features > Plug & Charge**, select **Local Contract CA**, enter the eMAID country code (2 letters) and provider ID (3 letters or digits), and save.
2. Click **Create Contract CA**. The CSMS generates a Mobility Operator chain and a provisioning chain for ISO 15118-2 (secp256r1) and ISO 15118-20 (secp521r1). Private keys are stored encrypted and never shown. A CA is created once. It also creates a CPO Sub-CA under the V2G root that signs the V2G certificates stations request. A CA created before it shows an **Add CPO Sub-CA** button.
3. Upload the OEM root certificate of each vehicle make: click **Upload CA Certificate**, select **OEM Root Certificate** and paste the PEM text. The API does the same: `POST /v1/pnc/ca-certificates` with the PEM text in `certificate` and `OEMRootCertificate` in `certificateType`. Requests from vehicles whose OEM provisioning certificate does not chain to an installed OEM root are refused.
4. On the driver page, create a **Plug & Charge contract** for the vehicle's PCID (the common name of its OEM provisioning certificate). Each contract gets a new eMAID token.

An ISO 15118-20 vehicle can install several contracts: the CSMS answers each repeated request with the next contract and the number still to come in `remainingContracts`. Revoking a contract deactivates its eMAID and reports its certificates as revoked when a station authorizes with them. The eMAID stays bound to its contract: it cannot be renamed, moved to another driver, reactivated after revocation, or deleted while the contract is active. A session started with a contract shows it in the session details.

Vehicles verify the response against the V2G root they trust. The local CA suits fleets and testing with vehicles configured to trust its V2G root. For vehicles that trust the public V2G roots, use Hubject.

To let a station trust the local CA, install the local V2G root on it (station **Certificates** tab, type `V2GRootCertificate`); the local contract CA lists its certificates. A contract certificate past its validity is refused with the certificate status `CertificateExpired`.

## Next Steps

- [Certificates](https://www.evtivity.com/docs/csms/certificates) to sign requests and watch expiration dates
- [OCPP Certificate Messages](https://www.evtivity.com/docs/csms/certificate-messages) for the messages your stations send
- [Autocharge](https://www.evtivity.com/docs/csms/autocharge) to start charging without a contract certificate
