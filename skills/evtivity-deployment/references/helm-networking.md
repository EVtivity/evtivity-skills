Generated from https://www.evtivity.com/docs/deployment/helm-networking. Do not edit.

# Helm Networking and TLS

Set up the gateway, DNS, your own domain and OCPP TLS.

## Before You Start

- The chart is installed. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart).
- For your own domain, you can change its DNS records.

## Gateway API

The chart uses `gateway.networking.k8s.io/v1` (GA) for ingress routing. Each service gets its own hostname via HTTPRoute resources. All hostnames share a single LoadBalancer IP.

Default hostnames:

- `csms.evtivity.local`
- `portal.evtivity.local`
- `api.evtivity.local`
- `ocpp.evtivity.local`
- `ocpi.evtivity.local`

### Istio (Default)

Istio routes the outside traffic to the services and can also run as a service mesh between them. The install script sets `istio.enabled: true` when you choose Istio. The chart then creates:

- **PeerAuthentication** - namespace-wide mTLS (default STRICT)
- **AuthorizationPolicy** - per-service rules allowing traffic only from the Istio gateway service account, and from the simulators to OCPP and OCPI when they are on

These rules apply only to pods that run the Istio sidecar proxy. The install script does not add it. The traffic between the services inside the cluster is therefore neither encrypted nor restricted. From outside the cluster, the services are reachable only through the Gateway and the OCPP TLS LoadBalancer.

### Envoy Gateway

Envoy Gateway is a lightweight alternative that handles ingress routing only. No mTLS between services, no authorization policies. Set `gatewayAPI.gateway.gatewayClassName: eg` and `istio.enabled: false`.

### DNS

The Gateway creates a `type: LoadBalancer` Service. DNS records for each hostname must point to the LoadBalancer's external IP. Configure this manually or with [external-dns](https://github.com/kubernetes-sigs/external-dns).

### Your Own Domain

The install script always installs the default host names above. To use your own domain, change them after the script has finished.

1. Save your host names in a file `my-values.yaml`. `cookieDomain` must be the domain that all host names share, with a leading dot. Otherwise the sign-in to the dashboard and the portal fails:

```yaml
api:
  env:
    cookieDomain: ".example.com"
gatewayAPI:
  gateway:
    listeners:
      - name: http
        hostname: "*.example.com"
        port: 80
        protocol: HTTP
  routes:
    - host: csms.example.com
      rules: [{ path: /, service: csms }]
    - host: portal.example.com
      rules: [{ path: /, service: portal }]
    - host: api.example.com
      rules: [{ path: /, service: api }]
    - host: ocpp.example.com
      rules: [{ path: /, service: ocpp }]
    - host: ocpi.example.com
      rules: [{ path: /, service: ocpi }]
ocpi:
  env:
    baseUrl: "http://ocpi.example.com"
```

Set `ocpi.env.baseUrl` to the public OCPI address, `https://` with an HTTPS listener. Without it, roaming partners get `http://localhost:7104`.

2. Apply the file. Use the chart version you installed:

```bash
helm upgrade evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.56 \
  --namespace evtivity --reset-then-reuse-values -f my-values.yaml
```

3. Restart the dashboard and the portal. They read the host names only at the start:

```bash
kubectl rollout restart deployment evtivity-csms evtivity-portal -n evtivity
```

4. Point the DNS records of the host names to the address of the Gateway.

This example serves plain HTTP. For HTTPS, add an `HTTPS` listener with your certificate and set `api.env.trustProxy` to the range of the gateway pods. See [OCPP TLS](#ocpp-tls) for the station connections.

Another run of the install script brings the default host names back.

### Bus Depot Interface

Bus depot systems connect to `wss://<api host>/vdv463`. The API route carries it, WebSocket upgrades included, so it needs no route of its own. The API accepts these connections only over TLS: end TLS at the gateway and set `api.env.trustProxy` to the gateway pod range, so the API trusts the forwarded protocol.

Turn the interface on in the CSMS settings (off on a fresh install). See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems).

## OCPP TLS

The install script turns on OCPP TLS for station connections on port 8443. In the chart itself it is off (`ocpp.tls.enabled: false`). When it is on, the chart creates a separate LoadBalancer Service for direct TLS access. It supports both Mutual TLS (client certificate) and TLS + Basic Auth (no client certificate) on the same port.

The install script generates self-signed certificates automatically:

- **CA** - P-256 EC, 10-year validity
- **Server cert** - signed by the CA, stored in `{release}-ocpp-tls` Secret
- **CSS client cert** - signed by the same CA, stored in `{release}-css-tls` Secret

The TLS Secret must contain `tls.crt`, `tls.key`, and `ca.crt`.

The certificate names the OCPP host of `values.yaml`, by default `ocpp.evtivity.local`. For other names or addresses, set `OCPP_TLS_HOSTS` and `OCPP_TLS_IPS`:

```bash
OCPP_TLS_HOSTS=ocpp.example.com OCPP_TLS_IPS=203.0.113.10 ./scripts/install.sh
```

Stations that use TLS and Local Controllers need the CA certificate. Save it with:

```bash
kubectl get secret evtivity-ocpp-tls -n evtivity -o jsonpath='{.data.ca\.crt}' | base64 --decode > csms-ca.crt
```

Another run of the script keeps this certificate. A run with `OCPP_TLS_HOSTS` or `OCPP_TLS_IPS` creates a new CA and a new certificate. Install the new CA certificate on the stations and controllers afterwards.

Stations connect through up to three entry points:

| Security profile | Station URL | Values | Default |
|---|---|---|---|
| 0 and 1 | `ws://<ocpp route host>/<stationId>` | The OCPP route in `gatewayAPI.routes` and an `HTTP` gateway listener | On |
| 2 | `wss://<ocpp route host>/<stationId>` | An `HTTPS` gateway listener with `tls.certificateRefs`, and `ocpp.env.trustedProxyCidrs` | Off |
| 3 (mutual TLS) | `wss://<tls-lb-ip>:8443/<stationId>` | `ocpp.tls.enabled`, `ocpp.tls.certSecret`, `ocpp.tls.port` | Off (on with the install script) |

The gateway terminates TLS for security profile 2 and forwards `X-Forwarded-Proto`. The OCPP server trusts that header only from the CIDRs in `ocpp.env.trustedProxyCidrs`, so set them to the gateway pod range. Security profile 2 stations can also connect to the LoadBalancer on port 8443 without a client certificate. A server certificate must name the host stations connect to exactly: stations refuse a wildcard certificate by default.

The API needs the public TLS address to move a connected OCPP 2.0.1 or 2.1 station from `ws://` to TLS. Set `api.env.stationTlsUrl` (for example `wss://<tls-lb-ip>:8443`). When it is empty and the gateway serves HTTPS, the chart uses `wss://<ocpp route host>`. Otherwise those upgrades are refused.

## Next Steps

- [Helm Secrets](https://www.evtivity.com/docs/deployment/helm-secrets) to replace the generated secrets
- [Station Onboarding](https://www.evtivity.com/docs/setup/station-onboarding) to connect your first station
