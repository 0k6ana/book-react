"use client";

import styles from "./Settings.module.css";

export default function SettingsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Налаштування</h1>

      <form className={styles.form}>
        <div className={styles.row}>
          <div className={styles.group}>
            <label>Назва магазину</label>
            <input type="text" />
          </div>

          <div className={styles.group}>
            <label>Телефон</label>
            <input type="text" />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.group}>
            <label>Email</label>
            <input type="email" />
          </div>

          <div className={styles.group}>
            <label>Адреса</label>
            <input type="text" />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.group}>
            <label>Facebook</label>
            <input type="text" />
          </div>

          <div className={styles.group}>
            <label>Instagram</label>
            <input type="text" />
          </div>
                 <div className={styles.group}>
            <label>Telegram</label>
            <input type="text" />
          </div>
        </div>
        

        <div className={styles.actions}>
          <button className={styles.button} type="submit">
            Зберегти
          </button>
        </div>
      </form>
    </div>
  );
}