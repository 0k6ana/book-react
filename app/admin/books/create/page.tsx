"use client";

import { useRouter } from "next/navigation";
import AdminBookForm from "../../../components/AdminBookForm/AdminBookForm";
import type { Book } from "../../../components/AdminBookTable/AdminBookTable";

export default function CreateBookPage() {
  const router = useRouter();

  const handleCreate = (book: Book) => {
    console.log(book);

    // Тут пізніше буде POST на бекенд

    router.push("/admin/books");
  };

  return (
    <>
      <h1>Додати книгу</h1>

      <AdminBookForm onSubmit={handleCreate} />
    </>
  );
}