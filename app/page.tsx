import Hero from "./components/Hero/Hero";
import HomeInfo from "./components/HomeInfo/HomeInfo";
import FavoritesBooks from "./components/FavoritesBooks/FavoritesBooks";
import BookChance from "./components/BookChance/BookChance";
import Feedback from "./components/Feedback/Feedback";


export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <HomeInfo />
        <FavoritesBooks />
        <BookChance />
        <Feedback />
      </main>
    </>
  );
}