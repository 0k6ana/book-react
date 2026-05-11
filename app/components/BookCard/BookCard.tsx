import { Book } from "@/types/book";
import styles from "./BookCard.module.css";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className={styles.card}>
      <img src={book.image} alt={book.title} />

      <h3>{book.title}</h3>

      <p>{book.author}</p>

      <span>{book.price} грн</span>

      <button>Купити</button>
    </div>
  );
}