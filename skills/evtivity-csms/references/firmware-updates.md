Generated from https://www.evtivity.com/docs/csms/firmware-updates. Do not edit.

# Firmware Updates

Create firmware update campaigns to roll out new firmware versions to groups of charging stations, and send signed firmware updates.

Firmware campaigns let you update charging station firmware across your network. Create a campaign targeting specific stations by site, vendor, model, or station, then track per-station progress as the update rolls out.

![Firmware campaigns with their status and version](https://www.evtivity.com/screenshots/csms/firmware-campaigns.png)

## In This Section

- [Signed Firmware Updates](https://www.evtivity.com/docs/csms/signed-firmware-updates): Send a firmware update with the manufacturer's certificate and signature, so the station can check it.

## Before You Start

- You have the `settings.firmware:write` permission. With `settings.firmware:read` you can look at campaigns.
- The firmware file is at a URL the stations can reach.
- For a signed update, you have the manufacturer's signing certificate and signature.

## Create a Firmware Campaign

1. Navigate to **Settings** and open the **Firmware Campaign** tab.
2. Click **Create**.
3. Fill in the campaign details:

| Field | Description |
|-------|-------------|
| Name | Descriptive name for the campaign (e.g., "ABB v3.2.1 Rollout") |
| Firmware URL | URL where stations download the firmware file: HTTP, HTTPS, FTP, FTPS or SFTP, at most 2,000 characters. It can hold a user name and password (`ftp://user:password@host/fw.bin`). |
| Version | Target firmware version string (optional, for tracking) |
| Download Retries | How often a station retries a failed download, from 0 to 100. 0 means no retries. Empty lets the station decide. |
| Retry Interval (Seconds) | Seconds between download retries, from 1 to 86400. Empty lets the station decide. |
| Install Time | When the station installs the firmware. It downloads first and installs at this time. Must be in the future. Empty installs right after the download. |
| Signing Certificate (PEM) | Firmware Signing certificate for a signed update. See [Signed Firmware Updates](https://www.evtivity.com/docs/csms/signed-firmware-updates). |
| Firmware Signature (base64) | Signature of the firmware file. Set together with the signing certificate. |
| Serve From Local Controller | Shown while **Enable Local Controllers** is on. Each Local Controller downloads the file once and serves it to its member stations. See [Serve Firmware From the Controller](https://www.evtivity.com/docs/csms/local-controller-firmware#serve-firmware-from-the-controller). |
| Firmware MD5 Checksum | The MD5 of the whole firmware file, 32 hexadecimal characters. Required with **Serve From Local Controller**. |

Leave both signing fields empty for an unsigned update. See [Download Retries and Install Time](#download-retries-and-install-time) for how each OCPP version receives these settings.

![Create Firmware Campaign form with the URL, the download settings and the signing fields](https://www.evtivity.com/screenshots/csms/firmware-campaigns-create.png)

### Set Target Filter

Define which stations receive the update:

- **Site**: Target all stations at a specific site.
- **Vendor**: Filter by station vendor/manufacturer.
- **Model**: Filter by station model.
- **Station**: Target one station.

Filters can be combined. Leave them empty to target all stations. The **Matching Stations** tab lists every matching station, online and offline. Through the API, `targetFilter.firmwareVersion` also limits the campaign to stations that run that firmware version.

A blocked station is never a target.

A user without access to all sites must choose a site or a station.

## Start the Campaign

1. Open the campaign detail page.
2. Review the list of matching stations.
3. Click **Start Campaign**.
4. The system sends OCPP `UpdateFirmware` commands to each matching online station.
5. Each matching station that is offline gets the same update the next time it connects. The CSMS sends it once per station, also when the station reconnects several times.

The campaign status changes from **Draft** to **Active**.

The campaign does not start when no station matches (`409 NO_TARGETS`). Only a draft can be deleted.

## Campaign Lifecycle

Firmware campaigns follow a draft-to-completion lifecycle:

| Status | Description |
|--------|-------------|
| Draft | Campaign created but not started. You can edit the target filter, the firmware URL, the download and install settings, and the signing fields. |
| Active | Campaign started. OCPP `UpdateFirmware` commands sent to the matching online stations. Matching stations that are offline get the update when they connect. |
| Completed | All target stations have finished (installed or failed). |
| Cancelled | Campaign stopped before completion. |

## Track Progress

Each station in the campaign progresses through these statuses:

| Station Status | Description |
|----------------|-------------|
| Pending | The station has not reported yet, or it is offline and gets the update when it connects |
| Downloading | Station is downloading the firmware file |
| Downloaded | Download complete (and signature verified), awaiting installation |
| Installing | Station is installing the firmware or rebooting to install it |
| Installed | Firmware update completed |
| Failed | Update failed or never started (check error info for details) |

The campaign detail page counts the stations as **Installed**, **Failed** and **Open** out of the **Total**, and lists every station with its status. A failed station shows the reason as a sentence, for example "The station could not download the firmware." Station status updates arrive via OCPP `FirmwareStatusNotification` messages from the stations. Installed and Failed are final: a late or repeated status report does not change them.

When all stations reach a terminal state (installed or failed), the campaign status changes to **Completed**. A station that is online but never answers the update command fails after 10 minutes. See [Updates a Station Never Answers](#updates-a-station-never-answers). A station that never connects keeps the campaign **Active**: cancel the campaign to stop waiting for that station. Blocking a station ends its open update as **Failed**, so the campaign can complete.

Cancelling cannot stop an update a station already received, because OCPP has no firmware cancel. Updates still queued for an offline station are dropped: they are never sent, and their stations show Failed.

### Updates a Station Never Starts

Some updates end before the station downloads anything. The station row shows **Failed** with the reason, and the station's **Firmware Updates** tab shows the update as **Rejected** with the same reason. The API returns these codes:

| Reason | Meaning |
|--------|---------|
| `Rejected` | The station refused the update. |
| `InvalidCertificate` | The signing certificate is not valid for the station. See [Signature Failures](https://www.evtivity.com/docs/csms/signed-firmware-updates#signature-failures). |
| `RevokedCertificate` | The signing certificate was revoked. |
| `CommandFailed` | The station answered the command with an error, or the CSMS could not send it. |
| `QueueExpired` | The station went offline before the command reached it and stayed offline until the queued command expired. |
| `AcceptedCanceled` | A newer firmware update replaced this one on the station, so this one never finishes. |
| `CommandTimeout` | The station did not answer the update command and sent no firmware status report for 10 minutes while it was online. |
| `StationBlocked` | An operator blocked the station while the campaign was active. |

The campaign completes once every other station has finished.

### Updates a Station Never Answers

A station that does not answer the update command within 30 seconds may still have accepted it. The CSMS waits for a firmware status report before it ends the update:

- The 10 minutes count from the latest of three times: the unanswered command, the retrieve time of the update (the **Retrieve Date/Time** of an update sent from the **OCPP Commands** tab), and the station's last connection.
- The wait runs only while the station is online. An offline station keeps the update open until it reconnects, then waits 10 minutes more.
- The CSMS checks every 5 minutes, so the update ends between 10 and 15 minutes after the wait starts.
- A status report that arrives within the wait keeps the update going. A report that arrives after the update ended does not reopen it.

The same applies to an update you send to one station from the **OCPP Commands** tab, for OCPP 1.6 and OCPP 2.1 stations. In a campaign, the station shows **Failed** with `CommandTimeout`, so the campaign can complete.

## Download Retries and Install Time

The campaign sends the same settings to every station:

| OCPP Version | Download Retries and Retry Interval | Install Time |
|--------------|-------------------------------------|--------------|
| 2.1 | `retries` and `retryInterval` in `UpdateFirmware` | `firmware.installDateTime` |
| 1.6 signed update | `retries` and `retryInterval` in `SignedUpdateFirmware` | `firmware.installDateTime` |
| 1.6 unsigned update | `retries` and `retryInterval` in `UpdateFirmware` | Not supported: the station installs right after the download |

A station with an install time reports `InstallScheduled` after the download and installs at that time. The campaign shows the station as **Downloaded** until it installs.

## Considerations

- Online stations get the update when the campaign starts. Offline stations stay **Pending** until they connect.
- Firmware updates may cause stations to reboot. Active charging sessions could be interrupted.
- While a station installs firmware, its status is unavailable and drivers cannot start charging.
- A failed install (`InstallationFailed`, `InvalidSignature`, or `InstallVerificationFailed`) marks the station faulted. It stays faulted after a reboot. The next install clears it, or an operator clicks **Enable Station** on the station detail page.
- The firmware URL must be accessible from the station's network. The station downloads the file. The CSMS never fetches it.
- A password in a firmware, log upload or diagnostics URL goes to the station unchanged, but every stored copy shows it as `[redacted]`: the OCPP message log, the firmware update rows, the audit history and the access log. The campaign shows the full URL only to users with the `settings.system:read` permission. A URL whose password holds a space, a control character, or a raw `/`, `?` or `#` is refused: percent-encode those characters. File transfer URLs longer than 2,000 characters are refused.
- OCPP 1.6, 2.0.1 and 2.1 stations are supported. Command translation handles version differences.

## Next Steps

- [Signed Firmware Updates](https://www.evtivity.com/docs/csms/signed-firmware-updates) when your stations refuse an unsigned update
- [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) to tell drivers about the time the stations are not available
