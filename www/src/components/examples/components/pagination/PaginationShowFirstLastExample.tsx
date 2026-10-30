import { useState } from "react";
import { Pagination } from "density-ui/react";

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
