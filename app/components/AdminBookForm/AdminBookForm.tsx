"use client";

import { useState } from "react";
import styles from "./AdminBookForm.module.css";
import type { Book } from "../AdminBookTable/AdminBookTable";

type Props = {
  onSubmit: (book: Book) => void;
};

export default function AdminBookForm({ onSubmit }: Props) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    price: 0,
    stock: 0,
    image: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "price" || name === "stock"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      id: crypto.randomUUID(),
      title: form.title,
      author: form.author,
      genre: form.genre,
      price: form.price,
      stock: form.stock,
      image: form.image,
    });

    setForm({
      title: "",
      author: "",
      genre: "",
      price: 0,
      stock: 0,
      image: "",
      description: "",
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.group}>
        <label>Назва книги</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
        />
      </div>

      <div className={styles.group}>
        <label>Автор</label>
        <input
          name="author"
          value={form.author}
          onChange={handleChange}
        />
      </div>

      <div className={styles.group}>
        <label>Жанр</label>
        <input
          name="genre"
          value={form.genre}
          onChange={handleChange}
        />
      </div>

      <div className={styles.group}>
        <label>Ціна</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
        />
      </div>

      <div className={styles.group}>
        <label>Кількість</label>
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
        />
      </div>

      <div className={styles.group}>
        <label>URL зображення</label>
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
        />
      </div>

      <div className={styles.group}>
        <label>Опис</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <button className={styles.button} type="submit">
        Зберегти книгу
      </button>
    </form>
  );
}