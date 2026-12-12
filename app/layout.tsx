import type { Metadata } from "next";
import { Quattrocento, Cinzel_Decorative } from "next/font/google";
import "./globals.css";
import NavBar from "./components/navbar/navbar";
import ImgAccueil from "@/public/home/trio_accueil.webp";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SOCIAL_LINKS,
  rootOpenGraph,
} from "./seo";

const quattrocento = Quattrocento({
  variable: "--font-quattrocento",
  subsets: ["latin"],
  weight: ["400"],
});

const cinzelDecorative = Cinzel_Decorative({
  variable: "--font-cinzel-decorative",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: rootOpenGraph,
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/favicon.ico",
  },
};

// Structured data for search engines (schema.org). No email here, on purpose.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  genre: ["Swing", "Jazz"],
  image: new URL(ImgAccueil.src, SITE_URL).href,
  sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.youtube],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Concerts et animations musicales",
        description:
          "Concerts, petits sets musicaux et happenings pour festivals, mariages, séminaires et célébrations, sur bande-son ou accompagnés de musiciens.",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Répertoire de Noël",
        description:
          "Un répertoire de Noël pour célébrer les fêtes de fin d'année en chanson.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${quattrocento.variable} ${cinzelDecorative.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  );
}
