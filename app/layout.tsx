import type { Metadata } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl + "/"),
  title: { default: `${site.name}: youth empowerment and community development in Mtwapa`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },
  openGraph: { type: "website", locale: "en_KE", url: siteUrl, siteName: site.name, title: site.name, description: site.description, images: [{ url: `${siteUrl}/images/og.jpg`, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: [`${siteUrl}/images/og.jpg`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.name,
  url: siteUrl,
  slogan: site.tagline,
  email: site.email,
  telephone: site.phones[0],
  address: { "@type": "PostalAddress", addressLocality: "Mtwapa", addressRegion: "Kilifi County", addressCountry: "KE" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

export const viewport = { themeColor: "#0369A1" };
