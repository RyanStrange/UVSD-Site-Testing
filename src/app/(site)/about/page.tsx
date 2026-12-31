import { AboutPage } from "@/components/about/AboutPage";
import { getAboutPage } from "@/sanity/lib/content";

export default async function Page() {
  const about = await getAboutPage();

  return (
    <>
      <AboutPage about={about} />
    </>
  );
}
