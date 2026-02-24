import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { LeadCapturePopup } from "@/components/lead-capture-popup";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteContent } from "@/data/siteContent";
import "./globals.css";

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.business.siteUrl),
  title: {
    default: siteContent.seo.defaultTitle,
    template: `%s | ${siteContent.business.name}`,
  },
  description: siteContent.seo.defaultDescription,
  openGraph: {
    title: siteContent.seo.defaultTitle,
    description: siteContent.seo.defaultDescription,
    url: siteContent.business.siteUrl,
    siteName: siteContent.business.name,
    locale: "en_PH",
    type: "website",
    images: [
      {
        url: siteContent.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteContent.business.name} premium spa preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.defaultTitle,
    description: siteContent.seo.defaultDescription,
    images: [siteContent.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    name: siteContent.business.name,
    url: siteContent.business.siteUrl,
    image: [`${siteContent.business.siteUrl}${siteContent.seo.ogImage}`],
    telephone: siteContent.business.phoneDisplay,
    priceRange: "PHP",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteContent.business.addressLine,
      addressLocality: siteContent.business.locality,
      addressRegion: siteContent.business.region,
      addressCountry: "PH",
    },
    areaServed: siteContent.business.serviceArea,
    sameAs: [siteContent.business.facebookUrl],
    openingHoursSpecification: siteContent.business.openHours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.days,
      opens: item.open,
      closes: item.close,
    })),
  };

  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        <SiteHeader />
        <main className="pb-28 md:pb-12">{children}</main>
        <SiteFooter />
        <FloatingActions />
        <LeadCapturePopup />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
