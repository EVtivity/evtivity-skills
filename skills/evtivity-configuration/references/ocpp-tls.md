Generated from https://www.evtivity.com/docs/configuration/ocpp-tls. Do not edit.

# OCPP TLS

The TLS listener of the OCPP server, its certificate files, and the TLS versions and cipher suites it accepts.

For what each profile protects and which one to use, see [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles). No Auth and Basic Auth stations connect on port 7103, TLS + Basic Auth and Mutual TLS stations on port 8443.

TLS + Basic Auth and Mutual TLS share the same TLS port. The server is configured with `requestCert: true` and `rejectUnauthorized: false`, allowing it to accept both TLS + Basic Auth (no client cert) and Mutual TLS (with client cert) connections on a single port.

## TLS Configuration

Set these environment variables to enable the TLS listener:

```bash
OCPP_TLS_PORT=8443
OCPP_TLS_CERT=/path/to/server.crt
OCPP_TLS_KEY=/path/to/server.key
OCPP_TLS_CA=/path/to/ca.crt
```

- `OCPP_TLS_CERT` and `OCPP_TLS_KEY` are the server certificate and its key. The certificate must name the host that stations and Local Controllers connect to. They need the CA that signed it.
- `OCPP_TLS_CA` is the CA that signs the client certificates of Mutual TLS stations. It has nothing to do with the server certificate.

With Docker Compose, values in `.env` have no effect, because `docker-compose.yml` sets the certificate files. See [OCPP TLS Certificate](https://www.evtivity.com/docs/deployment/ocpp-tls-certificate) for the way to replace them. With Kubernetes, the files come from a TLS secret. See [Helm Networking and TLS](https://www.evtivity.com/docs/deployment/helm-networking#ocpp-tls).

## TLS Versions and Cipher Suites

The TLS port accepts TLS 1.2 and TLS 1.3 only. A station that offers TLS 1.1 or older cannot connect. The policy is set in code, so a Node.js default or a `NODE_OPTIONS` flag cannot widen it.

The server offers these cipher suites, in this order of preference (OpenSSL names):

| TLS version | Server certificate | Cipher suite |
|---|---|---|
| 1.3 | Any | `TLS_AES_256_GCM_SHA384` |
| 1.3 | Any | `TLS_CHACHA20_POLY1305_SHA256` |
| 1.3 | Any | `TLS_AES_128_GCM_SHA256` |
| 1.2 | ECDSA | `ECDHE-ECDSA-AES128-GCM-SHA256` (OCPP required) |
| 1.2 | ECDSA | `ECDHE-ECDSA-AES256-GCM-SHA384` (OCPP required) |
| 1.2 | ECDSA | `ECDHE-ECDSA-CHACHA20-POLY1305` |
| 1.2 | RSA | `ECDHE-RSA-AES128-GCM-SHA256` |
| 1.2 | RSA | `ECDHE-RSA-AES256-GCM-SHA384` |
| 1.2 | RSA | `ECDHE-RSA-CHACHA20-POLY1305` |
| 1.2 | RSA | `AES128-GCM-SHA256` (OCPP required) |
| 1.2 | RSA | `AES256-GCM-SHA384` (OCPP required) |

The four suites marked OCPP required are the ones OCPP 2.0.1, OCPP 2.1 and the OCPP 1.6 security whitepaper require a CSMS to support. Their IANA names are `TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256`, `TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384`, `TLS_RSA_WITH_AES_128_GCM_SHA256` and `TLS_RSA_WITH_AES_256_GCM_SHA384`. The server offers no CBC, CCM, ARIA or Camellia suite.

The server certificate decides which TLS 1.2 suites a station can use. With an ECDSA certificate, a TLS 1.2 station must support an ECDSA suite. With an RSA certificate, it must support an RSA suite. Check which pair your stations support before you choose the certificate type.
