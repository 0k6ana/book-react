import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {}
        <div className={styles.left}>
          <div className={styles.logoBlock}>
            <Image
              src="/icons/logo.svg"
              width={35}
              height={30}
              alt="logo"
            />
            <h2 className={styles.logo}>Читаріум</h2>
          </div>

          <ul className={styles.list}>
            <li><Link href="/">Головна</Link></li>
            <li><Link href="/catalog">Каталог товарів</Link></li>
            <li><Link href="/about">Про нас</Link></li>
          </ul>
        </div>

        {}
        <div>
          <h3 className={styles.title}>Часто шукають</h3>

          <ul className={styles.list}>
            <li>Романи</li>
            <li>Бестселери</li>
            <li>Фентезі</li>
            <li>Книги англійською</li>
          </ul>
        </div>

        {}
        <div className={styles.right}>
          <h3 className={styles.title}>Контакти</h3>

          <ul className={styles.list}>
            <li className={styles.contactItem}>
              <Image
                src="/icons/location.svg"
                width={18}
                height={18}
                alt="location"
              />
              <span>Всі магазини тут</span>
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
    </footer>
  );
}