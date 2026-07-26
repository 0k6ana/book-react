import AboutHero from "@/app/components/AboutHero/AboutHero";
import AboutNews from "@/app/components/AboutNews/AboutNews";
import AboutQuestion from "@/app/components/AboutQuestion/AboutQuestion";
import StoreMap from "@/app/components/StoreMap/StoreMap";

import styles from "../components/AboutHero/AboutHero.module.css";
import Header from "../components/Header/Header";

export default function AboutPage() {
  return (
    <>
        <div className={styles.heroWrapperAbout}>
        <Header/>
        <AboutHero />
      </div>
      <AboutNews />
      <AboutQuestion />
      <StoreMap />
    </>
  );
}