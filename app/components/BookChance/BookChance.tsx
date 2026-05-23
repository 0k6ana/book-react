"use client";

import { useState } from "react";
import styles from "../BookChance/BookChance.module.css";
import JoinModal from "../JoinModal/JoinModal";

export default function JoinProgramSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* LEFT IMAGE */}
        <div className={styles.left}>
          <img
            src="/images/second.jpg"
            alt="Books"
            className={styles.image}
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className={styles.right}>
          <h2 className={styles.title}>
            Ми даємо книгам шанс на нову історію
          </h2>

          <p className={styles.text}>
            Замість того, щоб опинитись у смітті, вони проходять свій 
            другий шлях — до рук тих, хто справді любить читати.
            Кожна книга, яку ми приймаємо, — це частинка чиїхось 
            спогадів, емоцій і натхнення. Тепер вона може надихнути
            когось іншого.
            </p>
             <p className={styles.text}>
            Ми віримо, що турбота про планету починається з простих
            речей — таких, як друге життя для книжок. Бо справжня 
            цінність не зникає, вона просто знаходить нового читача.
            </p>
              <p className={styles.text}>
            Приєднуйтесь до нашої програми та дайте книгам шанс на 
            нову історію — натисніть кнопку нижче та станьте частиною 
            змін!
          </p>

          <button
            className={styles.button}
            onClick={() => setOpen(true)}
          >
            Долучитися до програми
          </button>
        </div>

      </div>

      {open && <JoinModal isOpen={open} onClose={() => setOpen(false)} />}
    </section>
  );
}