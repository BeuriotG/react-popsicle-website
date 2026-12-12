import Image from "next/image";
import ImgGallery1 from "@/public/gallery/Galerie1.webp";
import ImgGallery2 from "@/public/gallery/Galerie2.webp";
import ImgGallery3 from "@/public/gallery/Galerie3.webp";
import ImgGallery4 from "@/public/gallery/Galerie4.webp";
import ImgGallery5 from "@/public/gallery/Galerie5.webp";
import ImgGallery6 from "@/public/gallery/Galerie6.webp";
import ImgGallery7 from "@/public/gallery/Galerie7.webp";
import GalleryTabs from "../gallery-tabs";
import styles from "../gallery.module.css";
import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata({
  title: "Galerie photos",
  description:
    "Photos des Popsicle Sisters, trio vocal swing et jazz à l'univers rétro : le trio en séance photo et les portraits de Gigi, Betty et Velvet.",
  path: "/gallery/photos",
});

const images = [
  { src: ImgGallery7, col: 1, alt: "Le trio dans un décor d'intérieur" },
  { src: ImgGallery5, col: 2, alt: "Le trio devant un château" },
  { src: ImgGallery4, col: 2, alt: "Le trio devant une citroën d'époque" },
  { src: ImgGallery2, col: 1, alt: "Portait de Velvet" },
  { src: ImgGallery3, col: 1, alt: "Portrait de Betty" },
  {
    src: ImgGallery6,
    col: 1,
    alt: "Le trio pose autour d'un citroën d'époque",
  },
  { src: ImgGallery1, col: 1, alt: "Portait de Gigi" },
];

// Width of each column in the 3-column grid (single column under 900px).
const SIZES = {
  1: "(max-width: 900px) 100vw, 33vw",
  2: "(max-width: 900px) 100vw, 66vw",
};

export default function PhotosPage() {
  return (
    <>
      <h1 className="sr-only">Galerie photos</h1>
      <GalleryTabs active="photos" />
      <article className={styles.gridPhoto}>
        {images.map((img, index) => (
          <div
            key={img.src.src}
            className={img.col === 2 ? styles.col2 : styles.col1}
          >
            <Image
              src={img.src}
              alt={img.alt}
              sizes={img.col === 2 ? SIZES[2] : SIZES[1]}
              // The first row is visible on arrival: load it right away.
              loading={index < 2 ? "eager" : "lazy"}
              fetchPriority={index < 2 ? "high" : "auto"}
              style={{ objectFit: "contain", height: "auto", width: "100%" }}
              quality={80}
              placeholder="blur"
            />
          </div>
        ))}
      </article>
    </>
  );
}
