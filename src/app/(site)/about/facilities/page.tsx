import type { Metadata } from "next";
import { FacilitiesPage } from "@/components/about/facilities/FacilitiesPage";

export const metadata: Metadata = { title: "Facilities" };

export default function Page() {
  return <FacilitiesPage />;
}
