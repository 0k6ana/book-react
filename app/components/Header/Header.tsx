"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import styles from "./Header.module.css";

import MobileModal from "../MobileModal/MobileModal";

import {
  navLinks,
  socials,
} from "@/types/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        <div className={styles.logoBlock}>
          <Image
            src="/icons/logo.svg"
            width={28}
            height={28}
            alt="logo"
          />

          <h2 className={styles.logo}>Читаріум</h2>
        </div>

        <nav className={styles.nav}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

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

      <MobileModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        links={navLinks}
        socials={socials}
      />
    </header>
  );
}