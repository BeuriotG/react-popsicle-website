import Image from "next/image";
import ImgContact from "@/public/contact/Contact.webp";
import Button from "@/app/components/clipboard/clipboard";
import { LuInstagram } from "react-icons/lu";
import { LuYoutube } from "react-icons/lu";
import styles from "./contact.module.css";
import { pageMetadata, SOCIAL_LINKS } from "@/app/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contactez les Popsicle Sisters pour un devis de prestation sur mesure, et suivez le trio vocal swing et jazz sur Instagram et YouTube.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <article className={styles.contactPage}>
      <h1 className="sr-only">Contacter les Popsicle Sisters</h1>
      <Image
        src={ImgContact}
        sizes="(max-width: 480px) 100vw, 450px"
        loading="eager"
        fetchPriority="high"
        alt="Betty tient un téléphone"
        placeholder="blur"
        quality={80}
      />

      <div className={styles.contactContainer}>
        <h2 className="cinzelDecorative">NOS RÉSEAUX SOCIAUX</h2>
        <br />
        <br />
        <a
          className={styles.list}
          href={SOCIAL_LINKS.instagram}
          rel="noreferrer"
          target="_blank"
        >
          <LuInstagram style={{ height: "1.4em", width: "1.4em" }} />
          Instagram
        </a>
        <a
          className={styles.list}
          href={SOCIAL_LINKS.youtube}
          rel="noreferrer"
          target="_blank"
        >
          <LuYoutube style={{ height: "1.4em", width: "1.4em" }} />
          Youtube
        </a>
        <br />
        <br />
        <h2 className="cinzelDecorative">NOS HONORAIRES</h2>
        <p>Contactez-nous pour établir un devis de prestation sur mesure.</p>
        <Button />
      </div>
    </article>
  );
}
