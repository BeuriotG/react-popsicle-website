"use client";
import Link from "next/link";
import styles from "./navbar.module.css";
import { LuMenu, LuX } from "react-icons/lu";
import logo from "@/public/logo/logo.png";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Desktop vs mobile is handled in CSS only (breakpoint 900px in navbar.module.css).
// On mobile the links become a full-width panel under the bar (disclosure pattern:
// a button that shows/hides the navigation, no focus trap needed).
export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // The navbar lives in the root layout and is never re-mounted:
  // close the mobile menu whenever the page changes (links, back/forward).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // Escape closes the menu and gives the focus back to its button.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // One <h1> per page: the brand is the heading only on the home page.
  const Brand = pathname === "/" ? "h1" : "p";
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      {/* Dims the page behind the open mobile menu; a tap on it closes the menu. */}
      {isOpen && (
        <div
          className={styles.backdrop}
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}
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
        {/* Before the <nav> so that Tab goes from the button into the open menu. */}
        <button
          ref={menuButton}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={styles.menu}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          aria-controls="navigation-principale"
        >
          {isOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
        <nav
          id="navigation-principale"
          aria-label="Navigation principale"
          className={`${styles.navbar_links} ${isOpen ? styles.open : ""}`}
          // Also close the menu when the link points to the current page.
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setIsOpen(false);
          }}
        >
          <Link
            className="font-cinzel underline"
            href="/"
            aria-current={current("/")}
          >
            ACCUEIL
          </Link>
          <Link
            className="font-cinzel underline"
            href="/prestations"
            aria-current={current("/prestations")}
          >
            PRESTATIONS
          </Link>
          {/* Desktop: dropdown on hover and keyboard focus. Mobile: sub-links listed under GALERIE. */}
          <div className={styles.gallery}>
            <Link className="font-cinzel underline" href="/gallery/photos">
              GALERIE
            </Link>
            <div className={styles.dropdown}>
              <Link
                href="/gallery/photos"
                aria-current={current("/gallery/photos")}
              >
                Photos
              </Link>
              <Link
                href="/gallery/videos"
                aria-current={current("/gallery/videos")}
              >
                Vidéos
              </Link>
            </div>
          </div>
          <Link
            className="font-cinzel underline"
            href="/contact"
            aria-current={current("/contact")}
          >
            CONTACT
          </Link>
        </nav>
      </header>
    </>
  );
}
