import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VELMAX Agritech LTD — Empowering Africa’s Livestock Economy",
  description:
    "VELMAX Agritech LTD connects verified Northern livestock suppliers to Southern buyers through trusted logistics, installment payments, and transparent grading via VAGS.",

  // ✅ Favicon and App icons
  icons: {
    icon: [
      {
        url: "/assets/favicon_io/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/assets/favicon_io/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      { url: "/assets/favicon_io/favicon.ico" },
    ],
    apple: "/assets/favicon_io/apple-touch-icon.png",
  },

  manifest: "/assets/favicon_io/site.webmanifest",

  // ✅ Open Graph (Facebook, LinkedIn, WhatsApp)
  openGraph: {
    title: "VELMAX Agritech LTD — Empowering Africa’s Livestock Economy",
    description:
      "Africa’s trusted livestock marketplace — powered by VAGS grading, verified suppliers, and reliable logistics.",
    url: "https://www.velmaxagritech.com",
    siteName: "VELMAX Agritech LTD",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/assets/hero.jpg", // ✅ your hero image will appear in link previews
        width: 1200,
        height: 630,
        alt: "VELMAX Agritech Hero Banner",
      },
    ],
  },

  // ✅ Twitter (X) Card
  twitter: {
    card: "summary_large_image",
    title: "VELMAX Agritech LTD — Empowering Africa’s Livestock Economy",
    description:
      "Connecting verified livestock suppliers to buyers with technology, logistics, and transparency.",
    site: "@velmaxagritech",
    creator: "@velmaxagritech",
    images: ["/assets/hero.jpg"],
  },

  // ✅ Canonical SEO
  alternates: {
    canonical: "https://www.velmaxagritech.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
