import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Small Business Website Design | Junluo Web Studio",
    template: "%s | Junluo Web Studio",
  },
  description: siteConfig.description,
  keywords: [
    "small business website design",
    "local business website design",
    "website design for local businesses",
    "small business web designer",
    "restaurant website design",
    "salon website design",
    "dental website design",
    "website redesign for small business",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    title: "Small Business Website Design | Junluo Web Studio",
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Small Business Website Design | Junluo Web Studio",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  serviceType: [
    "Website Design",
    "Website Development",
    "Website Redesign",
  ],
  email: siteConfig.email,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
