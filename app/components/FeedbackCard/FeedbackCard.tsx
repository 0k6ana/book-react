import styles from "./FeedbackCard.module.css";

interface FeedbackCardProps {
  text: string;
  author: string;
}

export default function FeedbackCard({
  text,
  author,
}: FeedbackCardProps) {
  return (
    <div className={styles.card}>
      <p>{text}</p>
      <span>{author}</span>
    </div>
  );
}