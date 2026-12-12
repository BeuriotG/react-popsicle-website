"use client";
import { useState } from "react";
import { LuClipboard } from "react-icons/lu";
import { LuClipboardCheck } from "react-icons/lu";
import styles from "./clipboard.module.css";

const EMAIL = "popsiclesisterstrio@gmail.com";

const MESSAGES = {
  idle: "Copiez l'email en cliquant sur le bouton ci-dessous",
  copied: "Email copié dans le presse-papier",
  // The clipboard can be refused (permissions, old browser): say so.
  error: "Copie impossible : utilisez le lien ci-dessous",
};

export default function Button() {
  const [status, setStatus] = useState<keyof typeof MESSAGES>("idle");

  const copyToClipBoard = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <>
      <p aria-live="polite">{MESSAGES[status]}</p>
      <button type="button" className={styles.button} onClick={copyToClipBoard}>
        {status === "copied" ? (
          <LuClipboardCheck />
        ) : (
          <LuClipboard style={{ height: "1.4em", width: "1.4em" }} />
        )}
        {EMAIL}
      </button>
      <a className="underline" href={`mailto:${EMAIL}`}>
        Ou écrivez-nous directement
      </a>
    </>
  );
}
