# Minikube

Part of the evtivity-deployment skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/minikube.md`.

1. `minikube start --cpus=4 --memory=8192`.
2. Clone the chart and run its install script. It installs the Gateway API and the gateway you choose. Accept every default. Envoy Gateway needs Kubernetes 1.34 or later.
3. When the script asks for it, run `minikube tunnel` in a separate terminal and keep it open.
4. Add the five `*.evtivity.local` hostnames to `/etc/hosts` with the address of `kubectl get gateway evtivity -n evtivity`. This needs `sudo`: ask the user.
5. Open http://csms.evtivity.local and sign in with the printed credentials.

Teardown: the chart's uninstall script, then `minikube delete`. Both delete data. Confirm first.
