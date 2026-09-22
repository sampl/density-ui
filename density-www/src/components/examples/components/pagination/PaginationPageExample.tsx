import { Pagination } from "density-base-ui";

export default function PaginationPageExample() {
  return <Pagination onPageChange={() => undefined} page={2} totalPages={5} />;
}
