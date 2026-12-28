import type { Certificate } from "@/types/certificate";
import { assetUrl } from "@/utils/assets";

/**
 * Certificates every visitor sees. To publish new ones for everyone:
 * 1. Open Admin Mode (lock icon in the Certificates section) and add them.
 * 2. Click Export, then copy the entries from the downloaded JSON into this list
 *    (put the certificate images in /public/images and point `image` at them).
 */
export const SEED_CERTIFICATES: Certificate[] = [
  {
    id: "seed-1",
    title: "Data Science Programme",
    issuer: "ALX",
    date: "2026",
    image: assetUrl("images/cert-placeholder.svg"),
  },
];
