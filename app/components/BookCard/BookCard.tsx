'use client';

import styles from './BookCard.module.css';

type Book = {
  id: number;
  title: string;
  price: string;
  image: string;
};

type BookCardProps = {
  book: Book;
  onBuy: (book: Book) => void;
};

export default function BookCard({
  book,
  onBuy,
}: BookCardProps) {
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
            {book.price}
          </span>

          <button
            className={styles.bookCardButton}
            onClick={() => onBuy(book)}
          >
            Купити
          </button>
        </div>
      </div>
    </div>
  );
}

