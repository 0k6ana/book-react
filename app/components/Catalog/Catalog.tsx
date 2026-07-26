import { getBooks } from "@/lib/books";
import CatalogClient from "../CatalogClient/CatalogClient";

export default async function Catalog() {
  const books = await getBooks();

  return <CatalogClient books={books} />;
}