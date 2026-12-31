import { NextStudio } from "next-sanity/studio";
import config from "@/sanity/sanity.config";

// Serve the same static shell for every /studio/... URL. The studio handles
// its own routing in the browser.
export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
