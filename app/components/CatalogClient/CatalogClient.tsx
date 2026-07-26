"use client";

import { useState } from "react";
import CatalogHero from "../CatalogHero/CatalogHero";
import CatalogPagination from "../CatalogPagination/CatalogPagination";

type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  image: string;
};

type Props = {
  books: Book[];
};

export default function CatalogClient({ books }: Props) {
  const [search, setSearch] = useState("");

const filteredBooks = books.filter((book) => {
  const query = search.toLowerCase();

  return (
    (book.title ?? "").toLowerCase().includes(query) ||
    (book.author ?? "").toLowerCase().includes(query)
  );
})

  return (
    <>
      <CatalogHero
        search={search}
        setSearch={setSearch}
      />

      <CatalogPagination books={filteredBooks} />
    </>
  );
}