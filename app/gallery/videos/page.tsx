import GalleryTabs from "../gallery-tabs";
import styles from "../gallery.module.css";
import { pageMetadata } from "@/app/seo";

export const metadata = pageMetadata({
  title: "Galerie vidéos",
  description:
    "Vidéos des Popsicle Sisters : le teaser 2025 et les coulisses du trio vocal swing et jazz.",
  path: "/gallery/videos",
});

export default function VideosPage() {
  return (
    <>
      <h1 className="sr-only">Galerie vidéos</h1>
      <GalleryTabs active="videos" />
      <article className={styles.gridVideo}>
        <iframe
          className={styles.video}
          src="https://www.youtube-nocookie.com/embed/8MeUDONDnE4"
          title="Les Popsicle Sisters - Teaser 2025"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
        <iframe
          className={styles.video}
          src="https://www.youtube-nocookie.com/embed/osNPR_eocTE"
          title="Backstage - Présentation des Popsicle sister, un trio vocal swing/jazz"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </article>
    </>
  );
}
