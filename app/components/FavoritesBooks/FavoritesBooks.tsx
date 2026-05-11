import BookCard from "../BookCard/BookCard";
import { books } from "../../data/books";
import styles from "./FavoritesBooks.module.css";

export default function FavoritesBooks() {
  return (
    <section className={styles.section}>
      <h2>Добірка редакції</h2>

      <div className={styles.list}>
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}