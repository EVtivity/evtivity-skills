Generated from https://www.evtivity.com/docs/csms/settings-storage. Do not edit.

# Storage Settings

Connect Amazon S3, Cloudflare R2, Wasabi or MinIO for images, documents and reports.

Object storage for station images, avatars, and support case and AI chat attachments. The tab has one tab per provider: **Amazon S3**, **Cloudflare R2**, **Wasabi** and **S3-Compatible** (MinIO and other services with an S3-compatible API). Each provider tab shows only the fields that provider asks for.

## In This Section

- [Set Up Cloudflare R2 Storage](https://www.evtivity.com/docs/csms/storage-cloudflare-r2): Create a Cloudflare R2 bucket with its token and CORS rule, and connect it to the CSMS.
- [Set Up MinIO or Wasabi Storage](https://www.evtivity.com/docs/csms/storage-minio-wasabi): Create the access key, its policy and the CORS rule in MinIO or Wasabi, and connect the bucket to the CSMS.

- The tab of the provider that stores the files carries an **Active** badge and says so at the top. While no bucket is saved, every tab says storage is not set up.
- **Save** on the active tab saves its changes. Every other tab has a button named after its provider, such as **Save and Use Cloudflare R2**, the one way to switch providers: saving it makes that provider store new files.
- **Test Connection** shows on the active tab and tests the saved settings. It shows only whether the connection worked. The API log holds the details of a failure.
- Each tab keeps its own unsaved changes while you open another tab. A tab of another provider starts empty: the stored keys never show there and never move to another provider.
- **Access Key ID** and **Secret Access Key** are stored encrypted. Each shows **Configured** when stored. Leave a field empty to keep its stored key, or type a new one to replace it. A new setup, provider or endpoint needs both. An AWS deployment that sets the bucket in its app settings without keys uses the default AWS credential chain (the task or instance role) instead.
- A change of the provider, the endpoint, the Cloudflare R2 account or jurisdiction, or the Wasabi region asks you to confirm your sign-in again and needs both keys again. An API key cannot make these changes.
- Each stored file keeps its bucket and key, not its provider. After you switch providers, the CSMS looks up files uploaded before the switch at the new provider, so copy them there first.

## Amazon S3

- **Bucket Name** - the S3 bucket.
- **Region** - the AWS Region the bucket was created in, picked from the list of AWS commercial Regions.
- **Access Key ID** and **Secret Access Key** - the access key of an IAM user.

![Storage tab with the Amazon S3 provider](https://www.evtivity.com/screenshots/csms/settings-storage-aws-s3.png)

The tab shows two expandable sections: the IAM policy the user needs on the bucket, and the bucket's CORS configuration.

The CSMS uploads support case attachments and station images, and the driver portal uploads driver avatars, straight to the bucket with a presigned `POST`. A self-managed bucket needs a CORS rule that allows `POST` from both the CSMS origin and the driver portal origin, for example:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["POST", "GET"],
    "AllowedOrigins": ["https://csms.example.com", "https://portal.example.com"],
    "ExposeHeaders": [],
    "MaxAgeSeconds": 300
  }
]
```

Without the portal origin, drivers cannot upload an avatar from the portal. The mobile app does not need a CORS rule. The AWS deployment creates the bucket with this rule.

## Wasabi and S3-Compatible Tabs

The **Wasabi** tab shows **Bucket Name**, **Region** and the two access keys. Pick the region the bucket was created in: the CSMS uses that region's service URL, for example `https://s3.eu-central-1.wasabisys.com`, and shows it under the field. Requests put the bucket in the URL path, as Wasabi recommends.

The **S3-Compatible** tab is for MinIO and other services with an S3-compatible API:

- **Endpoint URL** - the service's S3 API address, for example `https://s3.example.com`. Enter the origin only, without a bucket, path, or credentials. A public host must use https.
- **Bucket Name**.
- **Region** - optional. Left empty, the CSMS uses `us-east-1`.
- **Access Key ID** and **Secret Access Key**.
- **Path-Style Addressing** - puts the bucket in the URL path instead of the host name. On for a new setup. MinIO needs it unless it runs with `MINIO_DOMAIN` set.
- **Advanced Options** starts closed and holds **Endpoint Hosts on Private Networks**: one host per line. The CSMS refuses an endpoint on a private or internal address unless its host is in this list. A listed host may also use http. Its title line names how many hosts are set.

![Storage tab with the S3-Compatible provider](https://www.evtivity.com/screenshots/csms/settings-s3-compatible.png)

Notes:

- Browsers block http images and uploads on a page served over https. When the CSMS or the driver portal runs over https, the endpoint must use https too, also for a listed host.
- Cloud metadata addresses (such as `169.254.169.254`) and link-local addresses are always refused, even when listed.
- The CSMS checks the address the endpoint host resolves to on every connection. A host that resolves to a private address is refused unless it is listed.
- The supported S3-compatible providers are MinIO and Wasabi.

Both tabs list the permissions the access key needs on the bucket, and link to the steps in [Set Up MinIO or Wasabi Storage](https://www.evtivity.com/docs/csms/storage-minio-wasabi). They also list the CSMS and driver portal origins, each with a copy button. The bucket's CORS rules must allow these origins for `POST` and `GET`. The permissions are:

| Permission   | S3 action         |
| ------------ | ----------------- |
| Upload files | `s3:PutObject`    |
| Read files   | `s3:GetObject`    |
| Delete files | `s3:DeleteObject` |
| List files   | `s3:ListBucket`   |

## Showing Stored Images

The CSMS and the driver portal load stored images straight from the storage provider. Their Content Security Policy allows Amazon S3 hosts (`https://*.amazonaws.com`). For Cloudflare R2, Wasabi and S3-compatible providers, add the origin that the provider tab shows (with a copy button) to the image origin setting of your deployment: the S3 API URL for R2, the endpoint origin with path-style addressing, or the bucket's own host (`<bucket>.<endpoint host>`) without it.

- Docker Compose and Docker: `STORAGE_IMG_SRC` on the CSMS and portal containers. See [Docker Compose](https://www.evtivity.com/docs/deployment/docker-compose).
- Helm: `storage.imgSrc`. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart).
- AWS CDK: `storage.imgSrc`. See [AWS Deployment](https://www.evtivity.com/docs/deployment/aws).
