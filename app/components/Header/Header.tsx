"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import styles from "./Header.module.css";

import { useCart } from "@/app/context/CartContext";
import MobileModal from "../MobileModal/MobileModal";

import {
  navLinks,
  socials,
} from "@/types/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const { cart } = useCart();

const cartCount = cart.reduce(
  (sum, item) => sum + item.quantity,
  0
);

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
          <Link href="/cart" className={styles.cartBtn}>
          <Image
           src="/icons/basket.svg"
           width={24}
           height={24}
           alt="basket"
  />

  {cartCount > 0 && (
    <span className={styles.cartCount}>
      {cartCount}
    </span>
  )}
</Link>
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