import { sanityClient } from "../lib/client";

export async function getMissions() {
  return sanityClient.fetch(`*[_type == "mission"] | order(displayOrder asc) {
  _id,
  title,
  slug,
  subtitle,
  status,
  heroImage,
  overview {
    heading,
    description,
    image,
    externalLink {
      label,
      url
    }
  },
  specifications[],
  gallery[],
  featuredOnHome,
  displayOrder
}`);
}
