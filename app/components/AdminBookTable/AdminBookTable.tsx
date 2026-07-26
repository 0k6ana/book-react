"use client";

import styles from "./AdminBookTable.module.css";

export type Book = {
  id: string;
  title: string;
  author: string;
  genre: string;
  price: number;
  stock: number;
  image: string;
};

type Props = {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
};

export default function AdminBookTable({
  books,
  onEdit,
  onDelete,
}: Props) {
  if (books.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Книг поки немає.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Фото</th>
            <th>Назва</th>
            <th>Автор</th>
            <th>Жанр</th>
            <th>Ціна</th>
            <th>Кількість</th>
            <th>Дії</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>
                <img
                  src={book.image}
                  alt={book.title}
                  className={styles.image}
                />
              </td>

              <td>{book.title}</td>

              <td>{book.author}</td>

              <td>{book.genre}</td>

              <td>{book.price} ₴</td>

              <td>{book.stock}</td>

              <td>
                <div className={styles.actions}>
                  <button
                    className={styles.editButton}
                    onClick={() => onEdit(book)}
                  >
                    Редагувати
                  </button>

                  <button
                    className={styles.deleteButton}
                    onClick={() => onDelete(book.id)}
                  >
                    Видалити
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}