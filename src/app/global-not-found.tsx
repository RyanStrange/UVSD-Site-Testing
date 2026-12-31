// The 404 page for any address that matches no route. The site and the studio
// have separate root layouts, so there's no shared layout to put a 404 page in;
// Next renders this file on its own instead (experimental.globalNotFound in
// next.config.ts). It brings its own styles, fonts, header and footer.
import type { Metadata } from "next";
import "./(site)/globals.css";
import { fontVariables } from "./(site)/fonts";
import Header from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { getNavigation, getSiteSettings } from "@/sanity/lib/content";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Page not found | UVSD",
};

export default async function GlobalNotFound() {
  const [settings, navigation] = await Promise.all([getSiteSettings(), getNavigation()]);

  return (
    <html lang="en" className="dark">
      <body className={`${fontVariables} antialiased`}>
        <Header navigation={navigation} />
        <NotFoundContent />
        <Footer settings={settings} />
      </body>
    </html>
  );
}
