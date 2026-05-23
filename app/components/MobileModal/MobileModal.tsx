"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import styles from "./MobileModal.module.css";

type Props = {
  isOpen: boolean;
  onClose: () => void;

  links: {
    href: string;
    label: string;
  }[];

  socials: {
    href: string;
    icon: string;
    alt: string;
  }[];
};

export default function MobileModal({
  isOpen,
  onClose,
  links,
  socials,
}: Props) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener(
        "keydown",
        handleEsc
      );
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.menu}>

        <button
          className={styles.closeBtn}
          onClick={onClose}
        >
          ✕
        </button>

        <div className={styles.logo}>
          <Image
            src="/icons/logo.svg"
            width={35}
            height={30}
            alt="logo"
          />

          <h2 className={styles.logo}>
            Читаріум
          </h2>
        </div>

        <nav className={styles.nav}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.socials}>
          {socials.map((social) => (
            <a
              key={social.alt}
              href={social.href}
              target="_blank"
            >
              <Image
                src={social.icon}
                width={20}
                height={20}
                alt={social.alt}
              />
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}