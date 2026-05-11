import Hero from "./components/Hero/Hero";
import HomeInfo from "./components/HomeInfo/HomeInfo";
import FavoritesBooks from "./components/FavoritesBooks/FavoritesBooks";
import BookChance from "./components/BookChance/BookChance";
import Feedback from "./components/Feedback/Feedback";

import styles from "./page.module.css";
import Header from "./components/Header/Header";

export default function HomePage() {
  return (
    <>
      <div className={styles.heroWrapper}>
        <Header />
        <Hero />
      </div>

      <main>
        <HomeInfo />
        <FavoritesBooks />
        <BookChance />
        <Feedback />
      </main>
    </>
  );
}