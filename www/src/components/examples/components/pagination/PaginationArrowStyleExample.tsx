import { useState } from "react";
import { Pagination, Text, View } from "density-ui/react";

export default function PaginationArrowStyleExample() {
  const [page, setPage] = useState(2);
  return (
    <View padding="md">
      <Text>Previous and next</Text>
      <Pagination
        onPageChange={setPage}
        page={page}
        arrowStyle="prevNext"
        totalPages={5}
      />
      <Text>Previous, next, first, and last</Text>
      <Pagination
        onPageChange={setPage}
        page={page}
        arrowStyle="prevNextFirstLast"
        totalPages={5}
      />
      <Text>No arrows</Text>
      <Pagination
        onPageChange={setPage}
        page={page}
        arrowStyle="none"
        paginationStyle="dots"
        totalPages={5}
      />
    </View>
  );
}
