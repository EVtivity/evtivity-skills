Generated from https://www.evtivity.com/docs/csms/local-controller-gateway. Do not edit.

# Prepare the Gateway

Create the folders, the passphrase, the key files and the first server certificate the EVtivity Local Controller needs on its gateway.

This page shows you how to prepare the gateway before you start the EVtivity Local Controller. The steps are the same for both modes.

## Overview

The controller reads its files from three folders on the gateway:

| File | What it is for |
|---|---|
| `secrets/lc_key_passphrase` | The passphrase that opens every key file below |
| `config/store.p8` | The store key. The controller encrypts its store, the database with its settings and waiting messages, with a key made from it |
| `config/lc-server.p8` | The private key of the controller's server certificate |
| `config/lc-server.crt` | The server certificate. The stations and the admin page use it to check that they talk to your controller |
| `config/csms-root-ca.crt` | The CA certificate the controller checks the CSMS with |
| `config/bootstrap.json` | The start settings. You write it on the page of your mode |
| `data/` | The store. It must survive a restart |

The controller accepts only encrypted private keys in the PKCS#8 format. All of them use the same passphrase.

## Before You Start

- A gateway that meets the [hardware requirements](https://www.evtivity.com/docs/csms/local-controller-hardware), with Docker and OpenSSL. You need `sudo` there.
- A DNS name for the controller, for example `lc01.lc.example.com`. Add it to the DNS server or the router of the site network, with the address of the gateway. The stations must find this name.
- For EVtivity mode, put the name under the domain suffix of your Local Controller CA. See [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates).

## Step 1: Create the Folders

```bash
mkdir -p ~/local-controller/config ~/local-controller/secrets ~/local-controller/data
chmod 700 ~/local-controller ~/local-controller/*
cd ~/local-controller
```

With `chmod 700`, only you can open the folders. Run all steps of this page in the same terminal.

## Step 2: Create the Passphrase and the Store Key

```bash
openssl rand -base64 32 > secrets/lc_key_passphrase
chmod 600 secrets/lc_key_passphrase

openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 \
  -aes256 -pass file:secrets/lc_key_passphrase -out config/store.p8
```

> **Warning:**
>
> Keep a copy of `store.p8` and `lc_key_passphrase` in a safe place. Without both files, or with another controller identity, the controller cannot open its store. The charging records that still wait in it are then lost.

## Step 3: Create the First Server Certificate

Stations connect to the controller over TLS and check its certificate. Use a certificate from your own certificate authority (CA) when you have one. Otherwise create a small CA for the site.

1. Create the site CA. OpenSSL asks you to choose a passphrase for its key:

```bash
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
  -keyout site-ca.key -out site-ca.crt -days 3650 \
  -subj "/O=Example CPO/CN=Example Site CA" \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign"
```

2. Create the controller's key and a certificate request. Enter your controller's DNS name in the first line:

```bash
LC_NAME=lc01.lc.example.com

openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 \
  -aes256 -pass file:secrets/lc_key_passphrase -out config/lc-server.p8

openssl req -new -key config/lc-server.p8 -passin file:secrets/lc_key_passphrase \
  -subj "/CN=$LC_NAME" -out lc-server.csr
```

3. Sign the request with the site CA. OpenSSL asks for the passphrase you chose for the CA key:

```bash
printf "subjectAltName=DNS:$LC_NAME\nbasicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature\nextendedKeyUsage=serverAuth\n" > lc-server.ext

openssl x509 -req -in lc-server.csr -CA site-ca.crt -CAkey site-ca.key \
  -CAcreateserial -days 365 -sha256 -extfile lc-server.ext -out config/lc-server.crt
```

With your own CA, send `lc-server.csr` to it instead of steps 1 and 3. Save the certificate it returns as `config/lc-server.crt`.

What happens with this certificate next depends on the mode:

- **EVtivity mode**: the controller uses it only until the CSMS has signed a new one, right after the first connection. The stations then need the Local Controller CA, not the site CA.
- **Universal mode**: the stations check this certificate, so install `site-ca.crt` on each station. The certificate is valid for 365 days. The **Status** page of the controller warns you 30 days before it expires. Sign a new one with steps 2 and 3 and upload it on the **Certificate** page.

![The Certificate page with the Station-Facing Server Certificate, Station Client CA, Member Certificate Rules and Controller Client Certificate cards.](https://www.evtivity.com/screenshots/csms/lc-admin-certificate.png)

Move `site-ca.key` off the gateway afterwards, to a place only you can open.

## Step 4: Add the CA Certificate of the CSMS

The controller connects only to a CSMS whose certificate it can check. It needs the certificate of the CA that signed the CSMS server certificate. You never need the private key of that CA.

| Your CSMS | Where the CA certificate comes from |
|---|---|
| EVtivity on Docker Compose | The file `csms-ca.crt` you create in [OCPP TLS Certificate](https://www.evtivity.com/docs/deployment/ocpp-tls-certificate). The test certificate of the stack does not work from another machine |
| EVtivity on Kubernetes or AWS | The CA of the certificate in the TLS secret of the OCPP server. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart) or [AWS](https://www.evtivity.com/docs/deployment/aws) |
| Another CSMS | Ask your CSMS provider |

When a public CA signed the certificate, download the root certificate from the website of that CA.

Save the certificate as `config/csms-root-ca.crt`. In Universal mode, you paste its text on the admin page instead.

## Step 5: Start the Controller

Your files are ready. Write the bootstrap file and start the controller on the page of your mode:

- [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode#step-3-start-the-controller)
- [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start#start-the-controller)

## File Ownership

The controller runs in its container as the user with the ID 1000, not as root. It must read `config` and `secrets` and write to `data`. The start steps therefore hand the three folders to that user:

```bash
sudo chown -R 1000:1000 config secrets data
```

With Docker Desktop on macOS or Windows, leave out the `chown` line. Docker Desktop reads the folders as your own user.

When your own user has another ID, use `sudo` to change a file afterwards, for example `sudo nano config/bootstrap.json`. Never make the key files readable for everyone.

## Everyday Commands

| Task | Command |
|---|---|
| Show whether it runs | `docker ps --filter name=local-controller` |
| Read the log | `docker logs --tail 50 local-controller` |
| Restart | `docker restart local-controller` |
| Stop | `docker stop local-controller` |

## Troubleshooting

### The Container Stops Right After the Start

Read the last line of the log. Its message names the cause:

| Message | Fix |
|---|---|
| `cannot read the ...`, `cannot write to the data folder ...` or `cannot write to the store file ...` | The end of the message names the problem: the file does not exist, the folder is mounted read-only, or the user 1000 has no permission. See [File Ownership](#file-ownership) |
| `is not an encrypted PKCS#8 key` | The key file is not encrypted or has an older format. The first line of the file must say `BEGIN ENCRYPTED PRIVATE KEY`. Create it again as in step 2 or 3, or convert it with the command the message shows |
| `does not open with the key passphrase` | The key was made with another passphrase than the one in `lc_key_passphrase` |
| `the bootstrap file ... is invalid` | The message names the field to correct |
| `the bootstrap file ... is not valid JSON` | Often a comma is missing or one too many. The message gives the position |

### The Log Says Own CSMS Connection Failed

This line appears in EVtivity mode. Its `reason` and `error` tell you where to look:

- `unreachable`: the controller found no CSMS at the address, or it could not check the CSMS certificate. With the error `the CSMS certificate does not name the host ...`, use a certificate that names the host in `csmsUrl`. With the error `the CSMS certificate is not signed by the CSMS root CA ...`, `csms-root-ca.crt` is not the CA that signed it. Check both on the gateway. The output must contain `SSL certificate verify ok.` or, with a newer curl, `SSL certificate verified`. This check works for both modes:

```bash
sudo curl -sv -m 5 --cacert config/csms-root-ca.crt https://csms.example.com:8443/ 2>&1 | grep SSL
```

- `unauthorized`: the CSMS refused the identity or the password, or **Enable Local Controllers** is off. The identity and the password must be the ones you registered. The controller tries again by itself after you correct it.

## Next Steps

- [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode): the EVtivity CSMS manages the controller.
- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode): you manage it on its admin page, with any OCPP CSMS.
- [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try): test the controller with simulated stations on one machine.
