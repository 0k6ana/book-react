import styles from "./FeedbackCard.module.css";

type FeedbackCardProps = {
  text: string;
  date: string;
  author: string;
};

export default function FeedbackCard({
  text,
  date,
  author,
}: FeedbackCardProps) {
  return (
    <div className={styles.card}>
      <p className={styles.text}>
        “{text}”
      </p>

      <div className={styles.bottom}>
        <span className={styles.date}>{date}</span>

        <span className={styles.author}>
          {author}
        </span>
      </div>
    </div>
  );
}