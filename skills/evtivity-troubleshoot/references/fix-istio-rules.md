# Istio rules and traffic protection with Helm

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `../evtivity-deployment/references/helm-traffic-protection.md`.

Version 0.1.57 of the chart removes the `PeerAuthentication` and `AuthorizationPolicy` rules of earlier versions unless the pods are in an Istio mesh. `helm upgrade` finds that out in the cluster. Argo CD and `helm template` cannot, so they remove the rules.

Check whether the pods are in a mesh. These labels put them there:

```bash
kubectl get namespace evtivity --show-labels
kubectl get pods -n evtivity -L istio.io/dataplane-mode,sidecar.istio.io/inject
kubectl get peerauthentication,authorizationpolicy -n evtivity
```

| Situation | Fix |
|---|---|
| The pods are in no mesh | Nothing to do. The earlier rules had no effect. |
| You put the pods into a mesh yourself, and use Argo CD or `helm template` | Set `istio.keepEarlierRules: true` in the values before the update. After the update: set it and sync again. Until then the services accept every caller in the cluster. |
| You want the chart to encrypt the traffic | `istio.mesh: ambient`, in the two steps of the page |
| After `istio.mesh=ambient`, services cannot reach each other or the database | A pod outside the encryption is refused. Go back to `istio.peerAuthentication.mode=PERMISSIVE`, wait for the rollout, check that the bundled databases carry the label, then set `STRICT` |
| Your own Prometheus or backup job is refused | Add an `AuthorizationPolicy` (Istio) or `NetworkPolicy` (Envoy Gateway) of your own. The rules add up |
| The option `networkPolicy.enabled` is on, but other pods still get through | The cluster network does not enforce network policies. Use Calico or Cilium, or Istio |

Ask the user before each `helm upgrade` on a live installation: a change of the encryption restarts the bundled databases once.

Confirm: `kubectl rollout status deployment -n evtivity`, the dashboard loads and the stations are online.
