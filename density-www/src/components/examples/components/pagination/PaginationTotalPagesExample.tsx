import { useState } from "react";
import { Pagination } from "density-base-ui";

export default function PaginationTotalPagesExample() {
  const [page, setPage] = useState(2);
  return <Pagination onPageChange={setPage} page={page} totalPages={3} />;
}
