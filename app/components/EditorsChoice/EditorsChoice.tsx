import EditorsChoiceClient from "../EditorsChoiceClient/EditorsChoiceClient";
import { getBooks } from "@/lib/books";

export default async function EditorsChoice() {
  const books = await getBooks();

  return <EditorsChoiceClient books={books} />;
}