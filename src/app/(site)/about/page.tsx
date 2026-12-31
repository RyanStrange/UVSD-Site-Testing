import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";
import { getAboutPage } from "@/sanity/lib/content";

export const metadata: Metadata = { title: "About" };

export default async function Page() {
  const about = await getAboutPage();

  return (
    <>
      <AboutPage about={about} />
    </>
  );
}
