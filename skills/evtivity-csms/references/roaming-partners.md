Generated from https://www.evtivity.com/docs/csms/roaming-partners. Do not edit.

# Connect a Roaming Partner

Register a roaming partner, approve its roles, and suspend, resume or disconnect it.

At the end the partner is connected, and the CSMS acts on the roles you approved.

## Before You Start

- You have the `roaming:write` permission.
- Roaming is on under **Settings** > **Integrations & Features** > **Roaming** with **Enable Roaming (OCPI)**.
- You know the partner's name, country code and party ID.

## Register a New Partner

1. Navigate to **Roaming > Partners**.
2. Click **Create Partner**.
3. Enter partner details: name, country code, party ID, and optionally the versions URL and partner registration token. Click **Create**.
4. The system generates a registration token. Share this token with your partner.

![Partners tab of the Roaming page with the status and OCPI version of each partner](https://www.evtivity.com/screenshots/csms/roaming-partners.png)

## Complete Registration

Registration uses the OCPI credentials handshake:

1. Your partner calls your OCPI versions endpoint with the registration token.
2. Both systems exchange permanent credentials tokens.
3. Module endpoints are discovered and stored.

You can also start the registration yourself:

1. Enter the partner's **Versions URL** when you create the partner. Enter its **Partner Registration Token** too, when you have it.
2. Open the partner and click **Register**. The button shows only for a partner with a versions URL that is neither connected nor suspended.
3. When no token is stored, the dialog **Register with the Partner** opens. Enter the **Registration Token of the Partner**. It works once.

The page waits up to a minute for the result. It says that the partner is connected, or why the registration did not work. **Enter Another Registration Token** starts it again with another token. The **Syncs** card lists every attempt.

Suspending, resuming or disconnecting the partner, or creating a new registration token, stops a registration that is running. Click **Register** again afterwards.

## Approve the Partner's Roles

Open the partner, select the roles in the **Approved Roles** card and click **Save**. The CSMS acts on no role until you approve it. A connected partner without an approved role gets nothing from you and can request nothing. The partner list marks it with the badge **No Approved Role**, and its page says "This partner gets no data until you approve a role."

| Approved role | When to approve it | What the partner gets from you |
|---|---|---|
| **EMSP** | Its drivers charge at your stations | Your published locations and tariffs, and the sessions and CDRs of its drivers. It can start and stop sessions at your stations. |
| **CPO** | Your drivers charge at its stations | The RFID cards of your drivers. You receive its locations, tariffs, sessions and CDRs. |
| **HUB** | It connects you with other companies | Everything of EMSP and CPO |
| **NAP**, **NSP** | It publishes charging locations | Your published locations and tariffs only |

Example: a partner's drivers charge at your 20 published sites, and your drivers do not use its stations. Approve **EMSP** only. The partner receives the 20 locations with their prices, and no RFID card of your drivers.

After you approve a role, the CSMS sends the partner everything published to it, spread over several minutes.

![Page of a connected partner with Suspend and the approved roles](https://www.evtivity.com/screenshots/csms/roaming-partner-detail.png)

## Status and Registration Tokens

A partner gets the status `connected` only through the credentials handshake. A registration token reaches only the OCPI versions and credentials endpoints, and it stops working once the handshake completes. To issue a new one, open the partner and click **New Registration Token**, shown until the partner is connected and not while it is suspended. Registration tokens issued before stop working.

## Accept Unencoded Tokens

OCPI 2.1.1 and 2.2 partners can send their credentials token without Base64 encoding. Turn on **Accept Unencoded Tokens** when you create the partner, or on the partner detail page, to accept them. Your token is then sent to that partner the same way. It is off by default. Leave it off for OCPI 2.2.1 and 2.3.0 partners.

## Private Network

By default the CSMS sends OCPI requests and command results to a partner only on public addresses. A partner URL that is, or resolves to, a private or internal address is blocked, so a partner cannot use your CSMS to reach your internal network.

Select **Allow private network** when you create the partner, or on the partner detail page, to let requests to that partner reach loopback and private addresses. Use it for private peering on your own network or for a local OCPI simulator. Cloud metadata and other link-local addresses stay blocked. Changes are recorded in the partner history.

## Partner Status

| Status | Description |
|--------|-------------|
| Pending | Partner created, awaiting registration |
| Connected | Registration complete, actively exchanging data |
| Suspended | Partner suspended, no data exchange |
| Disconnected | Partner disconnected or credentials revoked |

Pending, suspended, and disconnected partners cannot use the OCPI modules, and the CSMS sends them nothing.

### Suspend or Resume a Partner

You need the `roaming:write` permission.

1. Open the partner and click **Suspend**. The button shows while the partner is connected.
2. Read what stops, then confirm.

Until you resume the partner:

- The CSMS sends it nothing and takes nothing from it.
- Its drivers cannot start charging at your stations, and your drivers cannot start at its stations. Sessions that are running continue.
- It cannot register, and its open registration tokens stop working.

To connect it again, click **Resume** and confirm. The partner keeps its credentials, so it does not register again.

CDRs that became due during the suspension stay **Pending** and go out after you resume the partner. The CSMS also sends it everything published to it again, spread over several minutes.

### Disconnect a Partner

Open the partner, click **Disconnect** and confirm. All its tokens stop working, and roaming sessions with it stop working. To connect it again, register it again.

## Next Steps

- [Publish Sites to Partners](https://www.evtivity.com/docs/csms/roaming-locations)
- [Publish Tariffs to Partners](https://www.evtivity.com/docs/csms/roaming-tariffs)
- [Roaming Sessions and CDRs](https://www.evtivity.com/docs/csms/roaming-cdrs)
