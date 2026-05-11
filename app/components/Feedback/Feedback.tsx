import FeedbackCard from "../FeedbackCard/FeedbackCard";
import styles from "./Feedback.module.css";

export default function Feedback() {
  return (
    <section className={styles.section}>
      <h2>Відгуки</h2>

      <div className={styles.list}>
        <FeedbackCard
          text="Дуже гарний магазин книг"
          author="Оксана"
        />

        <FeedbackCard
          text="Швидка доставка та великий вибір"
          author="Марія"
        />
      </div>
    </section>
  );
}