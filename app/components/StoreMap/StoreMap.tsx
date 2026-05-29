import Image from "next/image";
import styles from "./StoreMap.module.css";

export default function StoreMap() {
  return (
    <main>
      <h1 className={styles.heroAboutTitle}>Карта магазинів</h1>

<Image
  src="/images/map.jpg"
  alt="Карта магазинів"
  width={1920}
  height={1080}
  style={{
    width: "100%",
    height: "auto",
  }}
/>
    </main>
  );
}