
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./Feedback.module.css";
import FeedbackCard from "../FeedbackCard/FeedbackCard";

const feedbacks = [
  {
    text: `Замовляла тут уже кілька разів — усе на найвищому рівні! Книги 
приходять швидко, запаковані з любов’ю, ще й із закладкою всередині 
❤️ Дуже приємно, що підтримують українських авторів. Тепер купую
 тільки тут!`,
    date: "20.09.2025",
    author: "Степаненко О.Ю.",
  },
  {
    text: `Чудовий сервіс та швидка доставка.`,
    date: "18.09.2025",
    author: "Коваленко А.М.",
  },
  {
    text: `Великий вибір книг і дуже приємні ціни.`,
    date: "15.09.2025",
    author: "Мельник І.В.",
  },
];

export default function HomeFeedback() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Відгуки клієнтів</h2>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".feedback-prev",
            nextEl: ".feedback-next",
          }}
          spaceBetween={24}
          slidesPerView={2}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            1024: {
              slidesPerView: 2,
            },
          }}
        >
          {feedbacks.map((item, index) => (
            <SwiperSlide key={index}>
              <FeedbackCard
                text={item.text}
                date={item.date}
                author={item.author}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <button className={`${styles.navBtn} feedback-prev`}>
          ←
        </button>

        <button
          className={`${styles.navBtn} ${styles.nextBtn} feedback-next`}
        >
          →
        </button>
       
       <Link href="/feedbacks" className={styles.moreBtn}>
          Перейти до усіх відгуків →
        </Link>
      </div>
    </section>
  );
}