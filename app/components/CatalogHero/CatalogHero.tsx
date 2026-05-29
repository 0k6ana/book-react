import styles from "./CatalogHero.module.css";

export default function CatalogHero() {
  return (
    <section className={styles.heroCatalog}>
      <h1 className={styles.title}>
        Знайди книгу, що змінить твій день
      </h1>

      <p className={styles.text}>
        Тисячі історій, ідей та світів — у кілька кліків
      </p>

      <div className={styles.controls}>
        <input
          className={styles.input}
          placeholder="Пошук за назвою або автором"
        />

        <select className={styles.select}>
          <option>Спочатку нові</option>
          <option>Дешевші</option>
          <option>Дорожчі</option>
        </select>
      </div>
    </section>
  );
}