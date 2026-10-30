import { Pagination } from "density-ui/react";

export default function PaginationPageExample() {
  return <Pagination onPageChange={() => undefined} page={2} totalPages={5} />;
}
