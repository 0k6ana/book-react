"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import styles from "./JoinForm.module.css";

const validationSchema = Yup.object().shape({
  name: Yup.string()
  .min(2, "Ім’я та прізвище повинні містити щонайменше 2 символи")
  .required("Це поле обов'язкове"),
  phone: Yup.string()
  .matches(
      /^[+]?[0-9\s()-]+$/,
      "Некоректний номер телефону"
  )
  .required("Це поле обов'язкове"),

  city: Yup.string().required("Оберіть місто"),
  shop: Yup.string().required("Оберіть магазин"),
  title: Yup.string().required("Введіть назву книги"),
  author: Yup.string().required("Введіть автора книги")
});

export default function JoinForm() {
  return (
    <div className={styles.formWrapper}>
      <Formik
        initialValues={{
          name: "",
          phone: "",
          city: "",
          shop: "",
          title: "",
          author: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          console.log(values);

          resetForm();
        }}
      >
        {() => (
          <Form className={styles.form}>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>
                  Ім’я та прізвище
                </label>

                <Field
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Введіть ім’я та прізвище"
                  className={styles.input}
                />

                <ErrorMessage
                  name="name"
                  component="p"
                  className={styles.error}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="phone" className={styles.label}>
                  Номер телефону
                </label>

                <Field
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Введіть ваш номер телефону"
                  className={styles.input}
                />

                <ErrorMessage
                  name="phone"
                  component="p"
                  className={styles.error}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="city" className={styles.label}>
                  Місто
                </label>

                <Field
                  as="select"
                  id="city"
                  name="city"
                  className={styles.input}
                >
                  <option value="">Оберіть ваше місто</option>
                  <option value="Київ">Київ</option>
                  <option value="Львів">Львів</option>
                  <option value="Одеса">Одеса</option>
                </Field>

                <ErrorMessage
                  name="city"
                  component="p"
                  className={styles.error}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="shop" className={styles.label}>
                  Магазин
                </label>

                <Field
                  as="select"
                  id="shop"
                  name="shop"
                  className={styles.input}
                >
                  <option value="">Оберіть магазин</option>
                  <option value="Книгарня 1">
                    Книгарня 1
                  </option>
                  <option value="Книгарня 2">
                    Книгарня 2
                  </option>
                </Field>

                <ErrorMessage
                  name="shop"
                  component="p"
                  className={styles.error}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="title" className={styles.label}>
                  Назва
                </label>

                <Field
                  type="text"
                  id="title"
                  name="title"
                  placeholder="Введіть назву книги"
                  className={styles.input}
                />

                <ErrorMessage
                  name="title"
                  component="p"
                  className={styles.error}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="author" className={styles.label}>
                  Автор
                </label>

                <Field
                  type="text"
                  id="author"
                  name="author"
                  placeholder="Введіть автора книги"
                  className={styles.input}
                />

                <ErrorMessage
                  name="author"
                  component="p"
                  className={styles.error}
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.button}
            >
              Надіслати заявку
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}



