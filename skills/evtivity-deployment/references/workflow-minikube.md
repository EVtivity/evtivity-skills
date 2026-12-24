# Minikube

Part of the evtivity-deployment skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/minikube.md`.

1. `minikube start --cpus=4 --memory=8192`.
2. Install the Gateway API CRDs, then Istio or Envoy Gateway (exact commands and versions on the page).
3. Clone the chart and run its install script. Accept the bundled PostgreSQL and Redis.
4. Run `minikube tunnel` in a separate terminal and keep it open.
5. Add the five `*.evtivity.local` hostnames to `/etc/hosts` with the tunnel IP. This needs `sudo`: ask the user.
6. Open http://csms.evtivity.local and sign in with the printed credentials.

Teardown: the chart's uninstall script, then `minikube delete`. Both delete data. Confirm first.
