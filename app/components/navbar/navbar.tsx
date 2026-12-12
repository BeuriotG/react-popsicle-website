"use client";
import Link from "next/link";
import styles from "./navbar.module.css";
import { GiHamburgerMenu } from "react-icons/gi";
import logo from "@/public/logo/logo.png";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

// Desktop vs mobile is handled in CSS only (breakpoint 900px in navbar.module.css).
export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // The navbar lives in the root layout and is never re-mounted:
  // close the mobile menu whenever the page changes (links, back/forward).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // One <h1> per page: the brand is the heading only on the home page.
  const Brand = pathname === "/" ? "h1" : "p";

  return (
    <header className={styles.navbar}>
      <div>{/* inner spacing */}</div>
      <Link href="/" className="absolute">
        <Image
          alt="Logo des Popsicle Sisters"
          src={logo}
          width={180}
          height={180}
        />
      </Link>

      <Brand className={styles.h1}>
        <Link href="/">
          POPSICLE <span className="font-cinzel">SISTERS</span>
        </Link>
      </Brand>
      <nav
        id="navigation-principale"
        aria-label="Navigation principale"
        className={`${styles.navbar_links} ${isOpen ? styles.open : ""}`}
        // Also close the menu when the link points to the current page.
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setIsOpen(false);
        }}
      >
        <Link className="font-cinzel underline" href="/">
          ACCUEIL
        </Link>
        <Link className="font-cinzel underline" href="/prestations">
          PRESTATIONS
        </Link>
        {/* The dropdown opens on hover and on keyboard focus (CSS), desktop only. */}
        <div className={styles.gallery}>
          <Link className="font-cinzel underline" href="/gallery/photos">
            GALERIE
          </Link>
          <div className={styles.dropdown}>
            <Link href="/gallery/photos">Photos</Link>
            <Link href="/gallery/videos">Vidéos</Link>
          </div>
        </div>
        <Link className="font-cinzel underline" href="/contact">
          CONTACT
        </Link>
      </nav>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={styles.menu}
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={isOpen}
        aria-controls="navigation-principale"
      >
        <GiHamburgerMenu />
      </button>
    </header>
  );
}
