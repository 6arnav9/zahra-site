import type { Metadata } from "next";
import { Source_Serif_4, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/ui/FloatingWhatsApp";
import { StructuredData } from "./components/ui";
import { DEFAULT_OG_IMAGE, IS_INDEXABLE, SITE_URL } from "./lib/seo";
import { SITE_BRAND } from "./lib/siteData";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_DESCRIPTION =
  "Dubai HQ since 2001. Overseas manpower recruitment agency for the Gulf and Europe supplying Construction, Facilities Management, Engineering, and Security.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Al Zahra HR | Overseas Manpower Recruitment, Gulf & Europe",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  robots: IS_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: SITE_BRAND.shortName,
    title: "Al Zahra HR | Overseas Manpower Recruitment, Gulf & Europe",
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Zahra HR | Overseas Manpower Recruitment, Gulf & Europe",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const SITEWIDE_ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_BRAND.shortName,
      alternateName: SITE_BRAND.legalName,
      url: SITE_URL,
    },
    {
      "@type": "EmploymentAgency",
      name: SITE_BRAND.legalName,
      alternateName: SITE_BRAND.shortName,
      url: SITE_URL,
      logo: `${SITE_URL}/Zahra Logo Header.png`,
      foundingDate: "2001",
      email: SITE_BRAND.email,
      telephone: "+971 4 580 8141",
      address: {
        "@type": "PostalAddress",
        streetAddress: "401, NGI Building, Port Saeed, Deira",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      sameAs: [
        "https://www.linkedin.com/company/al-zahra-human-resource-consultancy/home/",
        "https://www.instagram.com/alzahrahrc/",
        "https://www.facebook.com/profile.php?id=61588720289171",
        "https://www.youtube.com/@ALZAHRAHRC",
        "https://www.tiktok.com/@alzahrahrc",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
      <body
        suppressHydrationWarning
        className={`${sourceSerif.variable} ${sourceSans.variable} font-sans antialiased bg-[#F7F5F0] text-[#1A1D1A] flex flex-col min-h-screen`}
      >
        <StructuredData data={SITEWIDE_ORG_SCHEMA} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-[4px] focus:bg-[#185D33] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
