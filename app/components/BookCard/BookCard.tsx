"use client";

import styles from "./BookCard.module.css";
import { useCart } from "@/app/context/CartContext";

type Book = {
  id: number;
  title: string;
  price: number;
  image: string;
};

type BookCardProps = {
  book: Book;
};

export default function BookCard({ book }: BookCardProps) {
  const { addToCart } = useCart();

  return (
    <div className={styles.bookCard}>
      <img
        src={book.image}
        alt={book.title}
        className={styles.bookCardImage}
      />

      <div className={styles.bookCardContent}>
        <h3 className={styles.bookCardTitle}>
          {book.title}
        </h3>

        <div className={styles.bookCardBottom}>
          <span className={styles.bookCardPrice}>
            {book.price} грн
          </span>

          <button
            className={styles.bookCardButton}
            onClick={() =>
              addToCart({
          id: book.id,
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
    </div>
  );
}