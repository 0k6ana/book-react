import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1>Знайди книгу, що змінить твій день</h1>
      <p>Тисячі історій, ідей та світів в одному місці</p>

      <button>Переглянути каталог</button>
    </section>
  );
}