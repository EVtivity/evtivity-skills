Generated from https://www.evtivity.com/docs/csms/sims-import. Do not edit.

# Import and Export SIMs

Add many SIMs from a CSV file, or download the SIM list.

Add many SIMs at once from a CSV file, and download the SIMs you have. The import and the export use the same columns.

## Before You Start

- You have the `sims:write` permission and access to every site. The export needs `sims:read` only.
- A SIM provider or **Read Signal from Stations** is on.
- Stations named in the file exist in the CSMS.

## Prepare the File

**Download Template** on the **SIMs** page downloads an example file. Its columns are:

`iccid,imsi,label,notes,stationId,status,provider,providerState,attachedStationId,attachmentConfirmed`

**Import CSV** reads the first five columns and ignores the others, so an exported file imports again:

| Column | Rule |
|---|---|
| `iccid` | Required. 19 digits, which may end in F, or 20 digits |
| `imsi` | Up to 15 digits |
| `label` | Up to 100 characters |
| `notes` | Up to 2000 characters |
| `stationId` | The OCPP station ID. When set, the SIM is attached to that station and confirmed |

## Import the File

1. Click **Import CSV** and pick the file. A file holds at most 10,000 rows.
2. Turn on **Update existing records** to change the IMSI, label and notes of SIMs that already exist. An empty cell keeps the stored value. Without it, a SIM that already exists is skipped.
3. Click **Import CSV** in the dialog.

![Import SIMs dialog with the file field and the option to update existing records](https://www.evtivity.com/screenshots/csms/sims-import.png)

The result lists the SIMs created, updated and attached, and each refused row as `Row N: <reason>`. A refused row changes nothing, and the other rows are still imported. A row is refused for one of these reasons:

- An ICCID or IMSI is invalid, or an ICCID appears twice in the file.
- The label or the notes are too long.
- The station is unknown or already has a SIM.
- The SIM is attached to another station or is inactive.

The import never detaches or moves a SIM, and it calls no SIM provider.

## Export the List

**Export CSV** downloads the SIMs that match the search and filters on screen. With no search or filter it downloads every SIM you can see. The export adds the CSMS status, the provider, the provider status, the attached station and whether the attachment is confirmed.

## Next Steps

- [Attach, Move or Retire a SIM](https://www.evtivity.com/docs/csms/sims-attach) to attach a SIM that has no station yet
- [SIM Page](https://www.evtivity.com/docs/csms/sim-page) to look up the provider data of a SIM
