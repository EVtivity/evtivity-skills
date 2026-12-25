Generated from https://www.evtivity.com/docs/deployment/helm-networking. Do not edit.

# Helm Networking and TLS

Set up the gateway, DNS, the client address and OCPP TLS.

## Before You Start

- The chart is installed. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart).
- You can change the DNS records of your domain.

## Gateway API

The chart uses `gateway.networking.k8s.io/v1` (GA) for ingress routing. Each service gets its own hostname via HTTPRoute resources, made from `gatewayAPI.domain`. The API also answers under `/v1` on the hosts of the dashboard and the portal, so sign-in cookies stay on one host. All hostnames share a single LoadBalancer IP.

Default hostnames:

- `csms.evtivity.local`
- `portal.evtivity.local`
- `api.evtivity.local`
- `ocpp.evtivity.local`
- `ocpi.evtivity.local`

### Istio (Default)

Istio routes the outside traffic to the services. The install script sets `istio.enabled: true` when you choose Istio.

The traffic between the services inside the cluster is neither encrypted nor restricted by default. `istio.mesh: ambient` turns both on. See [Protect the Traffic Between the Services](https://www.evtivity.com/docs/deployment/helm-traffic-protection).

### Envoy Gateway

Envoy Gateway is a lightweight alternative that handles ingress routing only. It does not encrypt the traffic between the services. `networkPolicy.enabled: true` restricts it. Set `gatewayAPI.gateway.gatewayClassName: eg` and `istio.enabled: false`.

### DNS

The Gateway creates a `type: LoadBalancer` Service. DNS records for each hostname must point to the LoadBalancer's external IP. Configure this manually or with [external-dns](https://github.com/kubernetes-sigs/external-dns).

### Your Own Domain

`gatewayAPI.domain` holds the domain of all host names. The install script asks for it and for the certificate. See [Use Your Own Domain with HTTPS](https://www.evtivity.com/docs/deployment/helm-own-domain).

### The IP Address of the Client

The limits per IP address, the audit log and the access logs need the real IP address of the client. By default Kubernetes replaces it with the IP address of a node (`externalTrafficPolicy: Cluster`). All clients then share the limits of one address, or a client can invent its address.

- **Istio**: set `istio.externalTrafficPolicy: Local`. The install script sets it for a new Istio gateway and only warns for an installed one. Istio 1.26 or later applies it.
- **Envoy Gateway**: uses `Local` by default.

With `Local`, connections reach only nodes that run a gateway pod. A load balancer finds these nodes by itself. Clients that connect to a fixed node address need a gateway pod on that node. Also set `api.env.trustProxy` to the address range of the gateway pods.

### Bus Depot Interface

Bus depot systems connect to `wss://<api host>/vdv463`. The API route carries it, WebSocket upgrades included, so it needs no route of its own. The host of the dashboard serves the same path. The API accepts these connections only over TLS: end TLS at the gateway and set `api.env.trustProxy` to the gateway pod range, so the API trusts the forwarded protocol.

Turn the interface on in the CSMS settings (off on a fresh install). See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems).

## OCPP TLS

The install script turns on OCPP TLS for station connections on port 8443. In the chart itself it is off (`ocpp.tls.enabled: false`). When it is on, the chart creates a separate LoadBalancer Service for direct TLS access. It supports both Mutual TLS (client certificate) and TLS + Basic Auth (no client certificate) on the same port.

The install script generates self-signed certificates automatically:

- **CA** - P-256 EC, 10-year validity
- **Server cert** - signed by the CA, stored in `{release}-ocpp-tls` Secret
- **CSS client cert** - signed by the same CA, stored in `{release}-css-tls` Secret

The TLS Secret must contain `tls.crt`, `tls.key`, and `ca.crt`.

The certificate names the OCPP host and `ocpp-tls.<domain>`. Port 8443 has a load balancer of its own with another address, so point `ocpp-tls.<domain>` to it. For other names or addresses, set `OCPP_TLS_HOSTS` and `OCPP_TLS_IPS`:

```bash
KEEP_SETTINGS=false OCPP_TLS_HOSTS=ocpp.example.com OCPP_TLS_IPS=203.0.113.10 ./scripts/install.sh
```

Stations that use TLS and Local Controllers need the CA certificate. Save it with:

```bash
kubectl get secret evtivity-ocpp-tls -n evtivity -o jsonpath='{.data.ca\.crt}' | base64 --decode > csms-ca.crt
```

Another run of the script keeps this certificate. A run with `OCPP_TLS_HOSTS` or `OCPP_TLS_IPS` creates a new CA and a new certificate. Install the new CA certificate on the stations and controllers afterwards.

Stations connect through up to three entry points:

| Security profile | Station URL | Values | Default |
|---|---|---|---|
| 0 and 1 | `ws://<ocpp route host>/<stationId>` | Without HTTPS always. With HTTPS only the hosts in `gatewayAPI.ocppHttpHosts` | On |
| 2 | `wss://<ocpp route host>/<stationId>` | `gatewayAPI.tls.secretName`, and `ocpp.env.trustedProxyCidrs` | Off |
| 3 (mutual TLS) | `wss://<tls-lb-ip>:8443/<stationId>` | `ocpp.tls.enabled`, `ocpp.tls.certSecret`, `ocpp.tls.port` | Off (on with the install script) |

The gateway terminates TLS for security profile 2 and forwards `X-Forwarded-Proto`. The OCPP server trusts that header only from the CIDRs in `ocpp.env.trustedProxyCidrs`, so set them to the gateway pod range. Security profile 2 stations can also connect to the LoadBalancer on port 8443 without a client certificate. A server certificate must name the host stations connect to exactly: stations refuse a wildcard certificate by default. `gatewayAPI.tls.ocppSecretName` gives the OCPP host a certificate of its own.

The API needs the public TLS address to move a connected OCPP 2.0.1 or 2.1 station from `ws://` to TLS. Set `api.env.stationTlsUrl` (for example `wss://<tls-lb-ip>:8443`). When it is empty and the gateway serves HTTPS, the chart uses `wss://<ocpp route host>`. Otherwise those upgrades are refused.

## Next Steps

- [Helm Secrets](https://www.evtivity.com/docs/deployment/helm-secrets) to replace the generated secrets
- [Station Onboarding](https://www.evtivity.com/docs/setup/station-onboarding) to connect your first station
