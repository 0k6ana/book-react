"use client";

import { useState } from "react";
import styles from "./ChanceForm.module.css";

export default function ChanceForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(form);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        name="name"
        placeholder="Ім’я"
        onChange={handleChange}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Телефон"
        onChange={handleChange}
      />

      <input
        type="text"
        name="city"
        placeholder="Місто"
        onChange={handleChange}
      />

      <button type="submit">Надіслати</button>
    </form>
  );
}