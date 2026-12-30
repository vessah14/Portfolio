import type { Metadata } from "next";
import Script from "next/script";
import { GOOGLE_ADS_ID } from "@/lib/googleAds";
import { CreationSiteContent } from "./CreationSiteContent";

const title = "Création de site web à Douala et Yaoundé | VNAtech";
const description =
  "VNAtech crée le site web de votre entreprise à Douala et Yaoundé : site vitrine, application web et design. Demandez votre devis gratuit sur WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/creation-site-web" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/creation-site-web",
    title,
    description,
    siteName: "VNAtech",
  },
  twitter: { card: "summary", title, description },
};

export default function CreationSitePage() {
  return (
    <>
      {GOOGLE_ADS_ID && (
        <>
          <Script id="google-ads">
            {`window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
window.gtag("js", new Date());
window.gtag("config", ${JSON.stringify(GOOGLE_ADS_ID)});`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_ADS_ID)}`}
          />
        </>
      )}
      <CreationSiteContent />
    </>
  );
}
