"use client";

import styles from "./JoinModal.module.css";
import JoinForm from "../JoinForm/JoinForm";

export default function JoinModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        <button className={styles.close} onClick={onClose}>
          ✕
        </button>

        <h2 className={styles.title}>
          Подарувати друге життя книжці
        </h2>

        <JoinForm onClose={onClose} />

      </div>
    </div>
  );
}