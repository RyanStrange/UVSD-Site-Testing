import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/layout/Header";
import { SiteCTA } from "@/components/layout/SiteCTA";
import { Footer } from "@/components/layout/Footer";
import { DraftModeBanner } from "@/components/layout/DraftModeBanner";
import { getNavigation, getSiteMetadata, getSiteSettings } from "@/sanity/lib/content";
import { canonicalUrl, siteUrl } from "@/lib/site";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

// Pages re-read their content from Sanity at most once a minute, so edits
// published in the studio show up without a redeploy.
export const revalidate = 60;

// The site name and description come from Site Settings in the studio. Pages set
// their own title, shown as "<page> | UVSD"; the favicon, Apple icon and social
// preview image are icon.png and apple-icon.png in src/app and opengraph-image.png here.
export async function generateMetadata(): Promise<Metadata> {
  const { name = "UVic Satellite Design", description } = await getSiteMetadata();

  return {
    metadataBase: new URL(siteUrl),
    title: { default: name, template: "%s | UVSD" },
    description,
    openGraph: { siteName: name, type: "website", locale: "en_CA" },
    twitter: { card: "summary_large_image" },
    // Only the real site (where SITE_URL is set) may appear in search results.
    robots: canonicalUrl ? undefined : { index: false, follow: false },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, navigation, { isEnabled: isDraft }] = await Promise.all([
    getSiteSettings(),
    getNavigation(),
    draftMode(),
  ]);

  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${fontVariables} antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            <Header navigation={navigation} />

            {children}
            <SiteCTA cta={settings.cta} />
            <Footer settings={settings} />
          </ThemeProvider>
          {isDraft && (
            <>
              <VisualEditing />
              <DraftModeBanner />
            </>
          )}
        </body>
      </html>
    </>
  );
}
