"use client"
import Link from "next/link";
import Image from "next/image";

import styles from "./Footer.module.css";

import {
  navLinks,
  genres,
  socials,
} from "@/types/navigation";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.left}>
          <div className={styles.logoBlock}>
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

          <ul className={styles.list}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={styles.title}>
            Часто шукають
          </h3>

          <ul className={styles.list}>
            {genres.map((genre) => (
              <li key={genre}>{genre}</li>
            ))}
          </ul>
        </div>

        <div className={styles.right}>
          <h3 className={styles.title}>
            Контакти
          </h3>

          <ul className={styles.list}>

            <li className={styles.contactItem}>
              <Image
                src="/icons/location.svg"
                width={18}
                height={18}
                alt="location"
              />

            <Link
  href="/about#map"
  onClick={() => {
    setTimeout(() => {
      document.getElementById("map")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 300);
  }}
>
  Всі магазини тут
</Link>
            </li>

            <li className={styles.contactItem}>
              <Image
                src="/icons/phone.svg"
                width={18}
                height={18}
                alt="phone"
              />

              <a href="tel:+380999999999">
                +38 (099) 99 999 99
              </a>
            </li>

            <li className={styles.contactItem}>
              <Image
                src="/icons/mail.svg"
                width={18}
                height={18}
                alt="mail"
              />

              <a href="mailto:literature@liter.com">
                literature@liter.com
              </a>
            </li>

          </ul>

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
    </footer>
  );
}