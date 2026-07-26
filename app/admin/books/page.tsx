"use client";

import AdminBookTable, {
  Book,
} from "../../components/AdminBookTable/AdminBookTable";

export default function AdminBooksPage() {
  const books: Book[] = [];

  function handleEdit(book: Book) {
    console.log("Редагувати:", book);
  }

  function handleDelete(id: string) {
    console.log("Видалити:", id);
  }

  return (
    <AdminBookTable
      books={books}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
}