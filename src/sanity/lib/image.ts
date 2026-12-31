import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { sanityClient } from "./client";

const builder = createImageUrlBuilder(sanityClient);

export function urlForImage(source?: SanityImageSource) {
  if (!source) return undefined;

  return builder.image(source).auto("format").url();
}
