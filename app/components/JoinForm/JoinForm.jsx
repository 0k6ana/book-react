"use client";

import styles from "./JoinForm.module.css";

export default function JoinForm() {
  return (
    <div className={styles.formWrapper}>
      <form className={styles.form}>
        <div className={styles.grid}>
          <div className={styles.inputGroup}>
            <label htmlFor="name" className={styles.label}>
              Ім’я та прізвище
            </label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Введіть ім’я та прізвище"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="phone" className={styles.label}>
              Номер телефону
            </label>

            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Введіть ваш номер телефону"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="city" className={styles.label}>
              Місто
            </label>

            <select
              id="city"
              name="city"
              className={styles.input}
              required
            >
              <option value="">Оберіть ваше місто</option>
              <option value="Київ">Київ</option>
              <option value="Львів">Львів</option>
              <option value="Одеса">Одеса</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="shop" className={styles.label}>
              Магазин
            </label>

            <select
              id="shop"
              name="shop"
              className={styles.input}
              required
            >
              <option value="">Оберіть магазин</option>
              <option value="Книгарня 1">Книгарня 1</option>
              <option value="Книгарня 2">Книгарня 2</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="title" className={styles.label}>
              Назва
            </label>

            <input
              type="text"
              id="title"
              name="title"
              placeholder="Введіть назву книги"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="author" className={styles.label}>
              Автор
            </label>

            <input
              type="text"
              id="author"
              name="author"
              placeholder="Введіть автора книги"
              className={styles.input}
              required
            />
          </div>
        </div>

        <button type="submit" className={styles.button}>
          Надіслати заявку
        </button>
      </form>
    </div>
  );
}