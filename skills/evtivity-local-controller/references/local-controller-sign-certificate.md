Generated from https://www.evtivity.com/docs/csms/local-controller-sign-certificate. Do not edit.

# Sign or Replace a Controller Certificate

Sign the certificate request of a Local Controller by hand, or have the controller request a new certificate now.

At the end, the controller has a newly signed server certificate.

## Before You Start

- You need `stations:write` and `certificates:write`.
- To sign by hand, you need your own CA, which the stations trust.
- To replace a certificate, the controller must be connected.

## Sign a Request by Hand

Without a Local Controller CA, sign each request yourself.

1. Open the controller page from **Local Controllers**.
2. On the **Details** tab, find **Server Certificate**. It shows **Request waiting for signature** with the time it arrived.
3. Sign the request with the CA your stations trust, outside the CSMS.
4. Click **Sign Certificate**.
5. Paste the **Certificate Chain (PEM)**, leaf first. It must name only the controller's DNS name, must not be a CA and must be valid for at most 90 days. For the RSA request, include the key usage `keyEncipherment`.
6. Click **Sign Certificate**.

Signing needs `stations:write` and `certificates:write`. The station history records who signed.

### What You'll See

The message **Certificate sent to the controller.** appears. **Expires** shows the new date and the days left.

![The Server Certificate card of a controller whose certificate the CSMS signed.](https://www.evtivity.com/screenshots/csms/local-controller-certificate.png)

## Replace a Certificate

**Replace Certificate** on the **Details** tab asks the controller to request a new server certificate now. The new request is checked and signed like any other. The current certificate stays in use until the new one is installed. Use it after a CA change, or when you suspect the controller key was exposed. It needs `stations:write` and `certificates:write`, and the controller must be connected.

## Next Steps

- [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca)
- [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates)
- [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members)
