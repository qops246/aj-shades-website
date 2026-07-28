import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ajshadesusa.com"),
  title: "AJ Shades | Premium Outdoor Patio Covers & Shades",
  description:
    "Premium patio covers, motorized screens, retractable awnings, and outdoor shades. Designed for the way you live outside. Veteran-owned, 15+ years of experience.",
  keywords: [
    "patio covers",
    "outdoor shades",
    "motorized screens",
    "retractable awnings",
    "outdoor living",
    "exterior shades",
  ],
  authors: [{ name: "AJ Shades" }],
  creator: "AJ Shades",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ajshadesusa.com",
    title: "AJ Shades | Premium Outdoor Patio Covers & Shades",
    description:
      "Premium patio covers, motorized screens, retractable awnings, and outdoor shades.",
    siteName: "AJ Shades",
  },
  twitter: {
    card: "summary_large_image",
    title: "AJ Shades | Premium Outdoor Patio Covers & Shades",
    description:
      "Premium patio covers, motorized screens, retractable awnings, and outdoor shades.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1e3a5f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
