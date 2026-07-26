"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";

import styles from "../AboutNews/AboutNews.module.css";
import AboutNewsCard from "../AboutNewsCard/AboutNewsCard";

type NewsItem = {
  id: number;
  text: string;
  author: string;
  created_at: string;
};

type Props = {
  news: NewsItem[];
};

export default function AboutNewsClient({ news }: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Новини</h2>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".news-prev",
            nextEl: ".news-next",
          }}
          spaceBetween={24}
          slidesPerView={2}
        >
          {news.map((item) => (
            <SwiperSlide key={item.id}>
              <AboutNewsCard
                text={item.text}
                author={item.author}
                date={new Date(item.created_at).toLocaleDateString(
                  "uk-UA"
                )}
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

        <Link href="/news" className={styles.moreBtn}>
          Переглянути більше →
        </Link>
      </div>
    </section>
  );
}