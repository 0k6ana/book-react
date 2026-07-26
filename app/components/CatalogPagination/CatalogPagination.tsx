"use client";

import { useState, useContext } from "react";
import Pagination from "@/app/components/Pagination/Pagination";
import styles from "../Catalog/Catalog.module.css";
import { useCart } from "../../context/CartContext";

type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  image: string;
};

type Props = {
  books: Book[];
};

export default function CatalogPagination({ books }: Props) {
  const [itemOffset, setItemOffset] = useState(0);

  const { addToCart } = useCart();
console.log(useCart());

  const itemsPerPage = 8;

  const endOffset = itemOffset + itemsPerPage;

  const currentBooks = books.slice(itemOffset, endOffset);

  const pageCount = Math.ceil(books.length / itemsPerPage);

  const handlePageClick = (event: { selected: number }) => {
    const newOffset =
      (event.selected * itemsPerPage) % books.length;

    setItemOffset(newOffset);
  };
  
  if (books.length === 0) {
  return (
    <section className={styles.booksSection}>
      <div className={styles.container}>
        <h2>📚 Книгу не знайдено</h2>
        <p>Спробуйте змінити пошуковий запит.</p>
      </div>
    </section>
  );
}

  return (
    <section className={styles.booksSection}>
      <div className={styles.container}>
        <div className={styles.booksGrid}>
          {currentBooks.map((book) => (
            <div
              key={book.id}
              className={styles.card}
            >
              <img
                src={book.image}
                alt={book.title}
                className={styles.bookImage}
              />

              <h3 className={styles.bookTitle}>
                {book.title}
              </h3>

              <div className={styles.bottom}>
                <span className={styles.price}>
                  {book.price} грн
                </span>

                <button
                  className={styles.button}
                  onClick={() => addToCart(book)}
                >
                  Купити
                </button>
              </div>
            </div>
          ))}
        </div>

        <Pagination
          pageCount={pageCount}
          onPageChange={handlePageClick}
        />
      </div>
    </section>
  );
}