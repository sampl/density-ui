import { useState } from "react";
import { Pagination } from "density-ui/react";

export default function PaginationOnPageChangeExample() {
  const [page, setPage] = useState(2);
  return (
    <>
      <Pagination onPageChange={setPage} page={page} totalPages={5} />
    </>
  );
}
