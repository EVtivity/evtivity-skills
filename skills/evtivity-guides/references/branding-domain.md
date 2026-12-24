Generated from https://www.evtivity.com/docs/setup/branding-domain. Do not edit.

# Set Up Your Domain and TLS

Run the portal, the API and the OCPP endpoint under your own host names.

## Before You Start

- Your domain and TLS certificates for its host names.
- Access to your DNS records and to the configuration of your deployment.
- The `settings.system:write` permission and access to all sites.

## Portal URL

1. Go to Settings &rarr; Company Info.
2. Enter the **Driver Portal URL**.
3. Click **Save**.

- **Driver Portal URL** - the public URL of your driver portal (e.g., `https://charge.example.com`). Station QR codes, payment receipts, the operator login page link and the other portal links use it. While it is empty, they use the API's `PORTAL_URL` environment variable.

Emailed links that carry a one-time code (password reset, account activation, email verification, invitations, payout onboarding) and driver passkeys always use `PORTAL_URL`. In production the setting must be an `https` address. When the portal runs only at this address, add its origin to `CORS_ORIGIN`. See [Company Info](https://www.evtivity.com/docs/csms/settings-company).

The same address is the Universal Link (iOS) and App Link (Android) domain of your branded mobile app: a phone that scans a station QR code opens the app when it is installed and verified for this domain, else the web portal. See [Open Portal Links in the App](https://www.evtivity.com/docs/mobile-app/portal-links).

Printed QR codes keep the address they were printed with. If you change the portal address after stations are deployed, printed codes route drivers to the old host. Plan domains before printing station signage. Stations with dynamic QR codes get the new address when you select **Update and rotate secret** on their QR Codes tab.

## Helm / Gateway API

For Kubernetes deployments, set your host names, the listener host name and `api.env.cookieDomain` as described in [Your Own Domain](https://www.evtivity.com/docs/deployment/helm-networking#your-own-domain). Without `cookieDomain`, the sign-in to the dashboard and the portal fails.

For the OCPP TLS endpoint (Mutual TLS stations), set `ocpp.tls.enabled: true`, `ocpp.tls.certSecret` and `ocpp.tls.serviceAnnotations` to provision a cloud LoadBalancer and point a separate DNS record at it.

DNS records for all hostnames must point at the Gateway's external IP. The Gateway controller (Istio by default) provisions a single cloud load balancer that serves all hostnames.

## Next Steps

- [Set Up Your Company Branding](https://www.evtivity.com/docs/setup/branding-company) to set your logo, name and colors.
- [Helm Networking](https://www.evtivity.com/docs/deployment/helm-networking) for the host names, listeners and TLS of a Kubernetes deployment.
