"use client";

import { useState } from "react";
import styles from "./AboutQuestion.module.css";

const faqData = [
  {
    question: "Як оформити замовлення?",
    answer: "Оберіть книгу, додайте її до кошика та заповніть коротку форму оформлення замовлення.",
  },
  {
    question: "Як оплатити замовлення?",
    answer: "Оплата можлива банківською карткою або при отриманні.",
  },
    {
    question: "Скільки триває доставка?",
    answer: "Доставка займає від 1 до 3 робочих днів.",
  },
    {
    question: "Чи можна повернути товар?",
    answer: "Так, повернення можливе протягом 14 днів.",
  },
    {
    question: "Чи є гарантія на книги?",
    answer: "Так, ми надаємо гарантію на всі книги.",
  },
    {
    question: "Як зв'язатися з підтримкою?",
    answer: "Ви можете зв'язатися з нами через електронну пошту або телефон."},
]
export default function AboutQuestion() {

   const [openIndex, setOpenIndex] = useState<number | null>(0);

   const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
<section className={styles.faqSection}>
  <h2 className={styles.title}>Питання які часто цікавлять</h2>
       <div className={styles.list}>
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`${styles.item} ${
              openIndex === index ? styles.active : ""
            }`}
          >
            <button
              className={styles.question}
              onClick={() => toggleFaq(index)}
            >
              <span>{item.question}</span>

              <span className={styles.icon}>
                {openIndex === index ? "×" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <p className={styles.answer}>{item.answer}</p>
            )}
          </div>
        ))}
      </div>

</section>
  );
}