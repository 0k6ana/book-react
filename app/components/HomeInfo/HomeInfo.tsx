import styles from "../HomeInfo/HomeInfo.module.css";

const stats = [
  { number: "121", text: "Магазин" },
  { number: "12", text: "Міст" },
  { number: "3000", text: "Замовлень щодня" },
  { number: "16", text: "Років" },
];

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {stats.map((item, index) => (
          <div key={index} className={styles.item}>
            <h2 className={styles.number}>{item.number}</h2>
            <p className={styles.text}>{item.text}</p>

            {index !== stats.length - 1 && (
              <span className={styles.divider}></span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}