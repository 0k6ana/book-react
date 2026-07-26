import Hero from "./components/Hero/Hero";
import HomeInfo from "./components/HomeInfo/HomeInfo";
import BookChance from "./components/BookChance/BookChance";
import Feedback from "./components/Feedback/Feedback";

import styles from "./page.module.css";
import Header from "./components/Header/Header";
import EditorsChoice from "./components/EditorsChoice/EditorsChoice";



export default function HomePage() {
  return (
    <>
      <div className={styles.heroWrapper}>
        <Header />
        <Hero />
      </div>

      <main>
        <HomeInfo />
        <EditorsChoice />
        <BookChance />
        <Feedback />
      </main>
    </>
  );
}