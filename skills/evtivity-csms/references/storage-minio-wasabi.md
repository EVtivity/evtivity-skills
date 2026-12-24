Generated from https://www.evtivity.com/docs/csms/storage-minio-wasabi. Do not edit.

# Set Up MinIO or Wasabi Storage

Create the access key, its policy and the CORS rule in MinIO or Wasabi, and connect the bucket to the CSMS.

These steps give the access key the [permissions the CSMS needs](https://www.evtivity.com/docs/csms/settings-storage) on one bucket, and allow browser uploads from the CSMS and the driver portal. Replace `csms-files` with your bucket name, and `https://csms.example.com` and `https://portal.example.com` with the origins the storage tab shows.

## Before You Start

- You have the `settings.integrations:read` and `settings.system:write` permissions.
- You have access to all sites.
- The bucket exists in MinIO or Wasabi, and you can manage users and policies there.
- If files are already stored at another provider, copy them to the new bucket first. The CSMS looks them up there after the switch.

## Save the Policy

Both providers take this policy. Save it as `evtivity-storage.json`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": ["arn:aws:s3:::csms-files"]
    },
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:GetObject", "s3:DeleteObject"],
      "Resource": ["arn:aws:s3:::csms-files/*"]
    }
  ]
}
```

## MinIO

These steps use the MinIO client `mc` with an alias for your deployment, here `myminio`. See the [MinIO AIStor documentation](https://docs.min.io/aistor/) for `mc admin policy`, `mc admin user` and `mc cors`.

1. Create the policy: `mc admin policy create myminio evtivity-storage evtivity-storage.json`.
2. Create a user for the CSMS: `mc admin user add myminio evtivity-csms <secret key>`. The secret key needs at least 8 characters.
3. Attach the policy to the user: `mc admin policy attach myminio evtivity-storage --user evtivity-csms`.
4. In the storage tab, enter `evtivity-csms` as the **Access Key ID** and the secret key as the **Secret Access Key**.
5. Save this CORS rule as `cors.xml` and apply it with `mc cors set myminio/csms-files cors.xml`:

```xml
<CORSConfiguration>
  <CORSRule>
    <AllowedOrigin>https://csms.example.com</AllowedOrigin>
    <AllowedOrigin>https://portal.example.com</AllowedOrigin>
    <AllowedMethod>POST</AllowedMethod>
    <AllowedMethod>GET</AllowedMethod>
    <AllowedHeader>*</AllowedHeader>
    <MaxAgeSeconds>300</MaxAgeSeconds>
  </CORSRule>
</CORSConfiguration>
```

A bucket without its own CORS rule uses the server-wide `MINIO_API_CORS_ALLOW_ORIGIN` setting, which allows every origin by default. Most MinIO deployments also need **Path-Style Addressing**, which is on for a new setup. A MinIO server on a private network needs its host under **Endpoint Hosts on Private Networks**.

## Wasabi

These steps use the Wasabi Console. See the [Wasabi documentation](https://docs.wasabi.com/) for policies, users and bucket CORS.

1. Open Policies, click Create Policy, and enter the policy above.
2. Open Users and click Create User. Enter a user name, select Programmatic access, and continue to the policies step. Click + beside the new policy, then create the user.
3. Copy the access key and secret key that Wasabi shows. In the storage tab, enter them as the **Access Key ID** and **Secret Access Key**.
4. In the **Wasabi** tab, pick the bucket's region under **Region**, for example `eu-central-1`. The CSMS uses its service URL, here `https://s3.eu-central-1.wasabisys.com`.
5. Wasabi answers browser requests from every origin by default, so uploads work without a CORS change. To allow only your two origins, open the bucket's Settings, then the Permissions tab, then Cross-Origin Resource Sharing (CORS). Click Edit, enter one rule that allows `POST` and `GET` from the CSMS and driver portal origins, and save.

   The editor takes a JSON array of rules, for example:

   ```json
   [
     {
       "AllowedHeaders": ["*"],
       "AllowedMethods": ["POST", "GET"],
       "AllowedOrigins": ["https://csms.example.com", "https://portal.example.com"],
       "ExposeHeaders": []
     }
   ]
   ```

## Connect the Bucket

1. In the CSMS, open **Settings > Integrations & Features > Storage**, then the **S3-Compatible** tab for MinIO or the **Wasabi** tab.
2. Fill in the bucket name, the access key and the other fields of the tab.
3. Click the button named after the provider, such as **Save and Use Wasabi**, then **Test Connection**.

![Storage tab with the S3-Compatible provider](https://www.evtivity.com/screenshots/csms/settings-s3-compatible.png)

## Next Steps

- [Storage Settings](https://www.evtivity.com/docs/csms/settings-storage)
- [Set Up Cloudflare R2 Storage](https://www.evtivity.com/docs/csms/storage-cloudflare-r2)
