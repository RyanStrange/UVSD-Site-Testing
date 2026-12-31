// The Presentation tool in /studio calls this to turn on Next's draft mode for its
// preview frame, so the site shows unpublished edits with click-to-edit overlays.
import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { sanityClient } from "@/sanity/lib/client";
import { readToken } from "@/sanity/lib/token";

export const { GET } = defineEnableDraftMode({
  client: sanityClient.withConfig({ token: readToken, useCdn: false }),
});
