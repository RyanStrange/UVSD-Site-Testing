import { Geist, Geist_Mono, Montserrat, IBM_Plex_Mono } from "next/font/google";

// The site's fonts, shared by the site layout and the global 404 page (which
// renders without the layout).
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const fontVariables = `${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${ibmPlexMono.variable}`;
