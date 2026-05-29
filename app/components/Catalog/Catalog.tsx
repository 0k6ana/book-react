"use client";

import styles from "./Catalog.module.css";
import { useState } from "react";
import Pagination from "@/app/components/Pagination/Pagination";

const books = [
  {
    id: 1,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
  {
    id: 2,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
  {
    id: 3,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
  {
    id: 4,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 5,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 6,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 7,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 8,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 9,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
  {
    id: 10,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
  {
    id: 11,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
  {
    id: 12,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 16,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 13,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 14,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
    {
    id: 15,
    title: "Dom Casmurro",
    price: 120,
    image: "/books/book1.jpg",
  },
];

export default function BooksGrid() {
  const [itemOffset, setItemOffset] = useState(0);

  const itemsPerPage = 8;

  const endOffset = itemOffset + itemsPerPage;

  const currentBooks = books.slice(itemOffset, endOffset);

  const pageCount = Math.ceil(books.length / itemsPerPage);

  const handlePageClick = (event: { selected: number }) => {
    const newOffset =
      (event.selected * itemsPerPage) % books.length;

    setItemOffset(newOffset);
  };

  return (
    <section className={styles.booksSection}>
      <div className={styles.container}>
        <div className={styles.booksGrid}>
          {currentBooks.map((book) => (
            <div key={book.id} className={styles.card}>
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

                <button className={styles.button}>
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