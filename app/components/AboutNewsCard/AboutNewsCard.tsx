import styles from "./AboutNewsCard.module.css";

type AboutNewsCardProps = {
  text: string;
  date: string;
  author: string;
};

export default function AboutNewsCard({
  text,
  date,
  author,
}: AboutNewsCardProps) {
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