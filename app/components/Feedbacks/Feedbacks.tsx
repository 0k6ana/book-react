import { supabase } from "@/lib/supabase";
import FeedbackCard from "../FeedbackCard/FeedbackCard";
import styles from "./Feedbacks.module.css";

export default async function Feedbacks() {
  const { data: feedbacks, error } = await supabase
    .from("feedbacks")
    .select("*");

  if (error) {
    return <p>Не вдалося завантажити відгуки.</p>;
  }

  return (
    <div className={styles.feedbacks}>
      {feedbacks?.map((feedback) => (
        <FeedbackCard
          key={feedback.id}
          text={feedback.text}
          date={feedback.date}
          author={feedback.author}
        />
      ))}
    </div>
  );
}