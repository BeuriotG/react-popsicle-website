"use client";
import Link from "next/link";
import styles from "./navbar.module.css";
import { GiHamburgerMenu } from "react-icons/gi";
import logo from "@/public/logo/Black and White Minimalist Professional Initial Logo 3.png";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mouseOver, setMouseOver] = useState(false);
  // One <h1> per page: the brand is the heading only on the home page.
  const Brand = usePathname() === "/" ? "h1" : "p";

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const checkSize = () => {
      setIsMobile(window.innerWidth <= 900);
    };

    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const openMenu = () => setIsOpen(!isOpen);

  return (
    <header className={styles.navbar}>
      <div>{/* inner spacing */}</div>
      <Image
        alt="logo"
        src={logo}
        width={180}
        height={180}
        className="absolute"
      ></Image>

      <Brand className={styles.h1}>
        POPSICLE <span className="font-cinzel">SISTERS</span>
      </Brand>
      <nav
        aria-label="Navigation principale"
        className={isOpen ? styles.navbar_links_mobile : styles.navbar_links}
      >
        <Link className="font-cinzel underline" href={`/`}>
          ACCUEIL
        </Link>
        <Link className="font-cinzel underline" href={`/prestations`}>
          PRESTATIONS
        </Link>
        {isMobile && (
          <Link className="font-cinzel underline" href={`/gallery/photos`}>
            GALERIE
          </Link>
        )}
        {!isMobile && (
          <div
            className={
              isOpen ? styles.navbar_links_mobile : styles.navbar_links
            }
            onMouseEnter={() => setMouseOver(true)}
            onMouseLeave={() => setMouseOver(false)}
          >
            <Link
              className="font-cinzel underline"
              href={`/gallery/photos`}
            >
              GALERIE
            </Link>
            {mouseOver && (
              <div className={styles.dropdown}>
                <Link href={`/gallery/photos`}>Photos</Link>
                <Link href={`/gallery/videos`}>Vidéos</Link>
              </div>
            )}
          </div>
        )}
        <Link className="font-cinzel underline" href={`/contact`}>
          CONTACT
        </Link>
      </nav>
      {isMobile && (
        <button onClick={openMenu} className={styles.menu}>
          <GiHamburgerMenu />
        </button>
      )}
    </header>
  );
}
