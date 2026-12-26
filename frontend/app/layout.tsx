import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbarre from "./components/Navbarre";
import Footer from "./components/Footer";
import { LanguageProvider } from "./i18n/LanguageProvider";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://frontend-wheat-two-hh3yzglt50.vercel.app";

const siteTitle = "Développeur web à Douala, Cameroun | Vessah Ndifon";
const siteDescription =
  "Vessah Ndifon, développeur web Full Stack à Douala (Bonabéri). Création de sites web et d'applications avec React, Next.js et ASP.NET Core. Découvrez mes projets.";

// Aide Google à relier le site, la personne et la ville.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vessah Ndifon Ayatoulaye",
  alternateName: ["Vessah Ndifon", "VNAtech"],
  jobTitle: "Développeur web Full Stack",
  url: siteUrl,
  image: `${siteUrl}/photo.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Douala",
    addressCountry: "CM",
  },
  knowsAbout: ["React", "Next.js", "ASP.NET Core", "API REST", "UI Design"],
  sameAs: [
    "https://github.com/vessah14",
    "https://www.linkedin.com/in/ndifon-vessah-379aaa430/",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Vessah Ndifon" },
  description: siteDescription,
  authors: [{ name: "Vessah Ndifon" }],
  creator: "Vessah Ndifon",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "Vessah Ndifon",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
  // Validation Google Search Console : ne pas supprimer.
  verification: { google: "VMrPg5SlaNfLHJTNKfVdojURpp1MgUEG6xxhdKAHzIo" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Navbarre />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
