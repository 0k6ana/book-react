"use client";

import styles from "./AdminFeedbackTable.module.css";

export type Feedback = {
  id: string;
  name: string;
  email: string;
  rating: number;
  message: string;
  created_at: string;
};

type Props = {
  feedbacks: Feedback[];
  onDelete: (id: string) => void;
};

export default function AdminFeedbackTable({
  feedbacks,
  onDelete,
}: Props) {
  if (feedbacks.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Відгуків поки немає.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ім'я</th>
            <th>Email</th>
            <th>Оцінка</th>
            <th>Відгук</th>
            <th>Дата</th>
            <th>Дії</th>
          </tr>
        </thead>

        <tbody>
          {feedbacks.map((feedback) => (
            <tr key={feedback.id}>
              <td>{feedback.name}</td>

              <td>{feedback.email}</td>

              <td>{feedback.rating}</td>

              <td>{feedback.message}</td>

              <td>
                {new Date(feedback.created_at).toLocaleDateString("uk-UA")}
              </td>

              <td>
                <button
                  className={styles.deleteButton}
                  onClick={() => onDelete(feedback.id)}
                >
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}