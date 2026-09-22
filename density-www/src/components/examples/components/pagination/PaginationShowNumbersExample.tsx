import { useState } from "react";
import { Pagination } from "density-base-ui";

export default function PaginationShowNumbersExample() {
  const [page, setPage] = useState(5);
  return (
    <Pagination
      onPageChange={setPage}
      page={page}
      showNumbers
      totalPages={10}
    />
  );
}
