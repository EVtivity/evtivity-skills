Generated from https://www.evtivity.com/docs/configuration/passkeys. Do not edit.

# Passkeys and Security Keys

How passkeys and security keys work for operators and drivers, and which domain they belong to.

Operators add passkeys and FIDO2 security keys on their Profile, drivers in the portal under Account > Security. A security key is a physical key, such as a YubiKey, that you plug in or hold near the device and touch when the browser asks. Passkeys need HTTPS on a domain, or `localhost`. On other pages, and in a browser without passkey support, the apps offer no passkey option.

Wherever an account depends on a passkey, the apps then show a note. It says why the passkey cannot be used (the page is not secure, or the browser does not support passkeys) and what to do instead. The note shows:

- In the verification step at sign-in.
- In two-factor setup.
- In the step that confirms it's you before a security change.
- On the passkey cards (Profile for operators, Account > Security for drivers).

The **Sign In with a Passkey** button on the sign-in page stays hidden without a note, since the password form is there. The portal offers no passkey option while `PORTAL_URL` is an IP address.

- A passkey works as the second factor after the password. When an admin turns on **Passkey Sign-In**, a passkey also signs in on its own and counts as both factors. Passkey sign-in needs user verification, such as a fingerprint, face or PIN, so a security key without a PIN works as a second factor only.
- The first passkey of an account without two-factor authentication turns two-factor authentication on, signs out the account's other sessions and shows the recovery codes once.
- Any FIDO2 authenticator is accepted. The server keeps only the public key.

The relying party ID is the host of `CSMS_URL` for operators and the host of `PORTAL_URL` for drivers. `WEBAUTHN_RP_ID` sets one ID for both apps:

- It must be the CSMS host or a parent domain of it, otherwise the API does not start.
- The portal uses it only when it is also the portal host or a parent domain of it. Otherwise the portal uses its own host.
- A passkey is bound to its relying party ID. Changing `WEBAUTHN_RP_ID` later makes every registered passkey unusable.

For example, `example.com` serves `csms.example.com` and `portal.example.com`. With `csms.example.com`, operators use `csms.example.com` and drivers use `portal.example.com`. A driver passkey never signs in an operator, and an operator passkey never signs in a driver.

Never set `WEBAUTHN_RP_ID` to a parent domain with subdomains that serve user content or that third parties run. An example is a domain whose subdomains host customer sites, file uploads or a vendor service. A page on any subdomain of the relying party ID can ask the browser for a passkey sign-in for that ID, so such a subdomain could phish passkey assertions. Use the CSMS host itself, or a parent domain whose every subdomain you control.

## Next Steps

- [Profile](https://www.evtivity.com/docs/csms/profile) to add a passkey as an operator
- [Security Settings](https://www.evtivity.com/docs/csms/settings-security) to turn on **Passkey Sign-In**
- [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables) for `WEBAUTHN_RP_ID`, `CSMS_URL` and `PORTAL_URL`
