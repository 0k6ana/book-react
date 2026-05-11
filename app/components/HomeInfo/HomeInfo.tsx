import styles from "./HomeInfo.module.css";

export default function HomeInfo() {
  return (
    <section className={styles.info}>
      <div>
        <h2>12</h2>
        <p>Міст</p>
      </div>

      <div>
        <h2>3000</h2>
        <p>Задоволених людей</p>
      </div>

      <div>
        <h2>16</h2>
        <p>Років</p>
      </div>
    </section>
  );
}