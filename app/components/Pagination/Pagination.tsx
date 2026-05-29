"use client";

import ReactPaginate from "react-paginate";
import styles from "./Pagination.module.css";

type Props = {
  pageCount: number;
  onPageChange: (selectedItem: { selected: number }) => void;
};

export default function Pagination({
  pageCount,
  onPageChange,
}: Props) {
  return (
    <ReactPaginate
      breakLabel="..."
      nextLabel="→"
      previousLabel="←"
      onPageChange={onPageChange}
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
      pageCount={pageCount}
      containerClassName={styles.pagination}
      pageClassName={styles.pageItem}
      pageLinkClassName={styles.pageLink}
      previousClassName={styles.pageItem}
      nextClassName={styles.pageItem}
      previousLinkClassName={styles.pageLink}
      nextLinkClassName={styles.pageLink}
      activeClassName={styles.active}
      disabledClassName={styles.disabled}
      renderOnZeroPageCount={null}
    />
  );
}