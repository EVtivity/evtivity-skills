Generated from https://www.evtivity.com/docs/csms/station-images. Do not edit.

# Station Images

Upload, tag, and manage photos for each charging station.

Station images allow operators to upload, tag, and manage photos for each station. Access this feature from the **Images** tab on the Station Detail page.

## Before You Start

- You have the `stations:write` permission. With `stations:read` you can look at the images.
- Object storage is set up. See [Storage Settings](https://www.evtivity.com/docs/csms/settings-storage).

## Upload Images

1. Open the station page and go to the **Images** tab.
2. Click **Upload Images** and pick one or more PNG, JPEG or WebP files. The maximum file size is 10 MB per image.
3. Select an image and enter a **Caption**. The CSMS saves it when you leave the field.
4. Under **Tags**, type a tag and press Enter. Tags describe a photo.

![Images tab of a station without images, with the Upload Images button](https://www.evtivity.com/screenshots/csms/station-images-tab.png)

## Set the Main Image

Click **Set as Main** to make the selected image the main image. The main image shows on the **Details** tab of the station.

## Show Images to Drivers

Turn on **Driver visible** to show the image on the location page of the portal. Drivers see these images when they browse station locations.

## View and Reorder Images

Click the large image to open it in a full-screen viewer.

Reorder images through the API (`PATCH /v1/stations/{id}/images/reorder`). The display order determines how images appear in the station detail view.

## Storage

The browser uploads the file straight to S3 with a presigned URL. The images use the same S3 configuration as support case attachments, with this key format:

```bash
stations/{stationId}/{uuid}-{fileName}
```

## Next Steps

- [Station Page](https://www.evtivity.com/docs/csms/station-page) for the other tabs of a station
- [Sites](https://www.evtivity.com/docs/csms/sites) to add details drivers see about the location
