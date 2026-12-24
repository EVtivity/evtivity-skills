Generated from https://www.evtivity.com/docs/deployment/ocpp-tls-certificate. Do not edit.

# Create an OCPP TLS Certificate

Give the OCPP server of a Docker Compose stack a certificate with the name of your CSMS.

A station or a Local Controller that connects over TLS checks the certificate of the OCPP server. The stack starts with a test certificate that is made when the `ocpp` image is built. It names only `localhost`, `ocpp` and `127.0.0.1`, and a new build can replace it. A Local Controller or a station on another machine therefore refuses it.

Give the OCPP server a certificate with the name of your CSMS. `docker-compose.yml` sets `OCPP_TLS_CERT`, `OCPP_TLS_KEY` and `OCPP_TLS_CA` to the test files, so values in `.env` have no effect. A `docker-compose.override.yml` file replaces them.

## Before You Start

- You start the stack from the `evtivity-csms` folder. See [Docker Compose](https://www.evtivity.com/docs/deployment/docker-compose).
- OpenSSL and curl are installed.

## Create and Install the Certificate

1. Create a folder next to the `evtivity-csms` folder, not inside it. Docker copies files inside it into the images. Run this in the `evtivity-csms` folder:

```bash
mkdir -p ../csms-tls/server
chmod 700 ../csms-tls ../csms-tls/server
cd ../csms-tls
```

2. Create a certificate authority (CA). OpenSSL asks you to choose a passphrase for its key:

```bash
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
  -keyout csms-ca.key -out csms-ca.crt -days 3650 \
  -subj "/O=Example CPO/CN=Example CSMS CA" \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign"
```

3. Create the server key and its certificate. Replace `csms.example.com` with the name that stations and controllers use. To connect by IP address, add the address to the first line, for example `,IP:192.168.1.20`. Keep `DNS:ocpp`, the name of the OCPP server inside the stack:

```bash
printf 'subjectAltName=DNS:csms.example.com,DNS:ocpp,DNS:localhost\nbasicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature\nextendedKeyUsage=serverAuth\n' > server.ext

openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out server/ocpp-server.key

openssl req -new -key server/ocpp-server.key -subj "/CN=csms.example.com" -out ocpp-server.csr

openssl x509 -req -in ocpp-server.csr -CA csms-ca.crt -CAkey csms-ca.key \
  -CAcreateserial -days 365 -sha256 -extfile server.ext -out server/ocpp-server.crt
```

4. Go back to the `evtivity-csms` folder with `cd ../evtivity-csms`. Create the file `docker-compose.override.yml` there:

```yaml
services:
  ocpp:
    volumes:
      - ../csms-tls/server:/csms-tls:ro
    environment:
      OCPP_TLS_CERT: /csms-tls/ocpp-server.crt
      OCPP_TLS_KEY: /csms-tls/ocpp-server.key
```

5. Start the stack again. Docker Compose reads the new file by itself:

```bash
docker compose up -d
```

6. Check the certificate. The output must contain `SSL certificate verify ok.` or, with a newer curl, `SSL certificate verified`. Any other result names the problem. The command ends after 5 seconds:

```bash
curl -sv -m 5 --cacert ../csms-tls/csms-ca.crt \
  --resolve csms.example.com:8443:127.0.0.1 https://csms.example.com:8443/ 2>&1 | grep SSL
```

## What to Do With the Files

- **`csms-ca.crt`** is the CA certificate for a Local Controller (its `csms-root-ca.crt`) and for stations that connect over TLS. You may give it to anyone.
- **`csms-ca.key`** signs new certificates. Keep it in a safe place off this machine.
- **`server/ocpp-server.key`** is not encrypted, because the OCPP server reads it at the start. Only you can open its folder.

Other machines also need the name `csms.example.com` in their DNS and access to port 8443. See [Port Binding](https://www.evtivity.com/docs/deployment/docker-compose-ports#port-binding).

The simulated stations keep working, because they reach the OCPP server by the name `ocpp`. The certificate is valid for 365 days. To renew it, repeat step 3 with the same CA and run `docker compose restart ocpp`.

When you already have a certificate from another CA, copy its certificate chain and its key to the `server` folder instead of steps 2 and 3. It must also name `ocpp` when simulated stations check certificates. By default, they do not.

`OCPP_TLS_CA` still names the test CA. It checks the client certificates of stations with [Mutual TLS](https://www.evtivity.com/docs/csms/security-profile-change#for-mutual-tls). To accept your own, copy the CA that signs them to the `server` folder and set `OCPP_TLS_CA` in the same file.

## Next Steps

- [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles) to choose how a station signs in
- [OCPP TLS](https://www.evtivity.com/docs/configuration/ocpp-tls) for the TLS variables of the OCPP server
