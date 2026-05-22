"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./MobileModal.module.css";
import Image from "next/image";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileModal({ isOpen, onClose }: Props) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.menu}>
        <button className={styles.closeBtn} onClick={onClose}>
          ✕
        </button>

        <div className={styles.logo}>
            <Image
              src="/icons/logo.svg"
              width={35}
              height={30}
              alt="logo"
            />
            <h2 className={styles.logo}>Читаріум</h2>
        </div>

        <nav className={styles.nav}>
          <Link href="/" onClick={onClose}>
            Головна
          </Link>

          <Link href="/catalog" onClick={onClose}>
            Каталог товарів
          </Link>

          <Link href="/about" onClick={onClose}>
            Про нас
          </Link>
        </nav>
        <div className={styles.socials}>
            <a href="https://instagram.com" target="_blank">
              <Image
                src="/icons/inst.svg"
                width={20}
                height={20}
                alt="instagram"
              />
            </a>

            <a href="https://t.me" target="_blank">
              <Image
                src="/icons/tg.svg"
                width={20}
                height={20}
                alt="telegram"
              />
            </a>

            <a href="https://facebook.com" target="_blank">
              <Image
                src="/icons/fb.svg"
                width={20}
                height={20}
                alt="facebook"
              />
            </a>
        </div>
      </div>
    </div>
  );
}