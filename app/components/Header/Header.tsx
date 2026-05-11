"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css"


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        {}
        <div className={styles.logoBlock}>
          <Image
            src="/icons/logo.svg"
            width={28}
            height={28}
            alt="logo"
          />

          <h2 className={styles.logo}>Читаріум</h2>
        </div>

         {}
        <div className={styles.searchBlock}>
          <input
            type="text"
            placeholder="Пошук книг..."
            className={styles.input}
          />
        </div>

        {}
        <nav className={styles.nav}>
          <Link href="/">Головна</Link>
          <Link href="/catalog">Каталог товарів</Link>
          <Link href="/contacts">Про нас</Link>
        </nav>

        {/* RIGHT */}
        <div className={styles.actions}>
          <button className={styles.cartBtn}>
            <Image
              src="/icons/basket.svg"
              width={24}
              height={24}
              alt="basket"
            />
          </button>

          <span className={styles.divider}>|</span>

          <button
            className={styles.burger}
            onClick={() => setIsOpen(true)}
          >
            <Image
              src="/icons/burger.svg"
              width={24}
              height={24}
              alt="burger"
            />
          </button>
        </div>
      </div>

      {/* mob menu */}
      {isOpen && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <button
              className={styles.closeBtn}
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            <nav className={styles.mobileNav}>
              <Link href="/">Головна</Link>
              <Link href="/catalog">Каталог товарів</Link>
              <Link href="/about">Про нас</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
