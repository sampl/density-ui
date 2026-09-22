import { useState } from "react";
import { Pagination } from "density-base-ui";

export default function PaginationShowFirstLastExample() {
  const [page, setPage] = useState(2);
  return (
    <Pagination
      onPageChange={setPage}
      page={page}
      showFirstLast
      totalPages={5}
    />
  );
}
