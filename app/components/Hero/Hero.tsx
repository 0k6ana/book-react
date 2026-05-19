import styles from "./Hero.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
      <h1 className={styles.title}>Знайди книгу, що змінить твій день.
        <br /> А може, і життя.</h1>
      <p className={styles.description}>Тисячі історій, ідей та світів — у кілька кліків від тебе. Новинки, бестселери, українські видання та рідкісні екземпляри — усе в одному місці.</p>

      <Link href="/catalog" className={styles.btn}>
      Перейти в каталог
          <Image
         src="/icons/arrow.svg"
         width={28}
         height={28}
         alt="arrow"
        />
        </Link>

      </div>
    </section>
  );
}