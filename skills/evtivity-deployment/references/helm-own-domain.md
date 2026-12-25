Generated from https://www.evtivity.com/docs/deployment/helm-own-domain. Do not edit.

# Use Your Own Domain with HTTPS

Serve the dashboard, the driver portal, the API and the station connections of a Helm installation under your domain.

At the end the web addresses of your installation use your domain and HTTPS.

## Before You Start

- You can change the DNS records of the domain. A domain of its own is best, for example `charging.example.com`: one DNS record `*.charging.example.com` can hold all names.
- You have a certificate, or [cert-manager](https://cert-manager.io/) with an issuer in the cluster.
- You have the chart repository or the chart package, with `scripts/install.sh`. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart#install-script).

## The Web Addresses

The chart makes one host name per service from the domain. With `charging.example.com` they are:

| Host name | Serves |
|---|---|
| `csms.charging.example.com` | The dashboard, the API under `/v1`, and the bus depot interface under `/vdv463` |
| `portal.charging.example.com` | The driver portal, and the API under `/v1` |
| `api.charging.example.com` | The API, for the mobile app, API keys, webhooks and bus depot systems |
| `ocpp.charging.example.com` | The station connections |
| `ocpi.charging.example.com` | Roaming partners |

## Prepare the Certificate

The certificate must name all five hosts. Choose one:

- **Your own certificate.** Store it as a TLS Secret in the namespace of the installation:

  ```bash
  kubectl create namespace evtivity
  kubectl create secret tls evtivity-web-tls --namespace evtivity --cert=fullchain.pem --key=privkey.pem
  ```

- **cert-manager.** Create an issuer. The script requests the certificate, and cert-manager renews it. An issuer that checks the domain over HTTP (HTTP-01) needs the DNS records first.

Many stations refuse a wildcard certificate, because they check that the certificate names the OCPP host exactly. When yours is a wildcard, give the OCPP host a certificate of its own with `OCPP_CERT_SECRET`.

## Install with Your Domain

1. Run the install script and answer its questions about the domain and the certificate. You can also set the answers as variables:

   ```bash
   DOMAIN=charging.example.com TLS_SECRET=evtivity-web-tls ./scripts/install.sh
   ```

   With cert-manager:

   ```bash
   DOMAIN=charging.example.com TLS_ISSUER=letsencrypt ./scripts/install.sh
   ```

2. Enter the DNS records that the script prints at your DNS provider.

The script changes nothing when the certificate does not exist, has expired or does not name every host. It says what is missing.

## Move a Running Installation

```bash
KEEP_SETTINGS=true DOMAIN=charging.example.com TLS_SECRET=evtivity-web-tls ./scripts/install.sh
```

All other settings stay. The pages are not available while the pods restart, and running sessions keep charging. Everyone signs in again. Stations keep their old address without TLS until you change it on them.

Change these by hand, because they hold the old address:

- **Driver Portal URL** in **Settings** > **Company Info**, and printed QR codes.
- Webhooks and allowed origins at Stripe and Adyen.
- The sign-in address at the identity provider of single sign-on.
- The domains of the reCAPTCHA and Google Maps keys.
- The CORS rule of the storage bucket.
- The server address in the mobile app, roaming partners and bus depot systems.

Users register their passkeys again.

## What You'll See

Open `https://csms.<your domain>`. The browser shows a valid certificate. Port 80 only redirects to HTTPS. The script checks both at the end, and that the API trusts the gateway.

> **Warning:**
>
> An installation that serves HTTPS cannot go back to HTTP. Browsers refuse HTTP on these hosts for a year. A rollback to a revision without HTTPS makes the pages unreachable in browsers that opened them before.

## Variables of the Script

| Variable | Use |
|---|---|
| `DOMAIN` | The domain. Names that end in `.local`, `.test` or `.internal` need no certificate and are served over HTTP without one. |
| `TLS_SECRET` | The TLS Secret with your certificate |
| `TLS_ISSUER`, `TLS_ISSUER_KIND` | The cert-manager issuer and its kind, `ClusterIssuer` (default) or `Issuer` |
| `CSMS_HOST`, `PORTAL_HOST`, `API_HOST`, `OCPP_HOST`, `OCPI_HOST` | A full host name in place of `<service>.<domain>` |
| `OCPP_CERT_SECRET` | Another certificate for the OCPP host. `none` removes it. |
| `OCPP_HTTP_HOSTS` | Hosts where stations may connect without TLS (`ws://`), separated by commas. Default: the OCPP host. `none` turns `ws://` off. |
| `GATEWAY_POD_RANGE` | The address range of the pods, when the script cannot find it |
| `ALLOW_INSECURE_HTTP=true` | Serves your domain without a certificate, for tests only. Passwords then travel readable. |

A station that connects without TLS sends its password readable. Use `wss://` where a station can, then set `OCPP_HTTP_HOSTS=none`.

## Without the Script

Put the values into your own values file and apply it with `helm upgrade`:

```yaml
gatewayAPI:
  domain: charging.example.com
  tls:
    secretName: evtivity-web-tls
  ocppHttpHosts: [ocpp]   # stations without TLS, leave it out when there are none
api:
  env:
    trustProxy: "10.244.0.0/16"   # the address range of the gateway pods
ocpp:
  env:
    trustedProxyCidrs: "10.244.0.0/16"
```

`gatewayAPI.hosts.<service>` sets a full host name for one service. A list of your own in `gatewayAPI.gateway.listeners` replaces the listeners of the chart and excludes `tls.secretName`.

## Next Steps

- [Helm Networking and TLS](https://www.evtivity.com/docs/deployment/helm-networking#ocpp-tls) for the station connections
- [Protect the Traffic Between the Services](https://www.evtivity.com/docs/deployment/helm-traffic-protection)
- [Set Up Your Domain](https://www.evtivity.com/docs/setup/branding-domain)
