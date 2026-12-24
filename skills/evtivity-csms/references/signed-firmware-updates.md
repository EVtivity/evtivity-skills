Generated from https://www.evtivity.com/docs/csms/signed-firmware-updates. Do not edit.

# Signed Firmware Updates

Send a firmware update with the manufacturer's certificate and signature, so the station can check it.

A signed (secure) firmware update lets the station confirm that the firmware comes from its manufacturer before it installs it. You send the manufacturer's Firmware Signing certificate and the firmware signature with the download URL. The station checks the certificate, downloads the file, verifies the signature, and installs the firmware only when both checks pass.

OCPP 2.1 requires the CSMS to include the signing certificate in every `UpdateFirmware` request (L01.FR.11). Many OCPP 2.1 stations reject an update without it, and the EVtivity simulator does. Get the signing certificate and the signature from your station manufacturer with each firmware release.

## Before You Start

- You have the signing certificate and the signature of this firmware file from the station manufacturer.
- You have `settings.firmware:write` for a campaign. For a single station you need `stations:write` and `settings.firmware:write`.
- The manufacturer root certificate is on the station.

## Send It to Many Stations

1. Open **Settings**, go to the **Firmware Campaign** tab and click **Create**.
2. Fill in **Signing Certificate (PEM)** and **Firmware Signature (base64)** with the other fields. You can edit them while the campaign is a draft.
3. Create and start the campaign. See [Firmware Updates](https://www.evtivity.com/docs/csms/firmware-updates).

![Create Firmware Campaign form with the signing certificate and signature fields](https://www.evtivity.com/screenshots/csms/firmware-campaigns-create.png)

The campaign detail page shows **Signature** as **Signed** or **Unsigned**. Every station in the campaign gets the same certificate and signature.

## Send It to One Station

1. Open the station detail page and go to the **OCPP Commands** tab.
2. Choose **Update Firmware**.
3. Enter the **Firmware Location URL**, the **Retrieve Date/Time**, and the two signing fields.
4. Send the command.

## Certificate and Signature Requirements

The CSMS checks the fields before it sends the update and returns `400 VALIDATION_ERROR` when one fails:

| Field | Requirement |
|-------|-------------|
| Signing certificate | One PEM encoded X.509 certificate (`-----BEGIN CERTIFICATE-----` to `-----END CERTIFICATE-----`) that parses as X.509. At most 5500 characters. |
| Firmware signature | Base64 encoded, at most 800 characters. |
| Both | Set together or both empty. |

The station checks the rest:

- A manufacturer root certificate installed on the station (certificate type `ManufacturerRootCertificate`) must issue the signing certificate. The OCPP specification does not allow intermediate certificates for firmware signing, so the manufacturer root issues the signing certificate directly.
- The signing certificate must be valid (not expired).
- The signature must match the downloaded file and the signing certificate's key.

Stations usually ship with the manufacturer root certificate. To install one on an OCPP 2.1 station, use **Install Certificate** on the station **Certificates** tab or the `InstallCertificate` command on the **OCPP Commands** tab. For an OCPP 1.6 station, use the API endpoint `POST /v1/ocpp/commands/v16/InstallCertificate`. Without a manufacturer root certificate, a station cannot install signed firmware.

## Signature Failures

| Station Result | Meaning |
|----------------|---------|
| `InvalidCertificate` response | The signing certificate does not chain to an installed manufacturer root, or it expired. The station does not download the firmware and reports the security event `InvalidFirmwareSigningCertificate`. The campaign marks the station **Failed**. |
| `InvalidSignature` status | The downloaded file does not match the signature. The station does not install it and reports the security event `InvalidFirmwareSignature`. |
| `SignatureVerified` status | The signature is valid. Installation follows. |

An `InvalidSignature` status marks the station faulted, the same as any failed install (see [Considerations](https://www.evtivity.com/docs/csms/firmware-updates#considerations)).

## OCPP Messages

| OCPP Version | Signed Update | Unsigned Update | Status Reports |
|--------------|---------------|-----------------|----------------|
| 2.1 | `UpdateFirmware` with `firmware.signingCertificate` and `firmware.signature` | `UpdateFirmware` without the signing fields | `FirmwareStatusNotification` |
| 1.6 | `SignedUpdateFirmware` (OCPP 1.6 Security Whitepaper) | `UpdateFirmware` (`location`, `retrieveDate`) | `SignedFirmwareStatusNotification` for a signed update, `FirmwareStatusNotification` for an unsigned one |

You do not pick the message. The CSMS sends `SignedUpdateFirmware` to an OCPP 1.6 station when both signing fields are set, and the plain `UpdateFirmware` when they are empty. The CSMS records the status reports in the station's **Firmware Updates** tab and in the campaign.

## Next Steps

- [Firmware Updates](https://www.evtivity.com/docs/csms/firmware-updates) to follow the campaign and read why an update failed
- [Certificates](https://www.evtivity.com/docs/csms/certificates) for the other certificates of a station
