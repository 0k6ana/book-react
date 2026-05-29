import CatalogHero from "@/app/components/CatalogHero/CatalogHero";
import Catalog from "@/app/components/Catalog/Catalog";
import Header from "../components/Header/Header";
import styles from "../components/AboutHero/AboutHero.module.css";



export default function CatalogPage() {
  return (
    <>
      <div className={styles.heroWrapperAbout}>
        <Header/>
        <CatalogHero />
      </div>
      <Catalog />
    </>
  );
}