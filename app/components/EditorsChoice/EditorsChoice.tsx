
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./EditorsChoice.module.css";

const books = [
  {
    id: 1,
    title: "“Dom Casmurro”",
    price: "120 грн",
    image: "/books/book1.jpg",
  },
  {
    id: 2,
    title: "“Dom Casmurro”",
    price: "120 грн",
    image: "/books/book1.jpg",
  },
  {
    id: 3,
    title: "“Dom Casmurro”",
    price: "120 грн",
    image: "/books/book1.jpg",
  },
  {
    id: 4,
    title: "“Dom Casmurro”",
    price: "120 грн",
    image: "/books/book1.jpg",
  },
    {
    id: 5,
    title: "“Dom Casmurro”",
    price: "120 грн",
    image: "/books/book1.jpg",
  },
  {
    id: 6,
    title: "“Dom Casmurro”",
    price: "120 грн",
    image: "/books/book1.jpg",
  },
  {
    id: 7,
    title: "“Dom Casmurro”",
    price: "120 грн",
    image: "/books/book1.jpg",
  },
];

export default function EditorsChoice() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Добірка редакції</h2>

        <div className={styles.sliderWrapper}>
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".books-prev",
              nextEl: ".books-next",
            }}
            spaceBetween={24}
            slidesPerView={4}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              576: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 4,
              },
            }}
            className={styles.slider}
          >
            {books.map((book) => (
              <SwiperSlide key={book.id}>
                <div className={styles.card}>
                  <img
                    src={book.image}
                    alt={book.title}
                    className={styles.image}
                  />

                  <h3 className={styles.bookTitle}>{book.title}</h3>

                  <div className={styles.bottom}>
                    <span className={styles.price}>{book.price}</span>

                    <button className={styles.button}>Купити</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
<button
  className={`${styles.navBtn} ${styles.prevBtn} books-prev`}
>
  ←
</button>

<button
  className={`${styles.navBtn} ${styles.nextBtn} books-next`}
>
  →
</button>
        </div>
        <button className={styles.moreBtn}>

          Переглянути більше
          <span className={styles.arrow}>→</span>
        </button>
      </div>
    </section>
  );
}