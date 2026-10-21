import { createBucketClient } from "@cosmicjs/sdk";

const bucketSlug = process.env.COSMIC_BUCKET_SLUG;
const readKey = process.env.COSMIC_READ_KEY;

if (!bucketSlug || !readKey) {
  throw new Error(
    "Missing COSMIC_BUCKET_SLUG or COSMIC_READ_KEY. Add them to .env.local.",
  );
}

export const cosmic = createBucketClient({
  bucketSlug,
  readKey,
});
