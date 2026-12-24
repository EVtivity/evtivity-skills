Generated from https://www.evtivity.com/docs/csms/roaming-partners. Do not edit.

# Connect a Roaming Partner

Register a roaming partner, approve its roles, and set how requests reach it.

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

You can also start the registration yourself. Enter the partner's **Versions URL** and **Partner Registration Token** when you create the partner. Then open the partner and click **Register**. The button shows only for a partner with a versions URL that is not connected.

## Approve the Partner's Roles

Open the partner, select the roles in the **Approved Roles** card and click **Save**. The CSMS acts on no role until you approve it, so a connected partner without approved roles cannot use any OCPI module. Approve **EMSP** for a partner whose drivers charge at your stations, and **CPO** for a partner whose stations your drivers use. **HUB** covers both. **NAP** and **NSP** can read your locations and tariffs only.

## Status and Registration Tokens

A partner gets the status `connected` only through the credentials handshake. A registration token reaches only the OCPI versions and credentials endpoints, and it stops working once the handshake completes. To issue a new one, open the partner and click **New Registration Token**, shown until the partner is connected. Registration tokens issued before stop working.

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

Pending, suspended, and disconnected partners cannot use the OCPI modules.

## Next Steps

- [Publish Sites to Partners](https://www.evtivity.com/docs/csms/roaming-locations)
- [Publish Tariffs to Partners](https://www.evtivity.com/docs/csms/roaming-tariffs)
- [Roaming Sessions and CDRs](https://www.evtivity.com/docs/csms/roaming-cdrs)
