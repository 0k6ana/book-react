import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>Читаріум</div>

      <nav className={styles.nav}>
        <a href="#">Головна</a>
        <a href="#">Каталог</a>
        <a href="#">Про нас</a>
      </nav>

      <button className={styles.cart}>Кошик</button>
    </header>
  );
}