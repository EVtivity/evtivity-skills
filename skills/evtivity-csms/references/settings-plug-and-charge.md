Generated from https://www.evtivity.com/docs/csms/settings-plug-and-charge. Do not edit.

# Plug & Charge Settings

Set the PKI provider, the certificate renewal and the OCSP hosts of Plug & Charge.

ISO 15118 Plug and Charge configuration.

- **Enable Plug & Charge (ISO 15118)** - feature toggle for Plug and Charge.
- **PKI Provider** - select between the `Hubject`, `Manual`, and **Local Contract CA** PKI providers.
- **eMAID country code** and **eMAID provider ID** - prefix of the eMAIDs the local contract CA issues (Local provider).
- **Create Contract CA** button - creates the local contract CA once (Local provider). See [Certificates](https://www.evtivity.com/docs/csms/plug-and-charge#local-contract-ca).
- **Hubject API Base URL** - OPCP API base URL.
- **OAuth2 Client ID** - OAuth2 client ID.
- **OAuth2 Client Secret** - OAuth2 client secret (stored encrypted). Shows **Configured** when stored. Leave it empty to keep it, or type a new one to replace it. Through `PUT /v1/pnc/settings`, a new `hubjectClientSecret` needs `hubjectBaseUrl` and `hubjectTokenUrl` in the same request (400 `VALIDATION_ERROR`).
- **OAuth2 Token URL** - OAuth2 token endpoint.
- **Expiration Warning (days)** - days before certificate expiry to show warnings (default 30).
- **Auto-Renewal Threshold (days)** - days before certificate expiry to trigger auto-renewal (default 7).
- **OCSP Hosts on Private Networks** - private or internal hosts the CSMS may send OCSP requests to (default empty). See [OCSP Hosts on Private Networks](#ocsp-hosts-on-private-networks).
- **Test Connection** button - verifies connectivity to the selected PKI provider.

## OCSP Hosts on Private Networks

The CSMS sends OCSP requests to check whether a certificate is revoked. It does this when a station sends `GetCertificateStatus` (OCPP 2.1) and when it checks a contract certificate in a Plug and Charge `Authorize` request. The responder URL comes from the station or from the certificate, not from your configuration.

**Why private hosts are blocked.** A station or a crafted certificate could name an internal address as the responder. Without a guard, the CSMS would send requests into your own network on their behalf (server-side request forgery). Examples are a cloud metadata endpoint such as `169.254.169.254`, the database, Redis, or an admin interface. The CSMS therefore refuses OCSP requests to:

- URLs that are not `http` or `https`
- `localhost` and names ending in `.local`, `.internal`, or `.localhost`
- Non-public IP addresses: loopback (`127.0.0.0/8`, `::1`), private ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `fc00::/7`), link-local (`169.254.0.0/16`, `fe80::/10`), carrier-grade NAT (`100.64.0.0/10`), documentation, multicast, and reserved ranges, and IPv4 addresses embedded in IPv6
- Host names that resolve to any non-public address. The CSMS checks every address a name resolves to when it connects, and connects only to an address it checked. A DNS answer that changes between the check and the connection therefore cannot reach an internal service.

The CSMS does not follow redirects from an OCSP responder. A blocked request fails the check: `GetCertificateStatus` returns `Failed`, and a contract certificate check returns `Invalid` with certificate status `CertChainError`. The OCPP server log records "OCSP status request failed" with the blocked host.

**When you need it.** List a host when your OCSP responder runs on a private network that the CSMS reaches, for example:

- An in-house OCSP responder of your own PKI
- A responder in the same Docker network or Kubernetes cluster as the CSMS
- The OCSP responder of a conformance test run, such as `host.docker.internal` (see [Conformance](https://www.evtivity.com/docs/conformance/overview))

Public responders, such as those of Hubject or a public CA, need no entry.

**How to set it.** Enter one host per line: a host name or an IP address, without scheme, port, or path (`ocsp.pki.internal`, `10.20.0.15`). The list holds at most 20 hosts. The CSMS stores them in lowercase and removes duplicates. A listed host skips the address check for every address it resolves to, so list only hosts you control. Changes take effect within 60 seconds. The setting key is `pnc.ocsp.allowedPrivateHosts`. The Plug & Charge settings are saved only on this tab or through `PUT /v1/pnc/settings`, which needs `settings.integrations:write`. The generic settings API refuses `pnc.*` keys.
