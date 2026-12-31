import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";

// Shown inside the site layout when a page calls notFound(), such as a mission
// slug that doesn't exist. Unknown addresses use app/global-not-found.tsx.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <NotFoundContent />;
}
