"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./AboutNews.module.css";
import AboutNewsCard from "../AboutNewsCard/AboutNewsCard";

const news = [
  {
    text: `Відкриття нового магазину на вулиці Велика Васильківська вже цієї суботи. Ви зможете побачити неймовірнц виставку найновіших книг`,
    date: "20.09.2025",
    author: "Адміністрація",
  },
  {
    text: `Відкриття нового магазину на вулиці Велика Васильківська вже цієї суботи. Ви зможете побачити неймовірнц виставку найновіших книгий сервіс та швидка доставка.`,
    date: "18.09.2025",
    author: "Адміністрація",
  },
  {
    text: `Відкриття нового магазину на вулиці Велика Васильківська вже цієї суботи. Ви зможете побачити неймовірнц виставку найновіших книг`,
    date: "15.09.2025",
    author: "Адміністрація",
  },
];

export default function AboutNews() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Відгуки клієнтів</h2>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".news-prev",
            nextEl: ".news-next",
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
          {news.map((item, index) => (
            <SwiperSlide key={index}>
              <AboutNewsCard
                text={item.text}
                date={item.date}
                author={item.author}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <button className={`${styles.navBtn} news-prev`}>
          ←
        </button>

        <button
          className={`${styles.navBtn} ${styles.nextBtn} news-next`}
        >
          →
        </button>
       
       <Link href="/feedbacks" className={styles.moreBtn}>
          Переглянути більше →
        </Link>
      </div>
    </section>
  );
}