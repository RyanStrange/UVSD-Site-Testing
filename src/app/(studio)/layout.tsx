// The studio gets its own bare root layout, so the site's header, footer,
// theme and Tailwind styles don't affect it. The page sets the studio's
// metadata and viewport (from next-sanity).
export default function StudioRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
