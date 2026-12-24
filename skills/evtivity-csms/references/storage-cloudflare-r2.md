Generated from https://www.evtivity.com/docs/csms/storage-cloudflare-r2. Do not edit.

# Set Up Cloudflare R2 Storage

Create a Cloudflare R2 bucket with its token and CORS rule, and connect it to the CSMS.

At the end the CSMS stores new files in your R2 bucket.

## Before You Start

- You have the `settings.integrations:read` and `settings.system:write` permissions.
- You have access to all sites.
- You have a Cloudflare account with R2 object storage.
- If files are already stored at another provider, copy them to the new bucket first. The CSMS looks them up there after the switch.

## Fields of the Tab

Open **Settings > Integrations & Features > Storage > Cloudflare R2**.

The **Cloudflare R2** tab shows **Account ID**, **Jurisdiction**, **Bucket Name** and the two access keys. R2 has no region to enter (it always uses `auto`) and always puts the bucket in the URL path. The CSMS builds the bucket's S3 API URL from the account ID and the jurisdiction, and shows it under the fields. The URL is `https://<account id>.r2.cloudflarestorage.com`, with `.eu`, `.fedramp` or `.us` before `r2` for those jurisdictions.

![Storage tab with the Cloudflare R2 provider](https://www.evtivity.com/screenshots/csms/settings-storage-r2.png)

## Create and Connect the Bucket

1. In the Cloudflare dashboard, create a bucket under **R2 object storage**. Note the jurisdiction you pick: a bucket keeps it.
2. Copy the 32-character **Account ID** from **R2 object storage > Overview**, under **Account Details**, into **Account ID**, and pick the bucket's **Jurisdiction**: **Default**, **European Union (EU)**, **FedRAMP** or **United States (US)**.
3. On the same page, select **Manage** next to **API Tokens** and create a token with the **Object Read & Write** permission, limited to this bucket. Enter its **Access Key ID** and **Secret Access Key**. Cloudflare shows the secret only once.
4. Under the bucket's **Settings > CORS Policy**, add a rule that allows `PUT` and `GET` from the CSMS and driver portal origins. The tab shows the rule with your origins:

```json
[
  {
    "AllowedHeaders": ["content-type"],
    "AllowedMethods": ["PUT", "GET"],
    "AllowedOrigins": ["https://csms.example.com", "https://portal.example.com"],
    "ExposeHeaders": [],
    "MaxAgeSeconds": 300
  }
]
```

5. Click **Save and Use Cloudflare R2**, then **Test Connection**.

R2 has no upload policy, so the CSMS and the driver portal upload each file with a presigned `PUT` signed for the exact size and type of that file. R2 refuses a file of another size or type. A custom domain or an `r2.dev` address does not work: presigned URLs work only on the S3 API address.

## Next Steps

- [Storage Settings](https://www.evtivity.com/docs/csms/settings-storage)
- [Set Up MinIO or Wasabi Storage](https://www.evtivity.com/docs/csms/storage-minio-wasabi)
