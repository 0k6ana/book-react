
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useCart } from "@/app/context/CartContext";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./EditorsChoiceClient.module.css";
import Link from "next/link";

type Book = {
  id: string | number;
  title: string;
  price: number;
  image: string;
};

type Props = {
  books: Book[];
};

export default function EditorsChoiceClient({books}: Props) {

   const { addToCart } = useCart();
  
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

                    <button
                   className={styles.button}
                   onClick={() =>
                    addToCart({
                   id: Number(book.id),
                   title: book.title,
               price: book.price,
               image: book.image,
    })
  }
>
  Купити
</button>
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
<Link href="/catalog" className={styles.moreBtn}>
  Переглянути більше <span className={styles.arrow}>→</span>
</Link>
      </div>
    </section>
  );
}