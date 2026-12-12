import Link from "next/link";
import styles from "./gallery.module.css";

const TABS = [
  { id: "photos", label: "PHOTOS", href: "/gallery/photos" },
  { id: "videos", label: "VIDÉOS", href: "/gallery/videos" },
] as const;

export default function GalleryTabs({
  active,
}: {
  active: (typeof TABS)[number]["id"];
}) {
  return (
    <nav className={styles.internalNavBar} aria-label="Galerie">
      {TABS.map((tab) => (
        <Link
          key={tab.id}
          href={tab.href}
          className={`cinzelDecorative ${tab.id === active ? styles.activeTab : ""}`}
          aria-current={tab.id === active ? "page" : undefined}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
