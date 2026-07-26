"use client";
import styles from "./CatalogHero.module.css";

type Props = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
};

export default function CatalogHero({  search,
  setSearch,}:Props){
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
     value={search}
    onChange={(e) => setSearch(e.target.value)}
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