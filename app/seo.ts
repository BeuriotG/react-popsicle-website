import type { Metadata } from "next";

export const SITE_URL = "https://www.popsiclesisters.com";
export const SITE_NAME = "Popsicle Sisters";
export const SITE_TITLE = "Popsicle Sisters – Trio vocal swing & jazz";
export const SITE_DESCRIPTION =
  "Trio vocal swing et jazz : chansons d'après-guerre, standards de jazz et tubes pop revisités en swing, pour vos concerts, mariages et événements.";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/popsicle_sisters/",
  youtube: "https://www.youtube.com/@PopsicleSisters",
};

// Every public page, used by app/sitemap.ts.
export const PAGES = [
  "/",
  "/prestations",
  "/gallery/photos",
  "/gallery/videos",
  "/contact",
];

const sharedOpenGraph = {
  type: "website" as const,
  siteName: SITE_NAME,
  locale: "fr_FR",
  images: [
    {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Les Popsicle Sisters posent autour d'une Citroën d'époque",
    },
  ],
};

export const rootOpenGraph = {
  ...sharedOpenGraph,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  url: "/",
};

// A page that sets `openGraph` replaces the layout's whole object (image
// included), so each page rebuilds it from the shared fields.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
    },
  };
}
