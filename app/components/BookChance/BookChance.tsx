import ChanceForm from "@/app/components/ChanceForm/ChanceForm";
import styles from "./BookChance.module.css";

export default function BookChance() {
  return (
    <section className={styles.section}>
      <div>
        <img src="/images/library.jpg" alt="library" />
      </div>

      <div>
        <h2>Ми дамо книгам шанс на нову історію</h2>

        <p>
          Долучайтесь до обміну книгами та подаруйте книгам нове життя.
        </p>

        <ChanceForm />
      </div>
    </section>
  );
}