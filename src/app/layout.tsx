import type { Metadata, Viewport } from "next";
import { Amiri, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { EnquiryProvider } from "@/components/enquiry";
import { Footer } from "@/components/footer";
import { FloatingCta } from "@/components/floating-cta";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { fromPrice } from "@/lib/packages";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
// Arabic is only used for decorative lines, so it must not be preloaded ahead of the page text (LCP).
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hajj Packages 2027 from Bangalore | J.S. Tours & Travels",
    template: "%s | J.S. Tours & Travels",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Hajj packages from Bangalore",
    "Hajj 2027 packages",
    "premium Hajj package India",
    "VIP Hajj package Bangalore",
    "Hajj Group Organiser Karnataka",
    "Hajj package price 2027",
    "Fairmont Makkah Hajj package",
    "short Hajj package",
    "Hajj without Aziziya",
    "Hajj tour operator Bangalore",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Hajj Packages 2027 from Bangalore | J.S. Tours & Travels",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
  category: "travel",
};

export const viewport: Viewport = {
  themeColor: "#123d2a",
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "JS Tours & Travels",
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/logo.jpg`,
  image: `${site.url}/images/ai/kaaba-portrait.jpg`,
  telephone: site.phone.e164,
  email: site.emails[0],
  taxID: site.gstin,
  foundingDate: site.foundingDate,
  priceRange: `From ₹${fromPrice.toLocaleString("en-IN")} per person`,
  geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
  hasMap: site.mapLink,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: [{ "@type": "State", name: "Karnataka" }, { "@type": "Country", name: "India" }],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phone.e164,
    contactType: "sales",
    areaServed: "IN",
    availableLanguage: ["English", "Urdu", "Hindi", "Kannada"],
  },
  // TODO: openingHoursSpecification once J.S. Tours confirms office hours;
  // sameAs once the Google Business Profile, Instagram, Facebook and YouTube links are shared.
  knowsAbout: ["Hajj", "Umrah", "Ziyarat", "Hajj Group Organiser"],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  publisher: { "@id": `${site.url}/#organization` },
  inLanguage: "en-IN",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${amiri.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-green-700 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <EnquiryProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingCta />
        </EnquiryProvider>
        <Analytics />
        <JsonLd data={[organizationLd, websiteLd]} />
      </body>
    </html>
  );
}
