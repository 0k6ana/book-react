"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Feedback = {
  id: number;
  name: string;
  email: string;
  message: string;
  rating: number;
  created_at: string;
};

export default function FeedbacksPage() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);

  useEffect(() => {
    loadFeedbacks();
  }, []);

  async function loadFeedbacks() {
    const { data, error } = await supabase
      .from("feedbacks")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setFeedbacks(data ?? []);
  }

  async function deleteFeedback(id: number) {
    const { error } = await supabase
      .from("feedbacks")
      .delete()
      .eq("id", id);

    if (!error) {
      loadFeedbacks();
    }
  }

  return (
    <>
      <h1>Відгуки</h1>

      <table>
        <thead>
          <tr>
            <th>Ім'я</th>
            <th>Email</th>
            <th>Оцінка</th>
            <th>Повідомлення</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {feedbacks.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.rating}</td>
              <td>{item.message}</td>

              <td>
                <button onClick={() => deleteFeedback(item.id)}>
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}