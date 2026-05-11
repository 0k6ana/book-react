import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <h3>Читаріум</h3>
      </div>

      <div>
        <a href="#">Каталог</a>
        <a href="#">Про нас</a>
      </div>

      <div>
        <p>+380991111111</p>
        <p>book@gmail.com</p>
      </div>
    </footer>
  );
}